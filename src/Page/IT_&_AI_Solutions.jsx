// Page/IT_&_AI_Solutions.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Cpu,
  Bot,
  Database,
  Server,
  Cloud,
  ShieldCheck,
  Layers,
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  Minus,
  Sparkles,
  Zap,
  Code,
  LineChart,
  FileSpreadsheet,
  CheckCircle2,
} from "lucide-react";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function ITAndAISolutions() {
  // State for Topics Navigator (5 topics)
  const [activeTopic, setActiveTopic] = useState(0);

  // State for FAQ Accordion (10 questions)
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Section 1: Scope items (3 cards matching Artisans scope pattern)
  const scopeItems = [
    {
      step: "01",
      icon: Database,
      title: "Enterprise ERP & Automation",
      description:
        "Centralized finance, HR, inventory, and supply chain systems designed to eliminate manual data entry and streamline core Qatar operations.",
    },
    {
      step: "02",
      icon: Bot,
      title: "AI Agents & Smart Chatbots",
      description:
        "Bilingual Arabic and English customer support bots, automated WhatsApp workflows, and predictive business intelligence for modern enterprises.",
    },
    {
      step: "03",
      icon: Cloud,
      title: "Cloud Infrastructure & SaaS",
      description:
        "Scalable cloud architectures, secure POS and invoicing software, continuous technical support, and strict data sovereignty compliance.",
    },
  ];

  // Section 2: Selected IT & AI Systems Showcase
  const showcaseSystems = [
    {
      id: "01",
      tag: "ERP & OPERATIONS",
      title: "Enterprise Resource Planning (ERP)",
      subtitle: "Total control. Real-time data. Smarter operations.",
      description:
        "Integrates finance, HR & payroll, procurement, sales, and warehouse management into one unified, intelligent platform tailored to Qatar regulatory frameworks.",
      features: [
        "Finance & Qatari Tax Invoicing",
        "WPS-compliant HR & Payroll",
        "Inventory & Procurement Control",
        "Executive BI Analytics Dashboards",
      ],
      image: "/ERP Solutions.png",
      badge: "Enterprise Ready",
    },
    {
      id: "02",
      tag: "ARTIFICIAL INTELLIGENCE",
      title: "AI Solutions & Conversational Chatbots",
      subtitle: "AI that listens, understands, and executes 24/7.",
      description:
        "Automate high-volume customer interactions across WhatsApp, web portals, and internal workflows with multilingual Arabic/English natural language processing.",
      features: [
        "24/7 Omnichannel Customer Support",
        "WhatsApp Business API Automation",
        "Internal Knowledge Base LLM Assistants",
        "Predictive Sales & Lead Scoring",
      ],
      image: "/AI and Chatbots Illustration.png",
      badge: "LLM Powered",
    },
    {
      id: "03",
      tag: "FINANCIAL SOFTWARE",
      title: "Smart Billing & Invoicing Systems",
      subtitle: "Accelerate cash flow and automate financial reporting.",
      description:
        "Generate compliant digital invoices with integrated QR codes, track real-time payments, and maintain complete audit trails with multi-currency support.",
      features: [
        "Automated QR Invoice Generation",
        "Real-Time Payment Reconciliation",
        "Multi-User Role Permissions",
        "End-of-Month Audit & Ledger Reports",
      ],
      image: "/Billing and Invoice illustration copy.png",
      badge: "Fintech Grade",
    },
    {
      id: "04",
      tag: "CLOUD & SAAS",
      title: "Cloud SaaS Product Engineering",
      subtitle: "From concept to scalable multi-tenant architecture.",
      description:
        "We build high-availability cloud-native software products for startups and enterprises, complete with microservices, API integrations, and robust security.",
      features: [
        "Multi-Tenant Cloud Architecture",
        "High-Availability Auto-Scaling",
        "SOC-2 & Local Data Compliance",
        "CI/CD Automated Deployment Pipelines",
      ],
      image: "/Saas Products Illustration.png",
      badge: "Cloud Native",
    },
  ];

  // Section 3: The Way We Work (4 sequential process steps on dark green background)
  const workflowSteps = [
    {
      step: "01",
      title: "Understand",
      description:
        "We assess your existing IT architecture, operational bottlenecks, data security requirements, and strategic business goals in Qatar.",
    },
    {
      step: "02",
      title: "Shape",
      description:
        "We architect system blueprints, choose the right technology stack, map out data models, and define delivery milestones with clear deliverables.",
    },
    {
      step: "03",
      title: "Engineer & Train",
      description:
        "Agile software engineering, rigorous security audits, and AI model fine-tuning with local Arabic/English context and continuous user validation.",
    },
    {
      step: "04",
      title: "Deploy & Support",
      description:
        "Seamless cloud or on-premise deployment, team training workshops, and SLA-backed maintenance for 99.9% operational uptime.",
    },
  ];

  // Section 4: 5 In-Depth Topics (Interactive Vertical Tabs)
  const topicsData = [
    {
      id: "01",
      navTitle: "Enterprise ERP Solutions",
      title: "Enterprise ERP Built for Qatar Business Scale",
      paragraphs: [
        "Modern businesses in Qatar require integrated visibility across every department. Disconnected spreadsheets and legacy software lead to inventory discrepancies, delayed financial reporting, and payroll compliance risks. Our ERP solutions bring finance, human resources, supply chain, and client relations into a unified, high-security ecosystem.",
        "Built with bilingual Arabic and English capabilities, our ERP systems natively support Qatar Wage Protection System (WPS) files, local commercial invoicing regulations, and multi-branch inventory tracking across Doha and industrial zones.",
        "With customizable access tiers and automated workflow approvals, leadership teams gain live visibility into profitability, operational burn rate, and resource allocation without waiting for manual monthly reconciliation.",
      ],
      highlights: [
        "Unified general ledger, accounts payable, and accounts receivable",
        "Automated WPS bank file generation for compliant Qatar payroll",
        "Multi-location inventory tracking with barcode and RFID integration",
        "Role-based access controls with end-to-end data encryption",
      ],
    },
    {
      id: "02",
      navTitle: "AI Agents & WhatsApp Bots",
      title: "Intelligent AI Automations & Conversational Bots",
      paragraphs: [
        "Customer expectations in the Gulf region demand instant, accurate, and culturally fluent responses. Worknest Connect engineers intelligent AI agents that handle enquiries, qualify leads, and trigger internal operational actions around the clock.",
        "Our bots are trained on your specific product catalogs, service documentation, and FAQs. They understand Gulf Arabic dialects and English nuances, handling complex customer queries on WhatsApp, web portals, and mobile apps seamlessly.",
        "Beyond customer support, we deploy internal AI agents that automate document extraction, contract reviews, and predictive inventory reordering—saving hundreds of staff hours every month.",
      ],
      highlights: [
        "Native integration with official WhatsApp Business API",
        "Bilingual conversational intelligence supporting Arabic and English",
        "Seamless human agent handoff for complex escalation scenarios",
        "Full analytics on enquiry volumes, resolution times, and conversion rates",
      ],
    },
    {
      id: "03",
      navTitle: "Billing, POS & Invoicing",
      title: "Modern POS & Automated Billing Systems",
      paragraphs: [
        "Whether you run high-volume retail locations, hospitality venues, or B2B professional services in Qatar, billing must be swift, accurate, and transparent. Our billing and POS solutions minimize checkout queues while giving management real-time fiscal control.",
        "Each transaction automatically updates your inventory balances and general ledger, eliminating manual end-of-day data re-entry. Our POS systems support all major Qatari payment cards, contactless NFC, and split billing.",
        "For B2B companies, automated recurring billing, milestone invoice generation, and automated payment reminders significantly reduce DSO (Days Sales Outstanding) and preserve healthy cash flow.",
      ],
      highlights: [
        "Fast-touch POS terminal interface with offline transaction buffering",
        "Automated PDF invoice dispatch with QR codes and payment gateway links",
        "Instant multi-store inventory sync preventing overselling",
        "Detailed VAT-ready and tax-compliant financial auditing reports",
      ],
    },
    {
      id: "04",
      navTitle: "Cloud SaaS Product Engineering",
      title: "End-to-End Cloud SaaS & Software Engineering",
      paragraphs: [
        "Building a scalable software product requires more than clean code—it demands strategic architecture, robust cloud infrastructure, and an intuitive user experience. Worknest Connect partners with founders and enterprises to build cloud-native SaaS platforms from MVP to market leader.",
        "We employ modern microservices architecture, serverless cloud functions, and multi-tenant database isolation to ensure your software handles rapid user growth with zero performance degradation.",
        "From initial API design and automated CI/CD deployment pipelines to rigorous penetration testing and continuous cloud monitoring, we deliver resilient digital products designed to win in competitive markets.",
      ],
      highlights: [
        "Multi-tenant architectures with strict tenant data isolation",
        "Automated CI/CD pipelines enabling zero-downtime updates",
        "Elastic autoscaling designed to handle traffic spikes effortlessly",
        "Comprehensive API documentation and developer portal setup",
      ],
    },
    {
      id: "05",
      navTitle: "Data Security & Cloud SLA",
      title: "Enterprise Cybersecurity, Cloud Hosting & SLA Support",
      paragraphs: [
        "In an era of sophisticated cyber threats and strict regional data regulations, your IT infrastructure must be impervious to breaches while maintaining 99.9% availability. Worknest Connect designs fortified cloud and hybrid server environments.",
        "We align your hosting environment with Qatar's National Cyber Security Agency (NCSA) guidelines, ensuring critical business data remains protected with AES-256 encryption at rest and in transit.",
        "Our managed IT services include 24/7 server health monitoring, automated daily geo-redundant backups, vulnerability patching, and guaranteed response SLAs so your business operations never halt.",
      ],
      highlights: [
        "Adherence to Qatar National Cyber Security standards & data sovereignty",
        "Geo-redundant automated backup systems with instant failover",
        "24/7 proactive security operations center (SOC) monitoring",
        "Dedicated technical account manager with guaranteed response times",
      ],
    },
  ];

  // Section 5: Quote Brief Checklist Items
  const quoteChecklist = [
    "Core system modules needed (ERP, CRM, POS, Invoicing)",
    "AI automation & WhatsApp Business API scope",
    "Current software stack & third-party API integrations",
    "Hosting preferences (Cloud Azure/AWS or Qatar On-Premise)",
    "Target user seats, branches & implementation timeline",
  ];

  // Section 6: FAQ Accordion (10 Items)
  const faqItems = [
    {
      id: "01",
      question: "Can your ERP system integrate with Qatar's Wage Protection System (WPS)?",
      answer:
        "Yes, absolutely. Our ERP and payroll modules generate bank-compliant SIF (Salary Information File) formats adhering strictly to Qatar Ministry of Labour and Qatar Central Bank WPS standards, preventing regulatory delays and penalties.",
    },
    {
      id: "02",
      question: "How does the AI chatbot handle Arabic dialects spoken in Qatar?",
      answer:
        "Our AI models are fine-tuned using regional Gulf Arabic (Khaleeji) terminology as well as Modern Standard Arabic (MSA) and English. The bot comprehends colloquial questions, abbreviations, and context effortlessly, ensuring natural conversations with your customers.",
    },
    {
      id: "03",
      question: "Can we migrate our existing historical data to the new ERP or billing software?",
      answer:
        "Yes. Our engineering team conducts comprehensive data mapping and cleansing before migration. We securely extract, transform, and import your existing customer records, product catalogs, historical invoices, and inventory logs with zero data loss.",
    },
    {
      id: "04",
      question: "Do you offer cloud hosting hosted in Qatar data centers?",
      answer:
        "Yes. Depending on your organization's compliance and data sovereignty requirements, we can host your systems in local Qatar cloud regions (such as Microsoft Azure Qatar Central or Google Cloud Doha) or on your private on-premise servers.",
    },
    {
      id: "05",
      question: "How long does a typical custom ERP or SaaS development take?",
      answer:
        "Standard modular ERP and billing deployments usually launch within 4 to 8 weeks. Highly tailored enterprise platforms or complex SaaS applications with custom AI integrations generally require 8 to 16 weeks, structured across phased milestone releases.",
    },
    {
      id: "06",
      question: "Can your POS and billing software operate when the internet goes down?",
      answer:
        "Yes. Our POS systems include offline transaction caching. Staff can continue ringing up sales, printing receipts, and scanning items without interruption. The moment internet connectivity restores, the system securely syncs all records to the central cloud database.",
    },
    {
      id: "07",
      question: "Will our internal team receive training on how to operate the new systems?",
      answer:
        "Yes. Every project includes structured hands-on training sessions for your administrators, finance team, and operational staff. We also provide bilingual user manuals, video walkthroughs, and ongoing technical support.",
    },
    {
      id: "08",
      question: "What level of ongoing technical support and SLA do you provide after launch?",
      answer:
        "We offer tiered Annual Maintenance Contracts (AMC) that include 24/7 uptime monitoring, critical security patching, automated backups, and dedicated priority support channels with guaranteed 1-hour critical response times.",
    },
    {
      id: "09",
      question: "Can your systems connect with our existing e-commerce website or mobile app?",
      answer:
        "Yes. We build modern RESTful and GraphQL APIs that seamlessly synchronize orders, customer profiles, payment statuses, and inventory levels in real time with your mobile apps, Shopify, WooCommerce, or custom web portals.",
    },
    {
      id: "10",
      question: "How do we get started with an initial IT & AI feasibility study?",
      answer:
        "You can click 'Discuss your project' or contact our Doha team. We will schedule a technical discovery call to review your current processes, identify automation opportunities, and provide a clear scope, roadmap, and commercial proposal.",
    },
  ];

  return (
    <div className="w-full bg-[#f8faf9] text-slate-800 antialiased selection:bg-[#076950] selection:text-white">
      {/* ========================================================================= */}
      {/* HERO SECTION - WORKNEST GREEN THEME (MATCHING ALL SERVICE PAGES) */}
      {/* ========================================================================= */}
      <header className="relative w-full min-h-[80vh] flex items-center bg-gradient-to-br from-[#065e47] via-[#044a37] to-[#022e23] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20 rounded-none shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] relative z-20">
        {/* Modern Tech Background with Flowing Digital Lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute inset-0 bg-[radial-gradient(#34d399_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-15 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_50%,transparent_100%)]"></div>
          <div className="absolute -top-24 -left-20 w-[500px] h-[500px] bg-emerald-400/15 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-emerald-300/15 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: "6s" }}></div>
          <div className="absolute -bottom-28 right-1/4 w-[600px] h-[350px] bg-teal-400/10 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: "8s" }}></div>

          <svg
            className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
            viewBox="0 0 1440 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="itAiWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.6" />
                <stop offset="80%" stopColor="#34d399" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 460 C 280 200, 560 520, 1020 260 C 1220 150, 1420 190, 1520 230"
              stroke="url(#itAiWave)"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content Column */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              {/* Tag / Badge Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>IT &amp; AI SOLUTIONS · QATAR</span>
              </div>

              {/* Display Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
                Enterprise IT systems &amp; intelligent AI solutions built for Qatar businesses.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-8 leading-relaxed font-light">
                From high-capacity cloud ERP systems and automated billing platforms to custom Arabic AI
                chatbots and scalable SaaS products, we engineer resilient digital infrastructure designed to
                automate workflows and accelerate enterprise growth.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-[#065f46] font-bold text-sm sm:text-base shadow-xl hover:bg-emerald-50 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  Discuss your project
                </Link>

                <a
                  href="#showcase"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:scale-105 transition-all duration-300"
                >
                  See enterprise systems
                </a>
              </div>
            </ScrollReveal>

            {/* Right Mockup Card Column (Sharp corner radius none + shadow) */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 flex justify-center lg:justify-end w-full">
              <div className="relative w-full max-w-[540px] group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-400/25 via-teal-300/20 to-transparent rounded-none blur-2xl pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>

                {/* Tech Showcase Frame in Glass Container */}
                <div className="relative bg-white/20 p-2 sm:p-2.5 rounded-none border border-white/30 backdrop-blur-md shadow-2xl transition-all duration-500 group-hover:scale-[1.01]">
                  <div className="rounded-none bg-white p-5 sm:p-6 border border-emerald-100 text-slate-800 relative overflow-hidden shadow-2xl">
                    {/* Header bar */}
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <div className="flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-slate-800">
                          Worknest Core System Engine
                        </span>
                      </div>
                      <span className="text-[10px] sm:text-xs font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#076950] border border-emerald-200 font-semibold">
                        v4.2 Live
                      </span>
                    </div>

                    {/* System Graphic Preview */}
                    <div className="my-5 rounded-none overflow-hidden relative bg-[#eaf4ef]/60">
                      <img
                        src="/ERP Solutions.png"
                        alt="Worknest ERP Solutions"
                        className="w-full h-48 sm:h-56 object-cover mx-auto transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Metrics Footer */}
                    <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-100 text-center">
                      <div className="bg-slate-50 p-2 rounded-none border border-slate-200/70">
                        <div className="text-[10px] text-slate-500 font-medium">Response</div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 font-mono">&lt; 120ms</div>
                      </div>
                      <div className="bg-emerald-50/60 p-2 rounded-none border border-emerald-200/70">
                        <div className="text-[10px] text-[#076950] font-medium">Security</div>
                        <div className="text-xs sm:text-sm font-bold text-[#076950] font-mono">SOC-2</div>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-none border border-slate-200/70">
                        <div className="text-[10px] text-slate-500 font-medium">Compliance</div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 font-mono">Qatar WPS</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-6 bg-white rounded-none p-3.5 sm:p-4 shadow-2xl border border-emerald-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-none bg-emerald-100 flex items-center justify-center text-[#076950]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">AI Powered Automation</div>
                    <div className="text-[11px] text-slate-500">Bilingual Arabic &amp; English</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* SECTION 1: INCLUDED IN THE SCOPE DISCUSSION (3 Cards Pattern) */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#f8faf9] relative">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          {/* Section Header */}
          <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#076950] text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#076950]" />
              INCLUDED IN THE SCOPE DISCUSSION
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              What's included in your project scope?
            </h2>
          </ScrollReveal>

          {/* 3 Scope Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {scopeItems.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <ScrollReveal
                  key={idx}
                  direction={getGridDirection(idx, 3)}
                  delay={idx * 0.08}
                  className="h-full"
                >
                <div
                  className="h-full bg-white rounded-none p-8 sm:p-10 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-300/80 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-14 h-14 rounded-none bg-emerald-50 text-[#076950] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300">
                        <IconComponent className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-[#076950] transition-colors">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: ENTERPRISE SYSTEMS SHOWCASE (Product Mockup Cards) */}
      {/* ========================================================================= */}
      <section id="showcase" className="py-20 bg-white border-t border-slate-100">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#076950] text-xs font-bold uppercase tracking-wider mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#076950]" />
                PROVEN ENTERPRISE DEPLOYMENTS / WORKNEST CONNECT
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Enterprise systems built for real operations.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#076950] hover:text-[#05523e] group transition-colors"
            >
              <span>Discuss custom system rollout</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>

          {/* Showcase Grid: 2x2 Clean Structured Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {showcaseSystems.map((item, idx) => (
              <ScrollReveal key={idx} direction={getGridDirection(idx, 2)} delay={(idx % 2) * 0.08} className="h-full">
              <div
                className="h-full bg-[#fcfdfd] rounded-none border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Illustration Frame */}
                <div className="h-64 sm:h-72 w-full bg-linear-to-b from-slate-100/60 to-white flex items-center justify-center p-6 relative overflow-hidden border-b border-slate-100">
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white shadow-sm border border-slate-200 text-[#076950]">
                      {item.badge}
                    </span>
                  </div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold tracking-wider uppercase text-[#076950]">
                        {item.tag}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-400">{item.id}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm font-semibold text-emerald-800 mb-3">{item.subtitle}</p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                      {item.description}
                    </p>

                    {/* Features checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-slate-100">
                      {item.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#076950] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#076950] group-hover:text-[#05523e] transition-colors"
                    >
                      <span>Request feature demo</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: THE WAY WE WORK (Dark Luxury Green Section) */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#04261d] text-white relative overflow-hidden">
        {/* Ambient Dark Forest Background Accents */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-96 h-96 rounded-full bg-[#076950]/30 blur-3xl pointer-events-none" />

        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
          {/* Header */}
          <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              THE WAY WE WORK
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Clear steps. Shared expectations.
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/80 font-normal">
              A disciplined, phased engineering methodology that minimizes downtime and guarantees
              seamless adoption across your organization.
            </p>
          </ScrollReveal>

          {/* 4 Process Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => (
              <ScrollReveal key={idx} direction={getGridDirection(idx, 4)} delay={idx * 0.08} className="h-full">
              <div
                className="h-full bg-white/5 hover:bg-white/10 rounded-none p-7 border border-white/10 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#076950] text-emerald-200 text-xs font-bold font-mono flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-400 group-hover:text-slate-900 transition-all duration-300">
                    {step.step}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/70 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: EXPLORE THE DETAILS (Interactive Vertical Tabs) */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#f8faf9] relative">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#076950] text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#076950]" />
              EXPLORE THE DETAILS
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              More about the service.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Nav Tabs */}
            <ScrollReveal direction="left" className="lg:col-span-4 flex flex-col space-y-2">
              {topicsData.map((topic, idx) => {
                const isActive = activeTopic === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveTopic(idx)}
                    className={`text-left px-5 py-4 rounded-none font-medium text-sm sm:text-base transition-all duration-200 flex items-center justify-between ${
                      isActive
                        ? "bg-[#076950] text-white shadow-lg shadow-[#076950]/20 font-semibold"
                        : "bg-white hover:bg-slate-100/80 text-slate-700 border border-slate-200/80"
                    }`}
                  >
                    <span>{topic.navTitle}</span>
                    <span
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {topic.id}
                    </span>
                  </button>
                );
              })}
            </ScrollReveal>

            {/* Right Topic Details Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-8 bg-white rounded-none p-8 sm:p-12 border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
                <span className="text-xs font-mono font-bold text-[#076950] uppercase tracking-wider">
                  DOMAIN SPECIFICATION · {topicsData[activeTopic].id}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Topic {activeTopic + 1} of {topicsData.length}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-6 tracking-tight">
                {topicsData[activeTopic].title}
              </h3>

              <div className="space-y-4 mb-8 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {topicsData[activeTopic].paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {/* Topic Key Highlights */}
              <div className="p-6 rounded-none bg-emerald-50/60 border border-emerald-100 mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#076950] mb-4">
                  Core Implementation Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {topicsData[activeTopic].highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#076950] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prev / Next Topic Controls */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <button
                  onClick={() => setActiveTopic((prev) => (prev > 0 ? prev - 1 : topicsData.length - 1))}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#076950] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous topic</span>
                </button>
                <button
                  onClick={() => setActiveTopic((prev) => (prev < topicsData.length - 1 ? prev + 1 : 0))}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#076950] hover:text-[#05523e] transition-colors"
                >
                  <span>Next topic</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: PROPOSAL BRIEF (What Will Your Project Need?) */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-100">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="rounded-none bg-linear-to-br from-emerald-50/50 via-white to-slate-50 border border-slate-200/90 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column */}
              <ScrollReveal direction="left" className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#076950] mb-3 block">
                  BEFORE YOU REQUEST A PROPOSAL
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
                  What will your project need?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 max-w-xl font-normal">
                  Connect your business operations, data security requirements, and scalability goals. Begin
                  with how your organization operates, then decide where automation, ERP integration, and AI
                  can drive maximum return on investment.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#076950] hover:bg-[#05523e] text-white font-medium text-sm sm:text-base shadow-lg shadow-[#076950]/20 hover:shadow-xl transition-all duration-300"
                >
                  Discuss the scope →
                </Link>
              </ScrollReveal>

              {/* Right Column: Quote Checklist */}
              <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 bg-white rounded-none p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                  What shapes your quote
                </h3>
                <p className="text-xs text-slate-500 mb-5">
                  A clear brief helps us recommend the right architecture and timeline.
                </p>

                <div className="space-y-3 mb-6">
                  {quoteChecklist.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#076950] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400">
                  Scope, system architecture, SLA, and timeline are confirmed in your proposal.
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: FAQ ACCORDION (10 Items) */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#f8faf9] border-t border-slate-100">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#076950] text-xs font-bold uppercase tracking-wider mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#076950]" />
                GOOD QUESTIONS
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Questions about IT & AI solutions.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#076950] hover:text-[#05523e] group transition-colors"
            >
              <span>Ask our tech architects</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>

          {/* Accordion List */}
          <div className="space-y-3">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <ScrollReveal
                  key={idx}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={Math.min(idx * 0.03, 0.18)}
                >
                <div
                  className="bg-white rounded-none border border-slate-200/80 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono font-bold text-slate-400">{faq.id}</span>
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {faq.question}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CONVERSION & FOOTER */}
      {/* ========================================================================= */}
      <TransformBussnation />
      <Footer />
    </div>
  );
}
