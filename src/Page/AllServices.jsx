import React from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  Settings,
  Palette,
  Code,
  Megaphone,
  ArrowRight,
  CheckCircle2,
  Database,
  Check,
  Layers,
  Globe,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

const AllServices = () => {
  const services = [
    {
      id: "01",
      tag: "DIGITAL GROWTH",
      icon: Megaphone,
      title: "Digital Marketing",
      description:
        "Performance-driven SEO, Google & Meta advertising, and bilingual content campaigns built to generate qualified enquiries in Qatar.",
      features: [
        "Search Engine Optimization (SEO)",
        "Meta & Google Ads Management",
        "Social Media Growth & Content",
        "Conversion & ROI Analytics",
      ],
      path: "/services/Digital_Marketing",
      ctaLabel: "Explore Digital Marketing",
    },
    {
      id: "02",
      tag: "BRAND & CREATIVE",
      icon: Palette,
      title: "Graphic Design & Branding",
      description:
        "Distinctive brand identities, corporate profiles, brochures, and campaign visuals crafted for clarity and regional impact.",
      features: [
        "Logo & Brand Identity Systems",
        "Corporate Profiles & Brochures",
        "UI/UX & Digital Media Graphics",
        "Bilingual Arabic/English Print",
      ],
      path: "/services/Graphic_designing_services",
      ctaLabel: "Explore Graphic Design",
    },
    {
      id: "03",
      tag: "WEB & MOBILE",
      icon: Code,
      title: "Website & App Development",
      description:
        "High-speed corporate websites, e-commerce stores, and custom iOS/Android mobile apps tailored to your operational workflows.",
      features: [
        "Custom Websites & Web Apps",
        "iOS & Android Mobile Apps",
        "E-Commerce & Payment Gateways",
        "Ongoing Hosting & Maintenance",
      ],
      path: "/services/Website_and_App_Development",
      ctaLabel: "Explore Web & App Dev",
    },
    {
      id: "04",
      tag: "AI & AUTOMATION",
      icon: Settings,
      title: "IT & AI Solutions",
      description:
        "Intelligent Arabic/English AI chatbots, WhatsApp automation, and resilient cloud software built for modern Qatar enterprises.",
      features: [
        "Bilingual AI Chatbots & Agents",
        "WhatsApp Business API Workflows",
        "Cloud SaaS Product Engineering",
        "Cybersecurity & SLA Support",
      ],
      path: "/services/IT_&_AI_Solutions",
      ctaLabel: "Explore IT & AI Solutions",
    },
    {
      id: "05",
      tag: "STRATEGY & PRO",
      icon: TrendingUp,
      title: "Business Consulting",
      description:
        "End-to-end Qatar company formation, MOCI/QFC/QFZ licensing, government PRO liaison, and sustainable market entry strategy.",
      features: [
        "Company Formation & Licensing",
        "Government PRO & Liaison",
        "Market Entry & Feasibility",
        "Operational Restructuring",
      ],
      path: "/services/Business_Consultings",
      ctaLabel: "Explore Business Consulting",
    },
    {
      id: "06",
      tag: "ERP & OPERATIONS",
      icon: Database,
      title: "ERP, POS & Billing Systems",
      description:
        "Unified finance, WPS-compliant HR & payroll, inventory control, and retail POS software engineered around Qatari regulations.",
      features: [
        "Finance & Automated Invoicing",
        "WPS-Compliant HR & Payroll",
        "Multi-Branch Inventory & POS",
        "Real-Time BI Dashboards",
      ],
      path: "/services/IT_&_AI_Solutions#showcase",
      ctaLabel: "Explore ERP & POS",
      isERP: true,
    },
  ];

  const pillars = [
    {
      step: "01",
      icon: Layers,
      title: "One Integrated Team",
      description:
        "Designers, engineers, marketers, and business consultants work together so your brand, website, and operations stay aligned.",
    },
    {
      step: "02",
      icon: Globe,
      title: "Built for Qatar & GCC",
      description:
        "Fluent Arabic and English execution with deep familiarity in local customer expectations, WPS payroll, and MOCI workflows.",
    },
    {
      step: "03",
      icon: ShieldCheck,
      title: "Clear Scope & Milestones",
      description:
        "Transparent itemized proposals, agreed timelines, and structured milestone reviews before a single line of code or design starts.",
    },
    {
      step: "04",
      icon: Headphones,
      title: "Local Doha Support",
      description:
        "Meet our team in person at Central Complex, Doha, and rely on proactive maintenance and SLA support after launch.",
    },
  ];

  const consultationChecklist = [
    "Your core business goals & target audience in Qatar",
    "Which services connect together (web, brand, marketing, or ERP)",
    "Required integrations, languages (Arabic/English), & compliance",
    "Target launch timeline, milestones, & ongoing support needs",
  ];

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800 antialiased selection:bg-[#076950] selection:text-white">
      {/* ========================================================================= */}
      {/* HERO SECTION - SIGNATURE WORKNEST GREEN THEME (MATCHING ALL SERVICE PAGES) */}
      {/* ========================================================================= */}
      <header className="relative w-full min-h-[80vh] flex items-center bg-gradient-to-br from-[#065e47] via-[#044a37] to-[#022e23] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20 rounded-none shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] z-20">
        {/* Modern Tech Background with Flowing Digital Lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute inset-0 bg-[radial-gradient(#34d399_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-15 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_50%,transparent_100%)]"></div>
          <div className="absolute -top-24 -left-20 w-[500px] h-[500px] bg-emerald-400/15 rounded-full blur-[120px] animate-pulse"></div>
          <div
            className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-emerald-300/15 rounded-full blur-[140px] animate-pulse"
            style={{ animationDuration: "6s" }}
          ></div>
          <div
            className="absolute -bottom-28 right-1/4 w-[600px] h-[350px] bg-teal-400/10 rounded-full blur-[130px] animate-pulse"
            style={{ animationDuration: "8s" }}
          ></div>

          <svg
            className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
            viewBox="0 0 1440 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="allServicesWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.6" />
                <stop offset="80%" stopColor="#34d399" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 460 C 280 200, 560 520, 1020 260 C 1220 150, 1420 190, 1520 230"
              stroke="url(#allServicesWave)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Main Hero Container */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN: Breadcrumb, Badge, Heading, Subtitle & Buttons */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              {/* Breadcrumb */}
              <nav className="flex items-center space-x-2 text-xs sm:text-sm text-emerald-100/75 font-medium mb-4">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>/</span>
                <span className="text-white font-semibold">Services</span>
              </nav>

              {/* Tag / Badge Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>COMPLETE BUSINESS SOLUTIONS · QATAR</span>
              </div>

              {/* Display Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
                End-to-end digital &amp; business solutions built for growth in Qatar.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-8 leading-relaxed font-light">
                From websites, mobile apps, and AI automation to branding, digital marketing, and company formation —
                one cohesive team taking your business from concept to scale.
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
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:scale-105 transition-all duration-300"
                >
                  Explore services
                </a>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: Clean Full-Image Card (Sharp corner radius none + shadow) */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-400/25 via-teal-300/20 to-transparent rounded-none blur-2xl pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>

                <div className="relative bg-white/10 p-2 sm:p-2.5 rounded-none border border-white/20 backdrop-blur-md shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
                  <div className="relative overflow-hidden rounded-none aspect-[16/10] bg-emerald-950 shadow-inner">
                    <img
                      src="/b1.avif"
                      alt="Worknest Connect Full-Service Digital & Business Team in Qatar"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = "/Bulinding.png.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/25 via-transparent to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* SECTION 1: ALL SERVICES DIRECTORY (6 Clean Sharp Cards) */}
      {/* ========================================================================= */}
      <section id="services" className="py-20 sm:py-24 lg:py-28 bg-[#f8faf9] relative border-b border-slate-200/70">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          {/* Section Header */}
          <ScrollReveal
            direction="up"
            className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#076950] text-xs font-bold uppercase tracking-wider mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#076950]" />
                OUR SERVICES / WORKNEST CONNECT
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-['Manrope']">
                Everything your business needs under one roof.
              </h2>
            </div>

            <Link
              to="/Project"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#076950] hover:text-[#05523e] group transition-colors shrink-0"
            >
              <span>See completed work</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>

          {/* 6 Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const IconComp = service.icon;
              return (
                <ScrollReveal
                  key={service.id}
                  direction={getGridDirection(index, 3)}
                  delay={(index % 3) * 0.08}
                  className="h-full"
                >
                  <div className="h-full bg-white rounded-none p-8 sm:p-9 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#076950]/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
                    {/* Top Emerald Hover Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-[#076950] transition-colors duration-300" />

                    <div>
                      {/* Icon + Step */}
                      <div className="flex items-center justify-between mb-7">
                        <div className="w-14 h-14 rounded-none bg-emerald-50 text-[#076950] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300">
                          <IconComp className="w-7 h-7" />
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-[#076950] transition-colors">
                          {service.id}
                        </span>
                      </div>

                      {/* Tag */}
                      <span className="text-[11px] font-bold tracking-widest uppercase text-[#076950] mb-2 block">
                        {service.tag}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#076950] transition-colors mb-3 tracking-tight font-['Manrope']">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-normal mb-6">
                        {service.description}
                      </p>

                      {/* Deliverables Checklist */}
                      <div className="space-y-2.5 pt-5 border-t border-slate-100">
                        {service.features.map((feature, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#076950] shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Link */}
                    <div className="mt-8 pt-5 border-t border-slate-100">
                      <Link
                        to={service.path}
                        className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-bold text-[#076950] group-hover:text-[#05523e] transition-colors"
                      >
                        <span>{service.ctaLabel}</span>
                        <span className="w-8 h-8 rounded-full bg-emerald-50 group-hover:bg-[#076950] text-[#076950] group-hover:text-white flex items-center justify-center transition-all duration-300">
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: THE WORKNEST ADVANTAGE (Dark Luxury Emerald Section) */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#04261d] text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-96 h-96 rounded-full bg-[#076950]/30 blur-3xl pointer-events-none" />

        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
          {/* Header */}
          <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              WHY WORKNEST CONNECT
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 font-['Manrope']">
              One partner. Zero silos.
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/80 font-normal">
              Instead of coordinating separate freelancers or agencies, get design, technology, marketing, and
              business advisory working smoothly together in Doha.
            </p>
          </ScrollReveal>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <ScrollReveal
                  key={pillar.step}
                  direction={getGridDirection(idx, 4)}
                  delay={idx * 0.08}
                  className="h-full"
                >
                  <div className="h-full bg-white/5 hover:bg-white/10 rounded-none p-7 border border-white/10 transition-all duration-300 flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-10 h-10 rounded-full bg-[#076950] text-emerald-200 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-400 group-hover:text-slate-900 transition-all duration-300">
                          <PillarIcon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-300/70">
                          {pillar.step}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-100/70 leading-relaxed font-normal">
                        {pillar.description}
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
      {/* SECTION 3: PROPOSAL BRIEF (Connected Multi-Service Scope) */}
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
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4 font-['Manrope']">
                  Need multiple services connected?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 max-w-xl font-normal">
                  Many clients combine a new website, brand identity, digital marketing, or ERP setup into one
                  clear roadmap. Share what you are building and our Doha team will structure the right scope.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#076950] hover:bg-[#05523e] text-white font-medium text-sm sm:text-base shadow-lg shadow-[#076950]/20 hover:shadow-xl transition-all duration-300"
                  >
                    Discuss the scope →
                  </Link>
                  <Link
                    to="/getdemo"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-[#076950] text-[#076950] hover:bg-emerald-50 font-semibold text-sm sm:text-base transition-all duration-300"
                  >
                    Book a live demo
                  </Link>
                </div>
              </ScrollReveal>

              {/* Right Column: Checklist Card */}
              <ScrollReveal
                direction="right"
                delay={0.1}
                className="lg:col-span-5 bg-white rounded-none p-6 sm:p-8 border border-slate-200 shadow-sm"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                  What shapes your proposal
                </h3>
                <p className="text-xs text-slate-500 mb-5">
                  A short discovery conversation helps us recommend the right stack and sequence.
                </p>

                <div className="space-y-3 mb-6">
                  {consultationChecklist.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#076950] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400">
                  Scope, milestones, SLA, and pricing are confirmed clearly in your proposal.
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA & Footer */}
      <TransformBussnation />
      <Footer />
    </div>
  );
};

export default AllServices;
