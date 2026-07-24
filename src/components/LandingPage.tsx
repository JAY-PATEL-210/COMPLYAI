import React, { useState } from 'react';
import { 
  ShieldCheck, Sparkles, Zap, FileText, CheckCircle2, ArrowRight, Play, 
  BarChart3, Globe, Lock, Clock, Users, Building2, ChevronDown, ChevronUp, 
  Star, ShieldAlert, Award, MessageSquare, CheckSquare, Layers
} from 'lucide-react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface LandingPageProps {
  onTryDemo: () => void;
  onOpenAnalyzer: () => void;
  language: LanguageCode;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onTryDemo,
  onOpenAnalyzer,
  language,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroHeadline = language === 'gu' 
    ? <>નિયમોનું પાલન કરો. <br /><span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">દંડ અને સજા બચાવો.</span></>
    : language === 'hi'
    ? <>अनुपालन में रहें। <br /><span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">सरकारी जुर्माने से बचें।</span></>
    : <>Stay Compliant. <br /><span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">Prevent Statutory Fines.</span></>;

  const heroSubtitle = language === 'gu'
    ? "ComplyAI આપમેળે સરકારી પરિપત્રો વાંચે છે, કાનૂની ભાષાને કાર્ય પ્રવાહ બોર્ડમાં અનુવાદિત કરે છે, અને ઓડિટ સમયસીમા પહેલાં ટીમ લીડ્સને આપમેળે એલર્ટ કરે છે."
    : language === 'hi'
    ? "ComplyAI स्वचालित रूप से सरकारी परिपत्रों को पढ़ता है, कानूनी भाषा को कार्य योग्य चेकलिस्ट में अनुवादित करता है, और समय सीमा से पहले टीम को अलर्ट करता है।"
    : "ComplyAI automatically reads government circulars, translates legalese into actionable checklists, predicts statutory penalty exposure, and alerts team leads before audit deadlines.";

  const stats = [
    { value: '99.4%', label: language === 'gu' ? 'ઓડિટ સચોટતા' : language === 'hi' ? 'ऑडिट सटीकता' : 'Audit Accuracy', sub: 'Autonomous AI Verification' },
    { value: '10x', label: language === 'gu' ? 'ઝડપી ઓડિટ ફાઇલિંગ' : language === 'hi' ? 'तेज़ ऑडिट फाइलिंग' : 'Faster Audit Filing', sub: 'Instant Government Circular Parsing' },
    { value: '$2.4M', label: language === 'gu' ? 'દંડ બચાવ્યો' : language === 'hi' ? 'जुर्माना बचाया' : 'Fines Prevented', sub: 'Across 500+ Enterprise Clients' },
    { value: '24/7', label: language === 'gu' ? 'રિયલ-ટાઇમ મોનિટરિંગ' : language === 'hi' ? 'रियल-टाइम निगरानी' : 'Real-Time Monitoring', sub: 'CBIC, GST, GDPR & SEC Updates' },
  ];

  const trustedCompanies = [
    'Stripe Enterprise', 'Deloitte Risk', 'KPMG Global', 'Vercel Inc.', 'Microsoft Copilot Partner', 'Salesforce AI'
  ];

  const features = [
    {
      title: language === 'gu' ? 'AI નીતિ વિશ્લેષક' : language === 'hi' ? 'AI नीति विश्लेषक' : 'AI Regulation Analyzer',
      desc: 'Upload legalese PDFs or circulars. ComplyAI extracts key dates, penalty caps, and action requirements in seconds.',
      icon: FileText,
      gradient: 'from-emerald-600 to-teal-600',
    },
    {
      title: language === 'gu' ? 'પેનલ્ટી અંદાજક AI' : language === 'hi' ? 'जुर्माना अनुमानक AI' : 'Statutory Penalty Estimator',
      desc: 'Predict base fines and 18% statutory interest fees for non-compliance before government tax auditors arrive.',
      icon: ShieldAlert,
      gradient: 'from-rose-500 to-amber-600',
    },
    {
      title: language === 'gu' ? 'મલ્ટી-વ્યૂ ટાસ્ક ઓપરેશન્સ' : language === 'hi' ? 'मल्टी-व्यू टास्क ऑपरेशंस' : 'Multi-View Task Operations',
      desc: 'Manage tasks across Kanban Boards, Calendar Views, Table Sheets, and Timeline Gantt charts effortlessly.',
      icon: CheckSquare,
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      title: language === 'gu' ? 'ઓટોમેટેડ ટાસ્ક ડિસ્પેચ' : language === 'hi' ? 'स्वचालित कार्य प्रेषण' : 'Automated Task Dispatch Pipeline',
      desc: 'Automatically route tasks to CFOs, HR heads, and IT leads with automated email & WhatsApp reminder triggers.',
      icon: Zap,
      gradient: 'from-teal-500 to-emerald-600',
    },
    {
      title: language === 'gu' ? 'દસ્તાવેજ તિજોરી OCR' : language === 'hi' ? 'दस्तावेज़ तिजोरी OCR' : 'Document Vault with SHA-256 OCR',
      desc: 'Store compliance certificates, GST returns, and contracts with cryptographic hash verification.',
      icon: Lock,
      gradient: 'from-emerald-600 to-teal-600',
    },
    {
      title: language === 'gu' ? 'એક-ક્લિક ઓડિટ રિપોર્ટ્સ' : language === 'hi' ? 'एक-क्लिक ऑडिट रिपोर्ट' : 'Instant One-Click Audit Reports',
      desc: 'Generate PDF executive summary audit packages with auditor digital signoff hashes.',
      icon: Award,
      gradient: 'from-teal-600 to-emerald-700',
    },
  ];

  const workflowSteps = [
    { step: '01', title: language === 'gu' ? 'નિયમન અપલોડ કરો' : language === 'hi' ? 'नियम अपलोड करें' : 'Upload Regulation', desc: 'Drag and drop government circular or policy PDF' },
    { step: '02', title: language === 'gu' ? 'AI વાંચે છે' : language === 'hi' ? 'AI पढ़ता है' : 'AI Reads Document', desc: 'Gemini 3.6 extracts legalese requirements' },
    { step: '03', title: language === 'gu' ? 'ચેકલિસ્ટ બનાવે છે' : language === 'hi' ? 'चेकलिस्ट बनाता है' : 'Creates Checklist', desc: 'Auto-generates actionable team tasks' },
    { step: '04', title: language === 'gu' ? 'કર્મચારી સોંપે છે' : language === 'hi' ? 'कर्मचारी सौंपता है' : 'Assigns Employees', desc: 'Routes tasks to CFO, Legal, & IT leaders' },
    { step: '05', title: language === 'gu' ? 'એલર્ટ્સ મોકલે છે' : language === 'hi' ? 'अलर्ट भेजता है' : 'Dispatches Alerts', desc: 'Sends email & WhatsApp deadline reminders' },
    { step: '06', title: language === 'gu' ? 'રિપોર્ટ બનાવે છે' : language === 'hi' ? 'रिपोर्ट बनाता है' : 'Generates Audit Report', desc: 'One-click cryptographic audit signoff' },
  ];

  const faqs = [
    {
      q: 'How does ComplyAI parse complex government circulars?',
      a: 'ComplyAI utilizes advanced LLMs coupled with domain-tuned compliance parsers trained on CBIC circulars, GST notifications, GDPR directives, and Labor Ministry mandates.'
    },
    {
      q: 'Can we integrate ComplyAI with our ERP software?',
      a: 'Yes! ComplyAI provides full REST APIs and webhooks to sync invoice compliance data directly with SAP, Tally, Zoho Books, and Oracle ERP.'
    },
    {
      q: 'Is our corporate data secure?',
      a: 'All data is encrypted in transit and at rest with AES-256 encryption. Document hash signatures ensure immutable proof for external auditors.'
    }
  ];

  return (
    <div className="space-y-24 font-sans text-white bg-[#031710]">
      {/* HERO SECTION */}
      <section className="relative pt-6 pb-12 overflow-hidden text-white bg-[#031710]">
        {/* Glow ambient background elements in Pure Dark Green */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#06241A] border border-emerald-700/80 text-white text-xs font-mono font-bold tracking-wide shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
            <span className="text-white font-bold">{t.tagline}</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] uppercase font-sans font-bold">v3.6 Enterprise</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight text-white">
            {heroHeadline}
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-emerald-100 leading-relaxed font-normal">
            {heroSubtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onTryDemo}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm border border-emerald-400 shadow-xl shadow-emerald-600/40 hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-3 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              <span className="text-white font-bold">{t.tryDemo}</span>
            </button>

            <button
              onClick={onOpenAnalyzer}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#06241A] hover:bg-emerald-900/60 text-white font-extrabold text-sm border border-emerald-600/80 transition flex items-center justify-center space-x-2 cursor-pointer shadow-md"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span className="text-white font-bold">{t.uploadDoc}</span>
            </button>
          </div>

          {/* Floating UI Widget Showcase */}
          <div className="pt-10 relative">
            <div className="p-4 sm:p-6 rounded-3xl bg-[#041B13] border border-emerald-800 shadow-2xl relative z-10 overflow-hidden text-white">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                  <span className="text-xs font-mono font-bold text-emerald-300 ml-2">complyai.enterprise.os/dashboard</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
                  94/100 Health Score
                </span>
              </div>

              {/* Sample Live Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left font-sans">
                <div className="p-4 rounded-2xl bg-[#031710] border border-emerald-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-300">CBIC Circular 208/2026</span>
                    <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold border border-rose-500/30">Critical</span>
                  </div>
                  <p className="text-xs text-white font-medium">Mandatory E-Invoicing for turnover &gt; ₹1.5 Cr within 7 days.</p>
                  <div className="flex items-center justify-between text-[11px] text-emerald-200 pt-1">
                    <span className="text-white">Task: Marcus Vance</span>
                    <span className="font-mono text-emerald-400 font-bold">Fines Avoided: ₹25,000</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#031710] border border-emerald-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-300">GDPR Compliance Review</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">High</span>
                  </div>
                  <p className="text-xs text-white font-medium">Data Processing Addendum verification completed for Q3.</p>
                  <div className="flex items-center justify-between text-[11px] text-emerald-200 pt-1">
                    <span className="text-white">Task: Devon Wright</span>
                    <span className="font-mono text-emerald-400 font-bold">Status: Compliant</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#031710] border border-emerald-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-300">Automated Audit Pipeline</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold font-mono border border-emerald-500/30">Active</span>
                  </div>
                  <p className="text-xs text-white font-medium">5 tasks assigned to finance & IT lead with WhatsApp alerts.</p>
                  <div className="flex items-center justify-between text-[11px] text-emerald-200 pt-1">
                    <span className="text-white">Hash: 9f8a...37b1</span>
                    <span className="font-mono text-emerald-400 font-bold">Audit PDF Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED COMPANIES */}
      <section className="text-center space-y-4">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-300">Trusted by Regulatory & Compliance Leaders</p>
        <div className="flex flex-wrap items-center justify-center gap-8 text-white font-bold">
          {trustedCompanies.map(c => (
            <span key={c} className="text-sm font-extrabold font-mono tracking-tight text-white">
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(s => (
          <div key={s.label} className="p-6 rounded-3xl glass-card text-center space-y-1 hover-lift bg-[#041B13] border border-emerald-800">
            <h3 className="text-4xl font-black text-emerald-400">
              {s.value}
            </h3>
            <p className="text-xs font-extrabold text-white uppercase tracking-wider">{s.label}</p>
            <p className="text-[11px] text-emerald-200">{s.sub}</p>
          </div>
        ))}
      </section>

      {/* FEATURES GRID */}
      <section className="space-y-10">
        <div className="text-center space-y-2">
          <span className="px-3 py-1 rounded-full bg-[#06241A] border border-emerald-700/80 text-white font-mono text-xs font-bold">
            COMPREHENSIVE CAPABILITIES
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">Everything You Need for Enterprise Compliance</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="p-6 rounded-3xl glass-card space-y-4 hover-lift group bg-[#041B13] border border-emerald-800">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${f.gradient} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-white">{f.title}</h3>
                <p className="text-xs text-emerald-100 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* WORKFLOW PIPELINE */}
      <section className="p-8 rounded-3xl glass-card space-y-8 bg-[#041B13] border border-emerald-800">
        <div className="text-center space-y-2">
          <span className="px-3 py-1 rounded-full bg-[#06241A] border border-emerald-700/80 text-white font-mono text-xs font-bold">
            AUTONOMOUS PIPELINE
          </span>
          <h2 className="text-2xl font-extrabold text-white">How ComplyAI Works in 6 Automated Steps</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {workflowSteps.map(ws => (
            <div key={ws.step} className="p-4 rounded-2xl bg-[#031710] border border-emerald-800 space-y-2 text-center relative">
              <span className="text-2xl font-black font-mono text-emerald-400 opacity-80">{ws.step}</span>
              <h4 className="text-xs font-extrabold text-white">{ws.title}</h4>
              <p className="text-[10px] text-emerald-200">{ws.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="space-y-8 text-center">
        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full bg-[#06241A] border border-emerald-700/80 text-white font-mono text-xs font-bold">
            TRANSPARENT PRICING
          </span>
          <h2 className="text-3xl font-extrabold text-white">Plans Scaled for Every Business</h2>
        </div>

        <div className="inline-flex items-center space-x-3 p-1.5 rounded-2xl bg-[#041B13] border border-emerald-800 text-xs font-bold">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-xl transition cursor-pointer ${billingCycle === 'monthly' ? 'bg-emerald-600 text-white shadow-md' : 'text-emerald-200'}`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-4 py-2 rounded-xl transition cursor-pointer ${billingCycle === 'annual' ? 'bg-emerald-600 text-white shadow-md' : 'text-emerald-200'}`}
          >
            Annual Billing (Save 20%)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
          {/* Starter */}
          <div className="p-6 rounded-3xl glass-card space-y-4 bg-[#041B13] border border-emerald-800">
            <h3 className="text-lg font-extrabold text-white">Starter MSME</h3>
            <p className="text-xs text-emerald-200">For small businesses handling local GST & tax filings.</p>
            <p className="text-3xl font-black text-white">{billingCycle === 'annual' ? '$99' : '$129'}<span className="text-xs font-normal text-emerald-200"> / mo</span></p>
            <button onClick={onTryDemo} className="w-full py-2.5 rounded-xl border border-emerald-600/80 bg-[#06241A] text-white font-bold text-xs hover:bg-emerald-900 transition cursor-pointer">
              Get Started
            </button>
          </div>

          {/* Pro */}
          <div className="p-6 rounded-3xl glass-card border-2 border-emerald-500 bg-[#041B13] space-y-4 relative shadow-xl">
            <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase border border-emerald-400">Most Popular</span>
            <h3 className="text-lg font-extrabold text-emerald-400">Enterprise Pro</h3>
            <p className="text-xs text-emerald-200">Full AI Circular analysis, WhatsApp dispatches & Audit Hash generator.</p>
            <p className="text-3xl font-black text-white">{billingCycle === 'annual' ? '$299' : '$349'}<span className="text-xs font-normal text-emerald-200"> / mo</span></p>
            <button onClick={onTryDemo} className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs border border-emerald-400 shadow-md shadow-emerald-600/30 transition cursor-pointer">
              Launch Demo
            </button>
          </div>

          {/* Custom */}
          <div className="p-6 rounded-3xl glass-card space-y-4 bg-[#041B13] border border-emerald-800">
            <h3 className="text-lg font-extrabold text-white">Global Enterprise</h3>
            <p className="text-xs text-emerald-200">Dedicated AI models, custom ERP integrations & 24/7 SLA audit support.</p>
            <p className="text-3xl font-black text-white">Custom</p>
            <button onClick={onTryDemo} className="w-full py-2.5 rounded-xl border border-emerald-600/80 bg-[#06241A] text-white font-bold text-xs hover:bg-emerald-900 transition cursor-pointer">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-3xl mx-auto space-y-6">
        <h2 className="text-2xl font-extrabold text-center text-white">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl glass-card overflow-hidden bg-[#041B13] border border-emerald-800">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left font-bold text-xs flex items-center justify-between cursor-pointer text-white"
              >
                <span className="text-white">{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-emerald-300" />}
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs text-emerald-100 leading-relaxed border-t border-emerald-800 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
