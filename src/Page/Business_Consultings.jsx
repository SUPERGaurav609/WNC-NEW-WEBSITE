// Page/Business_Consultings.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  FileText,
  Users,
  Compass,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  Minus,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Landmark,
  FileCheck,
} from "lucide-react";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function BusinessConsulting() {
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
      icon: Building2,
      title: "Company Formation & Licensing",
      description:
        "Full-cycle company registration across Mainland Qatar, Qatar Free Zones (QFZ), and Qatar Financial Centre (QFC) with 100% foreign ownership guidance.",
    },
    {
      step: "02",
      icon: FileText,
      title: "Government PRO & Liaison",
      description:
        "Expedited processing for Commercial Registration (CR), Trade Licenses, Establishment Cards, visa quotas, and labor contracts with MOCI & MOI.",
    },
    {
      step: "03",
      icon: Compass,
      title: "Market Entry & Strategic Growth",
      description:
        "Deep local market intelligence, competitor benchmarking, feasibility studies, and compliant corporate governance roadmaps for sustainable regional scaling.",
    },
  ];

  // Section 2: Selected Consulting Practice Areas Showcase
  const showcasePractices = [
    {
      id: "01",
      tag: "CORPORATE STRUCTURING",
      title: "Business Setup & Advisory",
      subtitle: "Launch your Qatar enterprise with certainty and speed.",
      description:
        "We guide founders and multinational corporations through legal structuring, commercial registration, municipal approvals, and corporate bank account opening.",
      features: [
        "100% Foreign Ownership Structuring",
        "MOCI Commercial Registration (CR)",
        "Municipality Trade License & Signage",
        "Corporate Banking & Capital Deposit Support",
      ],
      image: "/Business Setup Support illustration.png",
      badge: "Mainland & Freezone",
    },
    {
      id: "02",
      tag: "GOVERNMENT LIAISON",
      title: "Professional Corporate PRO Services",
      subtitle: "We handle the formalities—you focus on commercial growth.",
      description:
        "End-to-end management of official government procedures, document attestations, visa quotas, and annual commercial license renewals across all Qatari ministries.",
      features: [
        "Establishment Card & Computer Card Processing",
        "Work Visa Quotas & Labor Approvals",
        "Ministry Document Attestation & Legal Translation",
        "Annual Commercial License Renewals",
      ],
      image: "/PRO services Illustration.png",
      badge: "Full Retainer Available",
    },
    {
      id: "03",
      tag: "EXPANSION & STRATEGY",
      title: "Market Entry & Feasibility Studies",
      subtitle: "Enter the Qatari market with clarity, data, and certainty.",
      description:
        "Detailed consumer analysis, regulatory feasibility, supply chain mapping, and competitive intelligence to establish a winning regional presence from day one.",
      features: [
        "Comprehensive Qatar Feasibility Studies",
        "Competitor Benchmarking & Pricing Analysis",
        "Local Partner & Joint Venture Advisory",
        "Go-To-Market Implementation Roadmaps",
      ],
      image: "/Market Entry Guidance Illustration.png",
      badge: "Strategic Advisory",
    },
    {
      id: "04",
      tag: "ORGANIZATION & HR",
      title: "HR Policy & Qatar Labor Law Compliance",
      subtitle: "People-first organizational systems aligned with local law.",
      description:
        "Craft compliant employee handbooks, structured compensation grades, and employment contracts fully adhering to Qatar Ministry of Labour and WPS regulations.",
      features: [
        "Ministry-Approved Employment Contracts",
        "Wage Protection System (WPS) Compliance",
        "Employee Handbooks & Code of Conduct",
        "Performance Management & Appraisal Systems",
      ],
      image: "/HR Policy Basics Illustration.png",
      badge: "Ministry Compliant",
    },
  ];

  // Section 3: The Way We Work (4 sequential process steps on dark green background)
  const workflowSteps = [
    {
      step: "01",
      title: "Discovery & Audit",
      description:
        "We evaluate your commercial model, intended activities, target corporate structure, and compliance obligations in Qatar.",
    },
    {
      step: "02",
      title: "Strategic Formulation",
      description:
        "We recommend the optimal jurisdiction (Mainland vs Free Zone vs QFC), draft the documentation roadmap, and establish firm milestone timelines.",
    },
    {
      step: "03",
      title: "Execution & Liaison",
      description:
        "Our PRO and legal advisory team handles filings with MOCI, Ministry of Labour, Chamber of Commerce, and municipal bodies with total transparency.",
    },
    {
      step: "04",
      title: "Launch & Ongoing Advisory",
      description:
        "We secure the final Commercial License, assist with corporate bank accounts, and provide ongoing corporate secretarial and PRO support.",
    },
  ];

  // Section 4: 5 In-Depth Topics (Interactive Vertical Tabs)
  const topicsData = [
    {
      id: "01",
      navTitle: "Company Formation in Qatar",
      title: "Choosing the Right Corporate Structure in Qatar",
      paragraphs: [
        "Qatar offers exceptional commercial opportunities supported by world-class infrastructure and investor-friendly laws. However, choosing the appropriate jurisdiction—Mainland (under Law No. 1 of 2019 permitting up to 100% foreign ownership in most sectors), Qatar Free Zones (QFZ), or the Qatar Financial Centre (QFC)—dictates your operational flexibility, tax obligations, and regulatory requirements.",
        "Worknest Connect provides objective, end-to-end guidance to align your corporate objectives with Qatar's legal framework. We manage articles of association drafting, ministry approvals, capital verification, and commercial registration issuance without unnecessary delays.",
        "Our established relationships with ministerial authorities ensure your business receives all statutory approvals promptly, allowing you to commence commercial trading and hire staff on schedule.",
      ],
      highlights: [
        "Mainland LLC formation with 100% foreign ownership assessment",
        "Qatar Financial Centre (QFC) setup for professional and financial firms",
        "Qatar Free Zones (QFZ) incorporation for manufacturing, logistics & tech",
        "Branch Office and Representative Office registration for international entities",
      ],
    },
    {
      id: "02",
      navTitle: "Comprehensive PRO Services",
      title: "End-to-End Corporate Government Liaison (PRO)",
      paragraphs: [
        "Navigating government departments, municipal regulations, and immigration protocols can divert valuable management attention away from business growth. Our dedicated PRO specialists serve as your primary corporate liaison with Qatari ministries.",
        "From initial Establishment Card issuance and Ministry of Labour approval to multi-national employee visa processing and document legalizations, we handle every submission with meticulous accuracy.",
        "We offer flexible monthly and annual corporate PRO retainer packages, ensuring all company trade licenses, lease contracts, and commercial registrations remain fully renewed and compliant year-round.",
      ],
      highlights: [
        "Turnkey Establishment Card (Computer Card) & Tax Card issuance",
        "Ministry of Interior & Ministry of Labour visa quota management",
        "Embassy document attestation and official certified Arabic translations",
        "Automated license renewal tracking preventing regulatory penalties",
      ],
    },
    {
      id: "03",
      navTitle: "Market Feasibility & Strategy",
      title: "Actionable Qatar Market Intelligence & Feasibility",
      paragraphs: [
        "Success in the Gulf requires nuanced local understanding. Consumer habits, procurement protocols, commercial leasing norms, and competitive dynamics in Doha differ significantly from Western and regional counterparts.",
        "Our market feasibility studies provide rigorous, data-driven intelligence on target customer demographics, pricing elasticity, distribution channels, and regulatory barriers to entry.",
        "We translate research into clear go-to-market strategies—identifying qualified distribution partners, prime commercial locations, and strategic positioning to maximize initial commercial traction.",
      ],
      highlights: [
        "Sector-specific Qatar market demand analysis and competitor profiling",
        "Financial modeling, operational expenditure, and revenue projections",
        "Commercial real estate advisory and office zoning verification",
        "Local partnership evaluation and joint venture agreement advisory",
      ],
    },
    {
      id: "04",
      navTitle: "HR Policy & Qatar Labor Law",
      title: "Compliant Human Resource Frameworks & WPS Integration",
      paragraphs: [
        "Building a productive, motivated workforce in Qatar requires strict adherence to Qatar Labour Law (Law No. 14 of 2004 and subsequent ministerial decrees), alongside clear, modern human resource practices.",
        "Worknest Connect assists companies in drafting comprehensive employee handbooks, standardized employment contracts, and disciplinary guidelines that protect company interests while fostering workplace transparency.",
        "We also implement compliant Wage Protection System (WPS) workflows, ensuring monthly salaries, leave settlements, and end-of-service gratuities are accurately calculated and processed through authorized financial institutions.",
      ],
      highlights: [
        "Bilingual English/Arabic employment contracts compliant with Ministry guidelines",
        "Wage Protection System (WPS) setup and monthly compliance audits",
        "Comprehensive employee handbooks detailing benefits, leave, and conduct",
        "End-of-service gratuity and severance calculation frameworks",
      ],
    },
    {
      id: "05",
      navTitle: "Tax & Corporate Governance",
      title: "Tax Registration, Auditing Readiness & Governance",
      paragraphs: [
        "Operating a business in Qatar entails compliance with the General Tax Authority (GTA), maintaining standardized financial accounts, and timely filing of annual tax returns via the Dhareeba digital portal.",
        "We advise businesses on tax residency certifications, withholding tax obligations on cross-border payments, and the 10% corporate tax regime on foreign-owned shareholdings.",
        "By instituting sound corporate governance structures, internal control procedures, and audit readiness protocols, we ensure your enterprise maintains an impeccable compliance standing with financial institutions and regulatory authorities.",
      ],
      highlights: [
        "General Tax Authority (GTA) Dhareeba portal registration and tax card issuance",
        "Corporate income tax structuring and withholding tax guidance",
        "Internal operational controls and documentation for external audit readiness",
        "Board resolutions and corporate secretarial advisory services",
      ],
    },
  ];

  // Section 5: Quote Brief Checklist Items
  const quoteChecklist = [
    "Desired corporate structure (Mainland LLC, QFC, Free Zone, Branch)",
    "Commercial activity codes (MOCI activity classification)",
    "Government PRO services needed (One-time setup vs Annual Retainer)",
    "Market entry feasibility or business plan requirements",
    "Target operational launch date and anticipated headcount",
  ];

  // Section 6: FAQ Accordion (10 Items)
  const faqItems = [
    {
      id: "01",
      question: "Can a foreign national own 100% of a company in Qatar?",
      answer:
        "Yes. Under Foreign Investment Law No. 1 of 2019, foreign investors can own up to 100% of the share capital in most economic sectors on Mainland Qatar (including technology, consulting, trade, healthcare, and tourism), subject to Ministry of Commerce and Industry (MOCI) approval. 100% foreign ownership is also standard in the Qatar Free Zones (QFZ) and Qatar Financial Centre (QFC).",
    },
    {
      id: "02",
      question: "What is the difference between setting up in Mainland Qatar vs. QFC vs. Free Zones?",
      answer:
        "Mainland Qatar allows businesses to trade freely across the entire local market and bid on government tenders, regulated by MOCI. The Qatar Financial Centre (QFC) is an English common-law environment ideal for professional, financial, and advisory firms with 100% foreign ownership. Qatar Free Zones (QFZ) cater primarily to international manufacturing, logistics, and tech exporters with zero customs duties and corporate tax holidays.",
    },
    {
      id: "03",
      question: "What essential documents are required to incorporate a company in Qatar?",
      answer:
        "Key requirements typically include proposed company trade names, Articles of Association (AoA), passport copies of shareholders/managers, trade license lease agreement (Ejari/attested lease), and initial MOCI activity approval. For corporate shareholders, attested parent company certificates of incorporation and board resolutions are required.",
    },
    {
      id: "04",
      question: "How long does the entire business setup process take in Qatar?",
      answer:
        "Obtaining the Commercial Registration (CR) usually takes 3 to 7 working days once initial approvals and name reservations are cleared. Securing the Trade License (Tarkhees), Establishment Card, and municipal approvals typically completes within an additional 2 to 3 weeks.",
    },
    {
      id: "05",
      question: "What are Corporate PRO services, and why are they necessary?",
      answer:
        "Public Relations Officer (PRO) services encompass all official liaisons between your company and Qatari ministries (MOCI, Ministry of Interior, Ministry of Labour, General Tax Authority, Municipality). PROs manage visa quotas, work permits, labor contract registrations, Establishment Cards, and annual license renewals, ensuring continuous legal compliance.",
    },
    {
      id: "06",
      question: "What is the Wage Protection System (WPS) in Qatar?",
      answer:
        "The Wage Protection System (WPS) is a mandatory electronic salary transfer system overseen by the Ministry of Labour and Qatar Central Bank. All registered private companies must pay employees in Qatari Riyals through authorized Qatari banks or financial institutions within statutory deadlines to maintain compliance.",
    },
    {
      id: "07",
      question: "What corporate taxes apply to businesses in Qatar?",
      answer:
        "Qatar levies a competitive 10% corporate tax rate on the net taxable profit earned from sources in Qatar attributable to foreign-owned shares. Companies 100% owned by Qatari or GCC nationals are generally exempt from corporate income tax. In addition, personal income tax is zero percent.",
    },
    {
      id: "08",
      question: "Can Worknest Connect assist with corporate bank account opening in Doha?",
      answer:
        "Yes. We prepare complete, bank-ready corporate documentation packs (CR, AoA, Trade License, Establishment Card, business profile, and shareholder KYC documents) and facilitate introductions to reputable corporate banking managers across major local and international banks in Qatar.",
    },
    {
      id: "09",
      question: "Do you offer ongoing monthly PRO and corporate secretarial retainers?",
      answer:
        "Yes. Many of our clients opt for our dedicated corporate PRO retainer. Under this model, an assigned PRO account manager handles all monthly visa filings, labor contract updates, document attestations, and license renewals, providing predictable fixed costs and total peace of mind.",
    },
    {
      id: "10",
      question: "How do we get started with an initial business consulting assessment?",
      answer:
        "Simply click 'Discuss your business goals' or contact our advisory team in Doha. We will arrange a confidential discovery session to evaluate your target activities, recommend the ideal structure, and provide a comprehensive proposal with transparent timelines and costs.",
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
              <linearGradient id="bcWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.6" />
                <stop offset="80%" stopColor="#34d399" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 460 C 280 200, 560 520, 1020 260 C 1220 150, 1420 190, 1520 230"
              stroke="url(#bcWave)"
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
                <span>BUSINESS CONSULTING · QATAR</span>
              </div>

              {/* Display Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
                Strategic business consulting in Qatar for sustainable market growth.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-8 leading-relaxed font-light">
                From company formation and government PRO services to market entry advisory and operational
                restructuring, we give founders and international enterprises the local insight, legal clarity,
                and execution support needed to thrive in Qatar's dynamic economy.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-[#065f46] font-bold text-sm sm:text-base shadow-xl hover:bg-emerald-50 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  Discuss your business goals
                </Link>

                <a
                  href="#practices"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:scale-105 transition-all duration-300"
                >
                  Explore practice areas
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
                          Qatar Advisory Practice
                        </span>
                      </div>
                      <span className="text-[10px] sm:text-xs font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#076950] border border-emerald-200 font-semibold">
                        MOCI · QFC · QFZ
                      </span>
                    </div>

                    {/* Graphic Preview */}
                    <div className="my-5 rounded-none overflow-hidden relative bg-[#eaf4ef]/60">
                      <img
                        src="/Business Setup Support illustration.png"
                        alt="Worknest Business Setup Support"
                        className="w-full h-48 sm:h-56 object-cover mx-auto transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Metrics Footer */}
                    <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-100 text-center">
                      <div className="bg-emerald-50/60 p-2 rounded-none border border-emerald-200/70">
                        <div className="text-[10px] text-[#076950] font-medium">Foreign Equity</div>
                        <div className="text-xs sm:text-sm font-bold text-[#076950] font-mono">Up to 100%</div>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-none border border-slate-200/70">
                        <div className="text-[10px] text-slate-500 font-medium">Incorporation</div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 font-mono">3–7 Days</div>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-none border border-slate-200/70">
                        <div className="text-[10px] text-slate-500 font-medium">Gov. Liaison</div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 font-mono">Full PRO</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-6 bg-white rounded-none p-3.5 sm:p-4 shadow-2xl border border-emerald-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-none bg-emerald-100 flex items-center justify-center text-[#076950]">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Qatar Law No. 1 / 2019</div>
                    <div className="text-[11px] text-slate-500">Foreign Investment Compliant</div>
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
      {/* SECTION 2: STRATEGIC PRACTICE AREAS (Showcase Cards with Real Illustrations) */}
      {/* ========================================================================= */}
      <section id="practices" className="py-20 bg-white border-t border-slate-100">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#076950] text-xs font-bold uppercase tracking-wider mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#076950]" />
                STRATEGIC PRACTICE AREAS / WORKNEST CONNECT
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Proven advisory services for founders and enterprises.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#076950] hover:text-[#05523e] group transition-colors"
            >
              <span>Request confidential advisory call</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>

          {/* Practice Areas Grid: 2x2 Structured Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {showcasePractices.map((item, idx) => (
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
                      <span>Inquire about this practice</span>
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
              A transparent, structured consulting process that navigates ministerial approvals efficiently
              and keeps your commercial launch firmly on track.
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
                  CONSULTING PRACTICE BRIEF · {topicsData[activeTopic].id}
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
                  Key Strategic Deliverables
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
                  Clarify your business objectives, industry sector, and expansion timeline in Qatar. We tailor
                  our advisory scope to match your exact commercial milestones, ensuring full compliance and
                  zero wasted capital.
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
                  A clear brief helps us recommend the right legal structure and roadmap.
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
                  Scope, government statutory fees, and timeline are confirmed in your proposal.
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
                Questions about business consulting in Qatar.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#076950] hover:text-[#05523e] group transition-colors"
            >
              <span>Ask our corporate advisors</span>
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
