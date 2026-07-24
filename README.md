# 🛡️ ComplyAI – Your AI Compliance Officer

> **Automated AI Governance, Risk Assessment & Regulatory Compliance Platform powered by Google Gemini AI.**

ComplyAI is an end-to-end AI compliance and risk management workspace designed to help organizations continuously assess, audit, monitor, and enforce compliance with global AI regulations (such as EU AI Act, NIST AI RMF, ISO 42001, GDPR, and HIPAA).

---

## ✨ Key Features

- 📊 **Smart Dashboard**: Real-time compliance health score, risk breakdown, and active alerts across your entire AI stack.
- 📄 **Policy & Document Analyzer**: AI-powered analysis of policy documents, privacy terms, and model cards against key regulatory standards.
- ⚡ **AI Risk & Penalty Estimator**: Interactive calculator estimating potential non-compliance fine exposure under EU AI Act and global frameworks.
- 📜 **Audit Report Generator**: Generate and export formal PDF audit reports ready for stakeholders, regulators, and enterprise clients.
- 📡 **Regulatory Radar**: Live feed and tracking of global AI laws, policy updates, and regulatory changes.
- 📋 **Automated Checklists & Workflows**: Task management board with automated checklist generation for compliance gap remediation.
- 📁 **Document Vault**: Centralized secure repository for uploading, tagging, and storing compliance evidence and audit trails.
- 🎙️ **Interactive AI Compliance Advisor**: Chat and voice-enabled compliance officer powered by Gemini to answer complex regulatory questions.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Motion (Framer Motion)
- **Backend / API**: Node.js, Express, TypeScript, tsx, Better-SQLite3
- **AI Integration**: `@google/genai` (Google Gemini API)
- **Reporting**: jsPDF, Recharts

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or bun

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/JAY-PATEL-210/COMPLYAI.git
   cd COMPLYAI
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env` and set your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```

   The app will start at `http://localhost:3000`.

---

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts server with `tsx` (Vite + Express) |
| `npm run build` | Builds frontend dist and server bundle |
| `npm run start` | Runs production server build |
| `npm run lint` | TypeScript type-checking |

---

## 🔒 License

MIT License
