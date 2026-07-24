import { PolicyNotice } from '../types';

export interface DynamicAdvisorResult {
  reply: string;
  suggestedFollowups: string[];
}

export function generateDynamicAdvisorResponse(prompt: string, policyContext?: PolicyNotice | null): DynamicAdvisorResult {
  const query = (prompt || '').trim().toLowerCase();
  let reply = "";
  let followups: string[] = [];

  // 1. Greetings & Personal Introductions
  const isGreeting = /^(hi+|hello+|hey+|hii+|hola|namaste|good morning|good afternoon|good evening|who are you|what is your name|my name is|i am|iam|who is jay|who is jay patel)/i.test(query);

  if (isGreeting) {
    let nameExtracted = "Jay";
    if (query.includes("patel") || query.includes("jay")) nameExtracted = "Jay Patel";

    reply = `Hello **${nameExtracted}**! 👋 I am **ComplyAI**, your Enterprise AI Compliance Officer.\n\n` +
      `I am continuously monitoring your regulatory frameworks, statutory filing deadlines, and internal team compliance tasks.\n\n` +
      `**How can I help you today?**\n` +
      `• Ask me about **GST / E-Invoicing circulars**\n` +
      `• Check **Labor law & FLSA overtime rules**\n` +
      `• Review **FTC WISP cybersecurity standards**\n` +
      `• Analyze an uploaded policy document or audit report`;

    followups = [
      "What are the upcoming statutory compliance deadlines?",
      "How do I generate an audit-ready compliance report?",
      "Explain the latest CBIC E-Invoicing mandate."
    ];
    return { reply, suggestedFollowups: followups };
  }

  // 2. Questions about current selected policy explicitly requested
  const isPolicySpecific = query.includes("this policy") || query.includes("selected policy") || query.includes("current policy") || query.includes("this circular") || query.includes("effective date") || query.includes("what changed in this") || query.includes("penalties for this");

  if (isPolicySpecific && policyContext) {
    reply = `### Regulatory Analysis: ${policyContext.title}\n\n` +
      `Regarding your inquiry on **${policyContext.title}** (${policyContext.agency}):\n\n` +
      `• **Enforcement Date:** ${policyContext.effectiveDate || "Active"}\n` +
      `• **Risk Rating:** **${policyContext.riskLevel || "High"} Risk**\n` +
      `• **Plain Language Overview:** ${policyContext.plainLanguageOverview || policyContext.summary}\n\n` +
      `**Key Impact & Compliance Steps:**\n` +
      `1. **What Changed:** ${policyContext.whatChangedText || "Updated compliance parameters and statutory filing requirements."}\n` +
      `2. **Penalty Risk:** ${policyContext.potentialFines || "Substantial financial fines and potential audit flags."}\n` +
      `3. **Immediate Action:** Review assigned tasks on the Auto Compliance Checklist board.`;

    followups = [
      `What tasks are assigned for ${policyContext.agency}?`,
      `How do I export a compliance certificate for ${policyContext.title}?`,
      `Who is responsible for executing this policy?`
    ];
    return { reply, suggestedFollowups: followups };
  }

  // 3. Questions about the ComplyAI application features (Admin, Password, Team, Audit, etc.)
  if (query.includes("admin") || query.includes("password") || query.includes("pass") || query.includes("add member") || query.includes("invite")) {
    reply = `### Admin Control & Security Access\n\n` +
      `Here is how administrative access & password protection works in **ComplyAI**:\n\n` +
      `1. **Admin Authorization Password:** Use authorization password **\`jay123\`** to access restricted features.\n` +
      `2. **Admin Panel & Security:** Only users with **Admin** or **Business Owner** roles can invite team members, configure RBAC permissions, and view real-time security audit logs.\n` +
      `3. **Adding Team Members:** Navigate to **Team Management** or the **Admin Control Panel**, click **Add Team Member**, select gender (👦 Male / 👧 Female avatar), and enter \`jay123\` to authorize.`;

    followups = [
      "How do I switch user roles in ComplyAI?",
      "Where can I view real-time security audit logs?",
      "How do I assign tasks to team members?"
    ];
    return { reply, suggestedFollowups: followups };
  }

  // 4. GST & Tax questions
  if (query.includes("gst") || query.includes("tax") || query.includes("invoice") || query.includes("gstr") || query.includes("cbic")) {
    reply = `### GST & Tax Compliance Analysis\n\n` +
      `Regarding **GST regulations & tax filing compliance**:\n\n` +
      `1. **E-Invoicing Threshold:** Mandatory for businesses with turnover > ₹1.5 Cr within 7 days of invoice generation (CBIC Circular 208/2026).\n` +
      `2. **Input Tax Credit (ITC) Rule:** Strict real-time reconciliation with GSTR-2B. Mismatched credits are automatically disallowed.\n` +
      `3. **Key Deadlines:** GSTR-3B filings due monthly by the **20th**. Late fees apply at ₹50/day (₹20/day for nil returns).\n` +
      `4. **Recommended Action:** Integrate your billing ERP with the IRP portal API to automate IRN generation.`;
    followups = [
      "How do I reconcile GSTR-2B with my purchase register?",
      "What are the non-compliance penalties for missing e-invoices?",
      "When is the deadline for filing annual GST returns?"
    ];
    return { reply, suggestedFollowups: followups };
  }

  // 5. Labor law, FLSA, July 31st, employee questions
  if (query.includes("labor") || query.includes("july") || query.includes("31st") || query.includes("flsa") || query.includes("overtime") || query.includes("wage") || query.includes("employee") || query.includes("handbook")) {
    reply = `### Labor Law & Statutory Requirements\n\n` +
      `Here is the compliance breakdown for **Labor laws & statutory deadlines**:\n\n` +
      `1. **July 31st Statutory Deadline:** Mandatory annual labor return filings and digital register updates.\n` +
      `2. **FLSA Overtime Rules:** Non-exempt employees earning under **$58,656/year** ($1,128/week) must receive **1.5x overtime pay** for hours over 40/week.\n` +
      `3. **Employee Handbook:** Requires annual updates to remote work policies, anti-harassment training logs, and safety guidelines.\n` +
      `4. **Recommended Action:** Run an employee classification audit (exempt vs. non-exempt) to prevent worker misclassification penalties.`;
    followups = [
      "How do I classify employees as exempt under FLSA?",
      "What documents are required for the July 31st labor filing?",
      "What are the penalties for worker misclassification?"
    ];
    return { reply, suggestedFollowups: followups };
  }

  // 6. FTC, WISP, Cybersecurity, Data Privacy
  if (query.includes("ftc") || query.includes("wisp") || query.includes("cyber") || query.includes("security") || query.includes("privacy") || query.includes("data")) {
    reply = `### FTC & Data Privacy Standards (WISP)\n\n` +
      `Regarding **FTC Safeguards & Data Security Requirements**:\n\n` +
      `1. **Written Information Security Program (WISP):** Mandatory documented security policy covering technical, administrative, and physical safeguards.\n` +
      `2. **Mandatory Security Controls:** Multi-Factor Authentication (MFA), end-to-end encryption for sensitive data, and continuous monitoring.\n` +
      `3. **30-Day Incident Reporting:** Data breaches affecting 500+ records must be reported to the FTC within 30 days.\n` +
      `4. **Recommended Action:** Conduct quarterly vulnerability scans and verify all third-party vendor access contracts.`;
    followups = [
      "Where can I find a standard WISP compliance template?",
      "Which MFA methods satisfy FTC Safeguards?",
      "What are the fines for customer data breaches?"
    ];
    return { reply, suggestedFollowups: followups };
  }

  // 7. Fines & Penalties
  if (query.includes("fine") || query.includes("penalty") || query.includes("risk") || query.includes("violation") || query.includes("non-compliance") || query.includes("audit")) {
    reply = `### Non-Compliance Penalties & Risk Mitigation\n\n` +
      `Regarding **statutory penalty structures & audit risk**:\n\n` +
      `1. **Financial Penalties:** Fines range from **$50–$1,000/day** for delayed filings up to **₹25,000 per invalid tax invoice**.\n` +
      `2. **Interest Accrual:** Overdue statutory dues accrue interest at **18% per annum** calculated daily.\n` +
      `3. **Audit Mitigation:** Generate timestamped digital audit reports in ComplyAI to demonstrate proactive compliance and request penalty waivers.`;
    followups = [
      "How do I request a statutory penalty waiver?",
      "How can I generate an official audit-ready compliance certificate?",
      "What are the highest-risk compliance areas for my business?"
    ];
    return { reply, suggestedFollowups: followups };
  }

  // 8. General AI Legal Advisor Response
  reply = `### ComplyAI Advisor Guidance\n\n` +
    `Regarding your question: "*${prompt}*"\n\n` +
    `Here is our regulatory compliance breakdown:\n\n` +
    `1. **Regulatory Overview:** For questions regarding your business compliance, ComplyAI parses relevant central, state, and federal circulars.\n` +
    `2. **Key Action Steps:**\n` +
    `   - Review mandatory tasks in the **Auto Compliance Checklist** tab.\n` +
    `   - Verify assigned leads and statutory deadlines.\n` +
    `   - Export signed compliance evidence certificates from the **Document Vault**.\n` +
    `3. **Need Specific Information?** Ask about GST circulars, Labor law deadlines, FTC cybersecurity rules, or select a specific policy from the dropdown context menu.`;

  followups = [
    "What changed in the new GST notification?",
    "What should I do before 31st July for labor compliance?",
    "How do I add a new team member with password authorization?"
  ];

  return { reply, suggestedFollowups: followups };
}
