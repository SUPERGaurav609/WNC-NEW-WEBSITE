// Page/Website_and_App_Development_Service.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Code,
  Smartphone,
  ShieldCheck,
  Layers,
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  Minus,
  Globe,
  Database,
  Cpu,
  Monitor,
} from "lucide-react";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function WebsiteAndAppDevelopment() {
  // State for Topics Navigator (5 topics)
  const [activeTopic, setActiveTopic] = useState(0);

  // State for FAQ Accordion (10 questions)
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Section 1: Scope items (matching Image 2)
  const scopeItems = [
    {
      step: "01",
      icon: Code,
      title: "Custom functionality",
      description:
        "Web applications, business workflows and integrations planned around your needs.",
    },
    {
      step: "02",
      icon: Smartphone,
      title: "E-commerce & CMS",
      description:
        "Flexible content and catalogue management for your team.",
    },
    {
      step: "03",
      icon: ShieldCheck,
      title: "Maintenance & support",
      description:
        "Updates, security checks and technical assistance after launch.",
    },
  ];

  // Section 2: Selected Websites & App Work (matching Image 3)
  const portfolioItems = [
    {
      id: "01",
      title: "Iqra Academy Qatar",
      category: "Kids & Education · Website",
      image: "/portfolio-iqra-academy.jpg",
      link: "/Project",
    },
    {
      id: "02",
      title: "Al Rabban",
      category: "Logistics & Transport · Website",
      image: "/portfolio-al-rabban.jpg",
      link: "/Project",
    },
  ];

  // Section 3: The Way We Work (matching Image 5: dark theme)
  const workflowSteps = [
    {
      step: "01",
      title: "Understand",
      description:
        "We discuss your business, audience, goals and requirements.",
    },
    {
      step: "02",
      title: "Shape",
      description:
        "We agree a direction, project scope, responsibilities and milestones.",
    },
    {
      step: "03",
      title: "Create",
      description:
        "Design and development move forward with reviews along the way.",
    },
    {
      step: "04",
      title: "Launch & support",
      description:
        "We test, prepare for launch and discuss ongoing support.",
    },
  ];

  // Section 4: 5 In-Depth Topics for Web & App Development
  const topicsData = [
    {
      id: "01",
      navTitle: "A closer look",
      title: "A closer look",
      paragraphs: [
        "A robust, reliable digital infrastructure is the foundation of any modern enterprise in Qatar. From high-converting corporate portals to complex cloud platforms, your website is often the primary vehicle for customer enquiries, commercial credibility, and client self-service.",
        "Worknest Connect engineers tailor-made web and mobile applications using modern frameworks (React, Next.js, Node.js, and mobile stacks). We guarantee fast loading speeds, localized Arabic and English bilingual UX, and strict security compliance.",
        "Whether you are modernizing an existing legacy platform or building a brand-new digital product from scratch, our Doha-based development team delivers scalable solutions that align with Qatar National Vision 2030 standards.",
      ],
    },
    {
      id: "02",
      navTitle: "High-performance web architecture",
      title: "High-performance web architecture",
      paragraphs: [
        "Modern users expect instantaneous loading speeds. Every 1-second delay in page load time results in a 7% reduction in conversion rate. Our architecture prioritizes clean code, lightweight asset delivery, and global CDN caching.",
        "We build responsive interfaces that adapt flawlessly across smartphones, tablets, laptops, and ultra-wide desktop monitors, ensuring pristine visual consistency.",
        "Technical SEO best practices—such as semantic HTML5 markup, structured data schema, and Core Web Vitals optimization—are baked directly into our code from day one.",
      ],
    },
    {
      id: "03",
      navTitle: "Mobile app & PWA ecosystems",
      title: "Mobile app & PWA ecosystems",
      paragraphs: [
        "With one of the highest smartphone penetration rates globally, Qatar consumers demand fluid, frictionless mobile app experiences. We build native iOS and Android apps, as well as cross-platform Flutter and Progressive Web Apps (PWAs).",
        "Our mobile solutions feature push notifications, biometric authentication, offline data caching, and native GPS integration tailored to delivery, logistics, healthcare, and retail businesses.",
        "We manage the entire app store deployment cycle across Apple App Store and Google Play Store, handling compliance, certificates, and ongoing maintenance.",
      ],
    },
    {
      id: "04",
      navTitle: "E-commerce & ERP integrations",
      title: "E-commerce & ERP integrations",
      paragraphs: [
        "Running a scalable business requires seamless data synchronization between your website, inventory management, ERP, and payment processing.",
        "We integrate local Qatar payment gateways (NAPS, QPay, CBQ, QNB, Tap Payments) alongside international options like Apple Pay and credit cards to guarantee smooth checkout flows.",
        "Our backend engineers build custom RESTful APIs and Webhooks that bridge your web application with CRM databases, ERP software, automated invoicing tools, and last-mile courier dispatch APIs.",
      ],
    },
    {
      id: "05",
      navTitle: "Key areas & tech stack",
      title: "Key areas & tech stack",
      paragraphs: [
        "Our full-stack development capabilities cover the entire software lifecycle:",
        "• Modern Frontend: React, Next.js, Vue.js, Tailwind CSS, TypeScript.",
        "• Robust Backend: Node.js, Express, Python, PostgreSQL, MongoDB, Redis.",
        "• Mobile Development: React Native, Flutter, Swift, Kotlin, PWAs.",
        "• Cloud Infrastructure: AWS, Google Cloud, Docker, SSL encryption, and automated CI/CD deployment pipelines.",
        "Partner with Worknest Connect for enterprise software engineering that scales effortlessly with your commercial ambition.",
      ],
    },
  ];

  // Section 5: What shapes your quote checklist (matching Image 4)
  const quoteChecklist = [
    "Custom features and user roles",
    "CMS and content migration",
    "External systems and API access",
    "Hosting, maintenance and ownership",
  ];

  // Section 6: 10 FAQs for Website & App Development
  const faqData = [
    {
      q: "Can you build bilingual Arabic and English websites?",
      a: "Yes! Every website we develop in Qatar is fully bilingual with native Right-to-Left (RTL) Arabic layout and typography, alongside seamless Left-to-Right (LTR) English switching.",
    },
    {
      q: "Do you build custom web applications or only template sites?",
      a: "We specialize in custom-engineered web applications, bespoke business dashboards, client portals, and e-commerce platforms built from scratch around your exact workflow requirements.",
    },
    {
      q: "Can you integrate local Qatar payment gateways?",
      a: "Yes, we have deep experience integrating Qatari payment gateways including NAPS, QPay, QNB, CBQ, Dibsy, and Tap Payments, with Apple Pay support.",
    },
    {
      q: "Will our website be mobile-friendly and fast?",
      a: "Every project is developed mobile-first and rigorously tested across iOS, Android, tablets, and desktop browsers to achieve top Google Core Web Vitals speed scores.",
    },
    {
      q: "Do I get full ownership of the source code and files?",
      a: "Yes, 100%. Upon project completion, full intellectual property and source code repositories (Git repository, database schemas, and documentation) are transferred to your company.",
    },
    {
      q: "How long does a typical web or app development project take?",
      a: "Corporate websites typically take 3 to 5 weeks. Complex web applications, e-commerce stores, and native mobile apps take 6 to 12 weeks with staged agile sprints.",
    },
    {
      q: "Can you migrate content from our existing website?",
      a: "Yes, our team handles complete database and content migration—including blogs, product catalogues, customer records, and SEO URL 301 redirects to preserve your rankings.",
    },
    {
      q: "Do you provide hosting and post-launch maintenance?",
      a: "Yes, we offer secure cloud hosting, daily backups, uptime monitoring, security patches, and ongoing feature updates under our dedicated service agreements.",
    },
    {
      q: "Can you build custom mobile apps for iOS and Android?",
      a: "Yes, our mobile development team builds high-performance native and cross-platform apps published directly to the Apple App Store and Google Play Store.",
    },
    {
      q: "Why choose Worknest Connect for web development in Qatar?",
      a: "Worknest Connect combines local Doha presence, enterprise-grade engineering standards, bilingual fluency, and reliable long-term post-launch support under one roof.",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* ========================================================
          HERO SECTION - WORKNEST GREEN THEME (80vh, Standard Typography)
         ======================================================== */}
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
              <linearGradient id="wdWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.6" />
                <stop offset="80%" stopColor="#34d399" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 460 C 280 200, 560 520, 1020 260 C 1220 150, 1420 190, 1520 230"
              stroke="url(#wdWave1)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Main Hero Container */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: Badge, Heading, Subtitle & Buttons */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              {/* Tag / Badge Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>WEB &amp; APP DEVELOPMENT · QATAR</span>
              </div>

              {/* Display Heading (Standardized Project.jsx typography) */}
              <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
                Website development in Qatar <br className="hidden sm:inline" />
                for the way your business works.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-8 leading-relaxed font-light">
                From company websites to custom web applications, we connect design, development and integrations around your business requirements.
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
                  href="#portfolio"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:scale-105 transition-all duration-300"
                >
                  See relevant work
                </a>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: image copy 16.png */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-400/25 via-teal-300/20 to-transparent rounded-none blur-2xl pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>

                <div className="relative bg-white/10 p-2 sm:p-2.5 rounded-none border border-white/20 backdrop-blur-md shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
                  <div className="relative overflow-hidden rounded-none aspect-[3/2] bg-white shadow-inner">
                    <img
                      src="/image copy 16.png"
                      alt="Website & App Development in Qatar"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 block"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </header>

      {/* ========================================================
          SECTION 1: INCLUDED IN THE SCOPE DISCUSSION (MATCHING IMAGE 2)
          Clean White Theme with Dark Forest Accents
         ======================================================== */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-[#f8faf8] text-gray-900 overflow-hidden border-b border-gray-200/60">
        <div className="absolute inset-0 pointer-events-none select-none opacity-[0.025] bg-[radial-gradient(#005c30_1px,transparent_1px)] [background-size:24px_24px]"></div>

        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 text-center">
          
          <ScrollReveal direction="up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#005c30] uppercase mb-4 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#005c30] animate-pulse"></span>
              <span>INCLUDED IN THE SCOPE DISCUSSION</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-[1.2] max-w-2xl mx-auto mb-12 sm:mb-14 font-['Manrope']">
              What&apos;s included <br className="hidden sm:inline" />
              in your <span className="text-[#005c30]">project scope?</span>
            </h2>
          </ScrollReveal>

          {/* 3 Scope Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
            {scopeItems.map((item, index) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal
                  key={index}
                  direction={getGridDirection(index, 3)}
                  delay={index * 0.08}
                  className="h-full"
                >
                <div
                  className="h-full bg-white rounded-none p-7 sm:p-9 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100 hover:border-emerald-500/40 relative overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#076950] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300 shadow-xs">
                        <IconComp className="w-7 h-7 stroke-[2]" />
                      </div>
                      <span className="text-sm font-extrabold text-gray-400 group-hover:text-[#076950] transition-colors select-none">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] group-hover:text-[#076950] transition-colors mb-3 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2 w-8 h-1 rounded-full bg-transparent group-hover:bg-[#076950] transition-all duration-300"></div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 2: SELECTED WEBSITES WORK (MATCHING IMAGE 3)
          2 Big Visual Website Cards with Direct Portfolio Link
         ======================================================== */}
      <section id="portfolio" className="py-20 sm:py-24 lg:py-28 bg-white border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <ScrollReveal direction="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#076950] uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-[#076950]"></span>
                <span>SELECTED WEBSITES / WORKNEST CONNECT</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-[1.18] font-['Manrope']">
                Explore our website <br className="hidden sm:inline" />
                design work.
              </h2>
            </div>

            <Link
              to="/Project"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#111827] hover:text-[#076950] transition-colors group self-start sm:self-end border-b-2 border-transparent hover:border-[#076950] pb-1"
            >
              <span>Explore our portfolio</span>
              <span className="w-7 h-7 rounded-full bg-[#076950] text-white flex items-center justify-center group-hover:scale-110 group-hover:translate-x-1 transition-all duration-300 shadow-sm">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {portfolioItems.map((proj, idx) => (
              <ScrollReveal key={idx} direction={getGridDirection(idx, 2)} delay={idx * 0.08} className="h-full">
              <Link
                to={proj.link}
                className="group cursor-pointer block text-left h-full"
              >
                <div className="relative aspect-[16/10] rounded-none overflow-hidden bg-gray-100 mb-5 shadow-xs group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = "/ATC website main photo.png";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] group-hover:text-[#076950] transition-colors mb-1 font-['Manrope']">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 font-medium">
                      {proj.category}
                    </p>
                  </div>

                  <span className="text-xs sm:text-sm font-extrabold text-gray-400 group-hover:text-[#076950] transition-colors">
                    {proj.id}
                  </span>
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 3: THE WAY WE WORK (MATCHING IMAGE 5: DARK THEME)
          Dark navy/emerald background matching Artisans standard
         ======================================================== */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-[#04261d] text-white overflow-hidden border-b border-emerald-950/40">
        <div className="absolute inset-0 pointer-events-none select-none opacity-10 bg-[radial-gradient(#34d399_1.2px,transparent_1.2px)] [background-size:24px_24px]"></div>
        
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 text-center">
          
          <ScrollReveal direction="up">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#e84c3d] uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-[#e84c3d]"></span>
              <span>THE WAY WE WORK</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-[1.2] mb-12 sm:mb-14 font-['Manrope']">
              Clear steps. <br className="hidden sm:inline" />
              <span className="text-emerald-400">Shared expectations.</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 text-left relative">
            {workflowSteps.map((ws, i) => (
              <ScrollReveal
                key={i}
                direction={getGridDirection(i, 4)}
                delay={i * 0.08}
                className="h-full"
              >
              <div
                className="h-full bg-[#0b3328] hover:bg-[#0e3c2f] rounded-none p-7 sm:p-8 border border-emerald-800/40 transition-all duration-300 hover:-translate-y-1.5 shadow-lg group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#e84c3d] text-white font-extrabold text-xs flex items-center justify-center mb-6 shadow-md">
                    {ws.step}
                  </div>

                  <h3 className="text-xl sm:text-[22px] font-extrabold text-white mb-3 group-hover:text-emerald-300 transition-colors font-['Manrope']">
                    {ws.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-emerald-100/75 leading-relaxed font-light">
                    {ws.description}
                  </p>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 4: EXPLORE THE DETAILS - MORE ABOUT THE SERVICE
          Left: Vertical 5 topics selector with active dark pill
          Right: Big clean white card with in-depth paragraphs and Prev/Next buttons
         ======================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#faf8f5] border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#e84c3d] uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-[#e84c3d]"></span>
              <span>EXPLORE THE DETAILS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-[1.2] mb-3 font-['Manrope']">
              More about the service.
            </h2>

            <p className="text-sm sm:text-base text-gray-500 font-normal">
              A short guide to our web and app development services for businesses in Qatar. Pick a topic to read more.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: Vertical 5 Topics Nav Pill List */}
            <ScrollReveal direction="left" className="lg:col-span-4 space-y-2.5 bg-white/70 p-3 sm:p-4 rounded-none border border-gray-200/80 shadow-xs">
              {topicsData.map((t, idx) => {
                const isActive = activeTopic === idx;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTopic(idx)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#0c1e28] text-white shadow-md"
                        : "text-gray-700 hover:text-gray-950 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`text-xs font-extrabold px-2.5 py-0.5 rounded-md ${
                        isActive
                          ? "bg-[#e84c3d] text-white"
                          : "text-gray-400 bg-gray-100"
                      }`}
                    >
                      {t.id}
                    </span>
                    <span className="text-xs sm:text-sm font-bold tracking-tight">
                      {t.navTitle}
                    </span>
                  </button>
                );
              })}
            </ScrollReveal>

            {/* RIGHT COLUMN: Active Topic Content Display Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-8 bg-white rounded-none p-8 sm:p-12 lg:p-14 border border-gray-200/80 shadow-md">
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs sm:text-sm font-extrabold text-[#e84c3d] tracking-wider">
                  {topicsData[activeTopic].id} / 05
                </span>
                <div className="w-16 h-0.5 bg-[#e84c3d]"></div>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight mb-8 font-['Manrope']">
                {topicsData[activeTopic].title}
              </h3>

              <div className="space-y-5 text-gray-600 text-sm sm:text-base md:text-[17px] leading-relaxed font-normal mb-12">
                {topicsData[activeTopic].paragraphs.map((pText, pIdx) => (
                  <p key={pIdx}>{pText}</p>
                ))}
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                <button
                  onClick={() =>
                    setActiveTopic((prev) =>
                      prev > 0 ? prev - 1 : topicsData.length - 1
                    )
                  }
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-700 hover:text-[#076950] transition-colors cursor-pointer group"
                >
                  <span className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
                    <ArrowLeft className="w-4 h-4 text-gray-600 group-hover:text-[#076950]" />
                  </span>
                  <span>Previous</span>
                </button>

                <button
                  onClick={() =>
                    setActiveTopic((prev) =>
                      prev < topicsData.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-900 hover:text-[#076950] transition-colors cursor-pointer group"
                >
                  <span>Next topic</span>
                  <span className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
                    <ArrowRight className="w-4 h-4 text-gray-800 group-hover:text-[#076950]" />
                  </span>
                </button>
              </div>

            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 5: BEFORE YOU REQUEST A PROPOSAL (MATCHING IMAGE 4)
          Left: What will your project need? + Discuss scope CTA
          Right: Subcard with What shapes your quote checklist
         ======================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <div className="bg-white rounded-none p-8 sm:p-12 lg:p-16 border border-gray-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            <ScrollReveal direction="left" className="lg:col-span-6 text-left">
              <div className="text-xs sm:text-[13px] font-extrabold uppercase tracking-widest text-[#076950] mb-3">
                BEFORE YOU REQUEST A PROPOSAL
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-[40px] font-extrabold text-[#111827] tracking-tight leading-[1.18] mb-5 font-['Manrope']">
                What will your <br />
                project need?
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal max-w-lg mb-8">
                Company websites, CMS platforms and custom web applications. Define the jobs your website needs to do before choosing the technology.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#076950] hover:bg-[#065e47] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <span>Discuss the scope</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-6 bg-[#f8faf8] rounded-none p-8 sm:p-10 border border-gray-200/70">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-2 leading-snug">
                What shapes your quote
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-6">
                A clear brief helps us recommend the right scope.
              </p>

              <div className="space-y-4 mb-8">
                {quoteChecklist.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 pb-3 border-b border-gray-200/60 last:border-0"
                  >
                    <Check className="w-4 h-4 text-[#076950] shrink-0 stroke-[2.5]" />
                    <span className="text-sm sm:text-[15px] font-bold text-gray-800">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-400 font-medium">
                Scope, cost and timeline are confirmed in your proposal.
              </p>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 6: QUESTIONS ABOUT WEB & APP DEVELOPMENT (FAQ)
          Left: Heading + Ask our team CTA
          Right: 10 Numbered Accordion FAQ items
         ======================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#faf8f5] border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* Left Column: Heading & Ask our team CTA */}
            <div className="lg:col-span-4 text-left lg:sticky lg:top-32">
              <ScrollReveal direction="left">
              <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#e84c3d] uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-[#e84c3d]"></span>
                <span>GOOD QUESTIONS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#111827] tracking-tight leading-[1.18] mb-4 font-['Manrope']">
                Questions about <br />
                web development.
              </h2>

              <p className="text-sm sm:text-base text-gray-500 mb-8 font-normal">
                Still have a question? We&apos;re always happy to talk.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#0c1e28] hover:bg-[#076950] text-white font-bold text-sm shadow-md hover:scale-105 transition-all duration-300"
              >
                <span>Ask our team</span>
                <span className="w-6 h-6 rounded-full bg-[#e84c3d] text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              </ScrollReveal>
            </div>

            {/* Right Column: 10 Numbered Accordion FAQ Items */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-8 divide-y divide-gray-200/90 border-y border-gray-200/90">
              {faqData.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const formattedNum = String(idx + 1).padStart(2, "0");
                return (
                  <div key={idx} className="py-5 sm:py-6 transition-colors">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer"
                    >
                      <div className="flex items-center gap-4 sm:gap-6">
                        <span className="text-xs sm:text-sm font-extrabold text-[#e84c3d] shrink-0">
                          {formattedNum}
                        </span>
                        <span className="text-base sm:text-lg md:text-[19px] font-extrabold text-[#111827] group-hover:text-[#076950] transition-colors leading-snug">
                          {faq.q}
                        </span>
                      </div>

                      <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-emerald-50 transition-colors">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#076950]" />
                        ) : (
                          <Plus className="w-4 h-4 text-gray-600 group-hover:text-[#076950]" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="mt-4 pl-8 sm:pl-12 pr-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal animate-fadeIn">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* ── CALL TO ACTION ── */}
      <TransformBussnation />

      {/* ── FOOTER ── */}
      <Footer />
    </div>
  );
}
