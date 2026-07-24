import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { generateDynamicAdvisorResponse } from "./src/utils/dynamicAnswer";
import {
  initDatabase,
  seedDatabaseIfEmpty,
  getAllPolicies,
  insertPolicy,
  getAllTasks,
  insertTask,
  updateTaskStatus,
  assignTask,
  getAllTeamMembers,
  insertTeamMember,
  deleteTeamMember,
  getAllDocuments,
  insertDocument,
  getAllNotifications,
  insertNotification,
  markAllNotificationsRead
} from "./src/db/sqlite";
import {
  PRESET_POLICIES,
  SAMPLE_TEAM_MEMBERS,
  SAMPLE_DOCUMENT_VAULT,
  SAMPLE_NOTIFICATIONS
} from "./src/data/samplePolicies";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini AI Client lazily/safely
function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set in environment variables.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "dummy_key",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health Check API
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    database: "sqlite3",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// ----------------------------------------------------
// DATABASE REST ENDPOINTS
// ----------------------------------------------------
app.get("/api/db/all", (_req, res) => {
  try {
    res.json({
      success: true,
      policies: getAllPolicies(),
      tasks: getAllTasks(),
      teamMembers: getAllTeamMembers(),
      documents: getAllDocuments(),
      notifications: getAllNotifications()
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Policies
app.post("/api/policies", (req, res) => {
  try {
    const saved = insertPolicy(req.body);
    res.json({ success: true, policy: saved });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Tasks
app.post("/api/tasks", (req, res) => {
  try {
    const saved = insertTask(req.body);
    res.json({ success: true, task: saved });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/tasks/:id/status", (req, res) => {
  try {
    const { status, completedAt } = req.body;
    const ok = updateTaskStatus(req.params.id, status, completedAt);
    res.json({ success: ok });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/tasks/:id/assign", (req, res) => {
  try {
    const { assigneeName, assigneeRole } = req.body;
    const ok = assignTask(req.params.id, assigneeName, assigneeRole);
    res.json({ success: ok });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Team Members
app.post("/api/team", (req, res) => {
  try {
    const saved = insertTeamMember(req.body);
    res.json({ success: true, member: saved });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/team/:id", (req, res) => {
  try {
    const ok = deleteTeamMember(req.params.id);
    res.json({ success: ok });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Documents
app.post("/api/documents", (req, res) => {
  try {
    const saved = insertDocument(req.body);
    res.json({ success: true, document: saved });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Notifications
app.post("/api/notifications", (req, res) => {
  try {
    const saved = insertNotification(req.body);
    res.json({ success: true, notification: saved });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/notifications/read-all", (_req, res) => {
  try {
    markAllNotificationsRead();
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint 1: Analyze Policy Document using Gemini 3.6 Flash
app.post("/api/analyze-policy", async (req, res) => {
  try {
    const { rawText, documentTitle, agencyName, category } = req.body;

    if (!rawText || typeof rawText !== "string") {
      res.status(400).json({ error: "Please provide valid policy document text." });
      return;
    }

    const ai = getGenAIClient();

    const systemInstruction = `You are a world-class regulatory compliance AI analyst specializing in Small & Medium Businesses (SMBs).
Your job is to parse government notifications, regulatory updates, or policy documents and break them down into actionable SMB intelligence.

Rules:
1. Explain complex legal terminology in clear, plain language that a busy business owner can understand in under 60 seconds.
2. Provide a practical 'What Changed' list (Before vs After or Old vs New rule).
3. Assess business impact across key departments (HR, Payroll/Accounting, IT/Privacy, Safety/Operations).
4. Create specific, realistic, actionable compliance tasks with clear assignees, priority, estimated completion timeframe, and verification steps.
5. Identify potential non-compliance fines/penalties to highlight risk level.`;

    const prompt = `Analyze the following government policy notification / regulatory update document for a small business:

Document Title Hint: ${documentTitle || "Unknown Notice"}
Agency Hint: ${agencyName || "Government Regulator"}
Category Hint: ${category || "General Business Compliance"}

Document Full Text:
"""
${rawText}
"""

Extract structured compliance breakdown matching the requested schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Official or concise title of the regulatory update" },
            agency: { type: Type.STRING, description: "Issuing government agency or regulatory body" },
            jurisdiction: { type: Type.STRING, description: "Federal, State, or Local" },
            category: { type: Type.STRING, description: "One of: HR & Labor, Tax & Accounting, Data Privacy & Security, OSHA & Workplace Safety, Licensing & Permits, Environmental & Health" },
            publishedDate: { type: Type.STRING, description: "Date of publication in YYYY-MM-DD" },
            effectiveDate: { type: Type.STRING, description: "Date when compliance becomes legally enforceable in YYYY-MM-DD" },
            riskLevel: { type: Type.STRING, description: "Critical, High, Moderate, or Low" },
            summary: { type: Type.STRING, description: "2-sentence executive summary of the regulatory change" },
            plainLanguageOverview: { type: Type.STRING, description: "Clear explanation of what the business owner must do in plain English" },
            whatChangedText: { type: Type.STRING, description: "Bulleted summary of key changes (before vs after)" },
            potentialFines: { type: Type.STRING, description: "Estimated financial fines or legal penalties for non-compliance" },
            impactByDept: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  department: { type: Type.STRING },
                  level: { type: Type.STRING, description: "Critical, High, Moderate, or Low" },
                  summary: { type: Type.STRING, description: "Departmental impact description" },
                  financialImpact: { type: Type.STRING, description: "Estimated financial cost or operational overhead" },
                  keyRisk: { type: Type.STRING, description: "Primary risk if unaddressed" },
                },
                required: ["department", "level", "summary", "financialImpact", "keyRisk"],
              },
            },
            requiredActions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  action: { type: Type.STRING },
                  timeframe: { type: Type.STRING, description: "Immediate, 30 Days, 60 Days, or 90 Days" },
                  department: { type: Type.STRING },
                },
                required: ["action", "timeframe", "department"],
              },
            },
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Specific action task title" },
                  category: { type: Type.STRING },
                  description: { type: Type.STRING, description: "Step-by-step instructions for completing this task" },
                  assigneeRole: { type: Type.STRING, description: "Role best suited e.g. HR Director, CFO, IT Lead, Safety Manager" },
                  priority: { type: Type.STRING, description: "Critical, High, Medium, or Low" },
                  dueDate: { type: Type.STRING, description: "Recommended completion date YYYY-MM-DD" },
                  estimatedDays: { type: Type.NUMBER, description: "Estimated work days required" },
                  verificationStep: { type: Type.STRING, description: "How to prove/audit completion of this task" },
                },
                required: ["title", "category", "description", "assigneeRole", "priority", "dueDate", "estimatedDays", "verificationStep"],
              },
            },
          },
          required: [
            "title",
            "agency",
            "jurisdiction",
            "category",
            "publishedDate",
            "effectiveDate",
            "riskLevel",
            "summary",
            "plainLanguageOverview",
            "whatChangedText",
            "potentialFines",
            "impactByDept",
            "requiredActions",
            "tasks",
          ],
        },
      },
    });

    const parsedJson = JSON.parse(response.text || "{}");
    res.json({ success: true, result: parsedJson });
  } catch (err: any) {
    console.error("Error in /api/analyze-policy:", err);
    res.status(500).json({
      error: "Failed to analyze policy document.",
      details: err?.message || String(err),
    });
  }
});

// Endpoint 2: Interactive Compliance Advisor Q&A
app.post("/api/chat-advisor", async (req, res) => {
  try {
    const { prompt, policyContext, conversationHistory } = req.body;

    if (!prompt) {
      res.status(400).json({ error: "Prompt is required." });
      return;
    }

    let reply = "";
    let suggestedFollowups: string[] = [];

    try {
      const ai = getGenAIClient();

      const systemInstruction = `You are ComplyAI Advisor, an expert regulatory counsel assistant for Small & Medium Enterprises.
You provide clear, accurate, plain-language legal/compliance advice based on analyzed policy documents.
When answering:
1. Be direct, authoritative, and practical.
2. Mention specific thresholds, dates, and requirements from the document context if applicable.
3. Suggest 2-3 short follow-up questions the business owner should consider asking.`;

      const formattedContext = policyContext
        ? `CURRENT REGULATORY CONTEXT:\nTitle: ${policyContext.title}\nAgency: ${policyContext.agency}\nEffective Date: ${policyContext.effectiveDate}\nSummary: ${policyContext.summary}\nPlain Language Overview: ${policyContext.plainLanguageOverview}\nFines: ${policyContext.potentialFines}\nRaw Text: ${policyContext.rawDocumentText || policyContext.whatChangedText}`
        : "No specific policy document selected. Providing general SMB compliance guidance.";

      const fullPrompt = `${formattedContext}\n\nUSER QUESTION: ${prompt}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: fullPrompt,
        config: {
          systemInstruction,
          temperature: 0.3,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING, description: "Clear, helpful, formatted compliance response in Markdown" },
              suggestedFollowups: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2 to 3 practical follow-up questions",
              },
            },
            required: ["reply", "suggestedFollowups"],
          },
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      if (parsed.reply) {
        reply = parsed.reply;
        suggestedFollowups = parsed.suggestedFollowups || [];
      }
    } catch (err) {
      console.warn("Gemini API call skipped or failed, using dynamic regulatory advisor fallback logic.");
    }

    if (!reply) {
      const fallback = generateDynamicAdvisorResponse(prompt, policyContext);
      reply = fallback.reply;
      suggestedFollowups = fallback.suggestedFollowups;
    }

    res.json({ success: true, reply, suggestedFollowups });
  } catch (err: any) {
    console.error("Error in /api/chat-advisor:", err);
    const fallback = generateDynamicAdvisorResponse(req.body?.prompt || "", req.body?.policyContext);
    res.json({ success: true, reply: fallback.reply, suggestedFollowups: fallback.suggestedFollowups });
  }
});

// Endpoint 3: Generate Audit-Ready Compliance Summary
app.post("/api/generate-audit-report", async (req, res) => {
  try {
    const { policy, tasks, auditorName } = req.body;

    if (!policy) {
      res.status(400).json({ error: "Policy context required for audit report." });
      return;
    }

    const ai = getGenAIClient();

    const prompt = `Generate an executive audit-readiness compliance assessment for the following policy:
Policy Title: ${policy.title}
Agency: ${policy.agency}
Effective Date: ${policy.effectiveDate}
Risk Level: ${policy.riskLevel}

Task Checklist Status:
${JSON.stringify(tasks || [], null, 2)}

Provide an official Executive Summary statement certifying compliance progress, risk mitigation status, and recommendations for external regulatory review.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a Chief Compliance Officer writing an official audit readiness report.",
        temperature: 0.2,
      },
    });

    res.json({
      success: true,
      executiveSummary: response.text,
      verificationHash: "CP-AUDIT-" + Math.random().toString(36).substring(2, 10).toUpperCase() + "-" + Date.now(),
    });
  } catch (err: any) {
    console.error("Error in /api/generate-audit-report:", err);
    res.status(500).json({
      error: "Failed to generate audit report.",
      details: err?.message || String(err),
    });
  }
});

// Vite Development or Production Static Server Setup
async function startServer() {
  // Initialize and seed SQLite database
  try {
    seedDatabaseIfEmpty(
      PRESET_POLICIES,
      SAMPLE_TEAM_MEMBERS,
      SAMPLE_DOCUMENT_VAULT,
      SAMPLE_NOTIFICATIONS
    );
  } catch (dbErr) {
    console.error("Failed to initialize database:", dbErr);
  }

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} with SQLite Database connected`);
  });
}

startServer();
