// Page/Digital_marketing.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Layout,
  Smartphone,
  BarChart3,
  Search,
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  Minus,
  Sparkles,
  Globe,
  Share2,
  TrendingUp,
} from "lucide-react";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function DigitalMarketing() {
  // State for Section 3: Interactive Topics Navigator (11 Topics)
  const [activeTopic, setActiveTopic] = useState(0);

  // State for Section 5: FAQ Accordion (10 Items)
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Section 1: Scope Items
  const scopeItems = [
    {
      step: "01",
      icon: Layout,
      title: "Search & advertising",
      description:
        "SEO and Google Ads strategies built around relevant customer intent and high-converting commercial searches in Qatar.",
    },
    {
      step: "02",
      icon: Smartphone,
      title: "Content & social",
      description:
        "Bilingual Arabic and English content planning, social campaigns and creative multimedia execution across Meta, TikTok & Snapchat.",
    },
    {
      step: "03",
      icon: BarChart3,
      title: "Measurement",
      description:
        "Performance reporting, lead attribution and conversion tracking against agreed commercial KPIs and revenue milestones.",
    },
  ];

  // Section 2: The Way We Work (4 Clear Steps)
  const workflowSteps = [
    {
      step: "01",
      title: "Understand",
      description:
        "We discuss your business, target audience, commercial goals and market competition in Qatar.",
    },
    {
      step: "02",
      title: "Shape",
      description:
        "We agree a direction, campaign scope, channel mix, responsibilities and project milestones.",
    },
    {
      step: "03",
      title: "Create",
      description:
        "Design, bilingual copywriting, creative reels and landing-page development move forward with reviews along the way.",
    },
    {
      step: "04",
      title: "Launch & support",
      description:
        "We test tracking pixels, launch campaigns, actively optimize ad spend and discuss ongoing performance support.",
    },
  ];

  // Section 3: 11 In-Depth Topics
  const topicsData = [
    {
      id: "01",
      navTitle: "A closer look",
      title: "A closer look",
      paragraphs: [
        "A strong digital presence is essential for modern businesses in Qatar. Especially in an interconnected economy where consumers and corporate decision-makers discover products and vendors online first. Reaching the right audience at the right time is how your business establishes authority and grows sustainably.",
        "Traditional marketing in Qatar (billboards, print ads, generic flyers) can be expensive and lacks transparent attribution. Digital marketing with Worknest Connect makes it straightforward to reach targeted decision-makers, track enquiry sources, and optimize every Qatari Riyal of your budget with high precision.",
        "Digital marketing is a step into the future of commerce! With modern AI-assisted targeting and real-time analytics, businesses can adapt to seasonal trends faster. If you want to elevate your business in Qatar, Worknest Connect provides end-to-end, high-impact digital solutions that deliver measurable ROI.",
      ],
    },
    {
      id: "02",
      navTitle: "Search Engine Optimization",
      title: "Search Engine Optimization (SEO)",
      paragraphs: [
        "When potential clients in Qatar search for your products or corporate services, appearing on Google's first page is the difference between winning contracts and losing them to competitors. We build search campaigns around high-intent commercial keywords that drive consistent organic enquiries.",
        "Our SEO process covers deep technical audits, site architecture and speed enhancements, localized Arabic and English keyword optimization, and Google Business Profile authority across Doha, Lusail, Al Wakrah, and Al Rayyan.",
        "SEO is not a one-time setup; it is a compounding digital asset. Over 3 to 6 months, our structured optimization builds lasting domain authority that keeps qualified prospects visiting your website every single day.",
      ],
    },
    {
      id: "03",
      navTitle: "Google Ads (Pay-Per-Click)",
      title: "Google Ads (Pay-Per-Click)",
      paragraphs: [
        "Capture active buyers the exact second they search for what your business offers. Our certified Google Ads specialists construct high-intent Search, Display, Shopping, and YouTube campaigns engineered for maximum conversion velocity.",
        "We continuously optimize negative keyword lists, design high-converting landing pages, and test compelling bilingual ad copy to ensure your budget isn't wasted on irrelevant clicks.",
        "Whether you are promoting B2B engineering solutions or retail offers, we ensure your cost-per-acquisition remains profitable and scalable.",
      ],
    },
    {
      id: "04",
      navTitle: "Social Media Optimization (SMO)",
      title: "Social Media Optimization (SMO)",
      paragraphs: [
        "Optimizing your social presence ensures that casual visitors turn into engaged followers and paying customers. We audit and transform your brand bios, highlight reels, link-in-bio architecture, and profile visual assets across Instagram, LinkedIn, and TikTok.",
        "By aligning your brand identity with clear calls-to-action, your profiles become high-performing digital storefronts that convey credibility from the first second.",
        "Consistent brand guidelines and clean social layout establish trust with discerning clients across Qatar and the GCC region.",
      ],
    },
    {
      id: "05",
      navTitle: "Social Media Marketing (SMM)",
      title: "Social Media Marketing (SMM)",
      paragraphs: [
        "In Qatar, social media is the primary discovery engine for dining, luxury real estate, corporate training, healthcare, and retail services. We craft scroll-stopping visual narratives and community campaigns that resonate culturally with local audiences.",
        "From engaging Instagram Reels to interactive Snapchat Spotlight ads and TikTok storytelling, we connect your brand with high-value audiences.",
        "Our paid social funnels are targeted geographically by municipality (West Bay, The Pearl, Lusail) to reach verified decision-makers and genuine customers.",
      ],
    },
    {
      id: "06",
      navTitle: "Content Marketing",
      title: "Content Marketing",
      paragraphs: [
        "Authentic, valuable storytelling positions your business as an undisputed industry leader in Doha. We craft comprehensive editorial calendars, authoritative articles, whitepapers, and customer case studies that answer your audience's core questions.",
        "Great content educates prospective clients, removes buying objections, and naturally guides them through each stage of your sales funnel.",
        "Combined with SEO, our content strategies build lasting brand equity while driving sustained organic traffic to your digital platforms.",
      ],
    },
    {
      id: "07",
      navTitle: "Search Engine Marketing (SEM)",
      title: "Search Engine Marketing (SEM)",
      paragraphs: [
        "Search Engine Marketing combines the compounding authority of organic SEO with the immediate power of paid search advertising. While SEO secures long-term positioning, SEM captures immediate demand during competitive seasons or new service launches.",
        "We synchronize your organic search footprint with strategic PPC bids so your company commands total search engine real estate on crucial commercial queries.",
        "This balanced approach drives maximum visibility while steadily lowering your blended cost-per-lead.",
      ],
    },
    {
      id: "08",
      navTitle: "Affiliate Marketing",
      title: "Affiliate & Performance Marketing",
      paragraphs: [
        "Scale your reach through performance-driven partnerships where marketing spend is directly tied to verified leads, app downloads, or completed transactions.",
        "We build transparent tracking protocols, vet reputable regional partners, and manage commission payout structures that protect your profit margins.",
        "Ideal for e-commerce stores, hospitality brands, and software platforms looking for cost-effective, low-risk customer acquisition channels.",
      ],
    },
    {
      id: "09",
      navTitle: "SMS & Email Marketing",
      title: "SMS & WhatsApp / Email Marketing",
      paragraphs: [
        "Direct messaging channels provide the highest open and engagement rates in the region. We set up compliant, personalized SMS broadcasts, official WhatsApp Business API funnels, and automated email nurturing sequences.",
        "From exclusive VIP announcements and event invitations to automated invoice alerts and abandoned cart reminders, direct messaging drives immediate action.",
        "Our campaigns respect customer privacy while delivering measurable, prompt conversions directly to your sales desk.",
      ],
    },
    {
      id: "10",
      navTitle: "Key areas",
      title: "Key Focus Areas in Qatar",
      paragraphs: [
        "Marketing in Qatar requires genuine cultural alignment, bilingual Arabic-English fluency, and deep awareness of the local business calendar (National Day, Ramadan, trade exhibitions).",
        "We tailor creative tone of voice and visual aesthetics to respect local traditions while presenting your business as a forward-thinking, future-ready enterprise aligned with Qatar National Vision 2030.",
        "Our local team in Doha coordinates campaigns that speak authentically to both Qatari citizens and the international expatriate executive community.",
      ],
    },
    {
      id: "11",
      navTitle: "Our marketing process",
      title: "Our Marketing Process",
      paragraphs: [
        "Our agile framework guarantees full accountability: In-Depth Discovery & Competitor Analysis → Strategy & Scope Alignment → Creative Asset Production → Multi-Channel Campaign Launch → Real-Time Conversion Optimization → Transparent Monthly Reporting.",
        "You always retain full ownership of your advertising accounts and data. We provide weekly performance syncs and actionable monthly reviews so you are always informed.",
        "Partner with Worknest Connect to transform your digital channels into dependable revenue engines.",
      ],
    },
  ];

  // Section 5: 10 FAQs
  const faqData = [
    {
      q: "Should we use SEO, Google Ads or social media?",
      a: "The ideal strategy depends on your business goals. Google Ads delivers immediate qualified leads for active searches, while SEO builds lasting organic authority over 3–6 months. Social media marketing elevates brand prestige, creates desire, and reaches passive audiences. We typically recommend an integrated multi-channel approach.",
    },
    {
      q: "Can you help improve the quality of leads?",
      a: "Yes. We filter out low-intent clicks by refining negative keyword lists, creating high-intent bilingual copy, and implementing smart qualification fields on landing-page forms so your sales team only speaks with genuine buyers.",
    },
    {
      q: "Is advertising spend included in a management fee?",
      a: "No, advertising spend is paid directly to advertising platforms (Google, Meta, Snapchat, TikTok) through your company's own ad account. Our management fee covers strategy, creative asset design, copywriting, campaign setup, continuous A/B testing, and weekly optimization.",
    },
    {
      q: "What digital marketing services do you provide in Qatar?",
      a: "Worknest Connect provides end-to-end digital solutions: Search Engine Optimization (SEO), Google Search & Display PPC, Social Media Advertising (Instagram, TikTok, Snapchat, LinkedIn), Bilingual Content Creation, Video Reels Production, and Analytics Tracking.",
    },
    {
      q: "How long does it take to see results from digital marketing?",
      a: "Paid advertising campaigns (Google Ads & Meta) begin generating enquiries within 48 to 72 hours of launch. Organic SEO, content marketing, and brand authority building typically show significant ranking gains within 60 to 90 days.",
    },
    {
      q: "How much does digital marketing cost in Qatar?",
      a: "Costs vary depending on your industry competition, number of active platforms, and scale of creative deliverables. We provide clear, transparent proposals tailored to your specific commercial milestones.",
    },
    {
      q: "Do you run Google Ads and social media ads?",
      a: "Yes! Our certified digital team manages campaigns across Google Search, Display, YouTube, Meta (Instagram & Facebook), Snapchat, TikTok, and LinkedIn.",
    },
    {
      q: "How do you measure digital marketing performance?",
      a: "We track concrete business metrics: Cost Per Acquisition (CPA), Return On Ad Spend (ROAS), conversion rates, click-through rates (CTR), and verified inbound phone calls and WhatsApp enquiries via Google Analytics 4.",
    },
    {
      q: "Will digital marketing help generate qualified leads?",
      a: "Absolutely. In Qatar's highly connected market, over 85% of commercial and consumer purchasing journeys begin online. A targeted digital presence ensures your business captures high-intent enquiries first.",
    },
    {
      q: "Why choose Worknest Connect for digital marketing in Qatar?",
      a: "Worknest Connect combines deep local market insight in Doha, bilingual fluency, enterprise-grade technology, transparent reporting, and dedicated personal account management under one trusted roof.",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* ========================================================
          HERO SECTION - ARTISANS DIGITAL MARKETING THEME (WORKNEST GREEN)
         ======================================================== */}
      <header className="relative min-h-[550px] sm:min-h-[600px] lg:min-h-[680px] xl:min-h-[710px] flex items-center bg-gradient-to-br from-[#065e47] via-[#044a37] to-[#022e23] text-white overflow-hidden pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-20 sm:pb-22 md:pb-24 lg:pb-28 rounded-none shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] relative z-20">
        {/* Modern Tech Background with Floating Curves */}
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
              <linearGradient id="dmWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.6" />
                <stop offset="80%" stopColor="#34d399" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 460 C 280 200, 560 520, 1020 260 C 1220 150, 1420 190, 1520 230"
              stroke="url(#dmWave1)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Main Hero Container */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: Badge, Heading, Subtitle & Buttons */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              {/* Tag / Badge Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>DIGITAL MARKETING · QATAR</span>
              </div>

              {/* Display Heading */}
              <h1 className="text-2xl sm:text-3xl md:text-[38px] lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.15] mb-4 drop-shadow-sm font-['Manrope']">
                Digital marketing in Qatar <br className="hidden sm:inline" />
                with a clear plan for enquiries.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-7 leading-relaxed font-light">
                SEO, paid advertising, content and digital marketing for businesses in Qatar. Begin with your audience and objectives, then build a plan around them.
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
                  href="#scope"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:scale-105 transition-all duration-300"
                >
                  Explore scope
                </a>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: Mockup Image Card (Sharp corner radius none + shadow) */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-400/25 via-teal-300/20 to-transparent rounded-none blur-2xl pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>

                <div className="relative bg-white/10 p-2 sm:p-2.5 rounded-none border border-white/20 backdrop-blur-md shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
                  <div className="relative overflow-hidden rounded-none aspect-[16/10] bg-gray-900 shadow-inner">
                    <img
                      src="/digital-marketing-pro-hero.jpg"
                      alt="Digital Marketing Services in Qatar"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 via-transparent to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </header>

      {/* ========================================================
          SECTION 1: INCLUDED IN THE SCOPE DISCUSSION
          Crisp White Background with 3 Clean Elevated Cards (Green & White Theme)
         ======================================================== */}
      <section id="scope" className="relative py-20 sm:py-24 lg:py-28 bg-white text-gray-900 overflow-hidden border-b border-gray-100">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#005c30_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.025]"></div>
          <div className="absolute -top-20 right-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px]"></div>
          <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-teal-500/5 blur-[100px]"></div>
        </div>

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
                  className="h-full bg-white rounded-none p-7 sm:p-9 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100 hover:border-emerald-500/40 relative overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#005c30] text-white flex items-center justify-center group-hover:scale-105 group-hover:bg-[#064e3b] transition-all duration-300 shadow-md">
                        <IconComp className="w-7 h-7 stroke-[2]" />
                      </div>
                      <span className="text-sm font-extrabold text-[#005c30] select-none">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] group-hover:text-[#005c30] transition-colors mb-3 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2 w-8 h-1 rounded-full bg-transparent group-hover:bg-[#005c30] transition-all duration-300"></div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: THE WAY WE WORK (4 CLEAR STEPS)
          Clean Light Mint/Gray Theme with Brand Green Accents
         ======================================================== */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-[#f8faf8] text-gray-900 overflow-hidden border-b border-gray-200/60">
        <div className="absolute inset-0 pointer-events-none select-none opacity-[0.025] bg-[radial-gradient(#005c30_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 text-center">
          
          <ScrollReveal direction="up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#005c30] uppercase mb-4 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#005c30]"></span>
              <span>THE WAY WE WORK</span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-[1.2] mb-12 sm:mb-14 font-['Manrope']">
              Clear steps. <br className="hidden sm:inline" />
              <span className="text-[#005c30]">Shared expectations.</span>
            </h2>
          </ScrollReveal>

          {/* 4 Connected Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 text-left relative">
            {workflowSteps.map((ws, i) => (
              <ScrollReveal
                key={i}
                direction={getGridDirection(i, 4)}
                delay={i * 0.08}
                className="h-full"
              >
              <div
                className="h-full bg-white hover:bg-white rounded-none p-7 sm:p-8 border border-gray-100 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl group flex flex-col justify-between"
              >
                <div>
                  {/* Step Pill */}
                  <div className="w-10 h-10 rounded-2xl bg-[#005c30] text-white font-extrabold text-xs flex items-center justify-center mb-6 shadow-md">
                    {ws.step}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-[22px] font-extrabold text-[#111827] mb-3 group-hover:text-[#005c30] transition-colors">
                    {ws.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed font-normal">
                    {ws.description}
                  </p>
                </div>

                <div className="mt-6 pt-2 w-8 h-1 rounded-full bg-transparent group-hover:bg-[#005c30] transition-all duration-300"></div>
              </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 3: INTERACTIVE IN-DEPTH TOPICS (11 TOPICS) - FROM IMAGES 3 & 4
          Left: Vertical topic selector (01 to 11) with active dark pill
          Right: Content display card with Previous / Next navigation
         ======================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#faf8f5] border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: Vertical Topic Nav Pill List */}
            <ScrollReveal direction="left" className="lg:col-span-4 space-y-2.5 bg-white p-3 sm:p-4 rounded-none border border-gray-200/80 shadow-xl">
              {topicsData.map((t, idx) => {
                const isActive = activeTopic === idx;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTopic(idx)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#0c1e28] text-white shadow-md"
                        : "text-gray-700 hover:text-gray-950 hover:bg-gray-50"
                    }`}
                  >
                    <span
                      className={`text-xs font-extrabold px-2.5 py-0.5 rounded-lg ${
                        isActive
                          ? "bg-[#005c30] text-white"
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
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-8 bg-white rounded-none p-8 sm:p-12 lg:p-14 border border-gray-200/80 shadow-xl">
              
              {/* Header Step Indicator & Accent Line */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs sm:text-sm font-extrabold text-[#005c30] tracking-wider">
                  {topicsData[activeTopic].id} / 11
                </span>
                <div className="w-16 h-0.5 bg-[#005c30]"></div>
              </div>

              {/* Topic Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight mb-8 font-['Manrope']">
                {topicsData[activeTopic].title}
              </h2>

              {/* Dynamic In-Depth Paragraphs */}
              <div className="space-y-5 text-gray-600 text-sm sm:text-base md:text-[17px] leading-relaxed font-normal mb-12">
                {topicsData[activeTopic].paragraphs.map((pText, pIdx) => (
                  <p key={pIdx}>{pText}</p>
                ))}
              </div>

              {/* Bottom Topic Navigation Buttons (Previous / Next) */}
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
          SECTION 5: QUESTIONS ABOUT DIGITAL MARKETING (FAQ)
          Left: Heading + Ask our team button
          Right: 10 Numbered Accordion items with smooth expand/collapse
         ======================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#faf8f5] border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* Left Column: Heading & Ask our team CTA */}
            <div className="lg:col-span-4 text-left lg:sticky lg:top-32">
              <ScrollReveal direction="left">
              <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#005c30] uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-[#005c30]"></span>
                <span>GOOD QUESTIONS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#111827] tracking-tight leading-[1.18] mb-4 font-['Manrope']">
                Questions about <br />
                digital marketing.
              </h2>

              <p className="text-sm sm:text-base text-gray-500 mb-8 font-normal">
                Still have a question? We&apos;re always happy to talk.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#0c1e28] hover:bg-[#005c30] text-white font-bold text-sm shadow-md hover:scale-105 transition-all duration-300"
              >
                <span>Ask our team</span>
                <span className="w-6 h-6 rounded-full bg-[#005c30] text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              </ScrollReveal>
            </div>

            {/* Right Column: 10 Numbered Accordion FAQ Items in Elevated Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-8 bg-white rounded-none border border-gray-200/80 shadow-xl p-6 sm:p-8 md:p-10 divide-y divide-gray-100">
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
                        <span className="text-xs sm:text-sm font-extrabold text-[#005c30] shrink-0">
                          {formattedNum}
                        </span>
                        <span className="text-base sm:text-lg md:text-[19px] font-extrabold text-[#111827] group-hover:text-[#005c30] transition-colors leading-snug">
                          {faq.q}
                        </span>
                      </div>

                      <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-emerald-50 transition-colors">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#005c30]" />
                        ) : (
                          <Plus className="w-4 h-4 text-gray-600 group-hover:text-[#005c30]" />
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
