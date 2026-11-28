// Page/Graphic_designing.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Palette,
  Layers,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  FileText,
  Plus,
  Minus,
} from "lucide-react";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function GraphicDesign() {
  // State for Topics Navigator (5 topics matching screenshot 2)
  const [activeTopic, setActiveTopic] = useState(0);

  // State for FAQ Accordion (10 questions matching screenshot 3)
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Section 1: Scope items (matching Image 2)
  const scopeItems = [
    {
      step: "01",
      icon: Palette,
      title: "Marketing design",
      description:
        "Campaign graphics, digital communications and visual storytelling tailored to your commercial audience.",
    },
    {
      step: "02",
      icon: FileText,
      title: "Print & collateral",
      description:
        "Brochures, company profiles and branded business materials engineered for high tactile and visual quality.",
    },
    {
      step: "03",
      icon: Layers,
      title: "Consistent execution",
      description:
        "A visual system that keeps every piece connected to your brand across all digital and print touchpoints.",
    },
  ];

  // Section 2: Selected Branding & Design Work (matching Image 3)
  const portfolioItems = [
    {
      id: "01",
      title: "Sherifa Style",
      category: "Fashion & Beauty · Branding",
      image: "/portfolio-sherifa.jpg",
      link: "/Project",
    },
    {
      id: "02",
      title: "Samkna",
      category: "Food & Beverage · Branding",
      image: "/portfolio-samkna.jpg",
      link: "/Project",
    },
  ];

  // Section 3: The Way We Work (matching Screenshot 1: dark theme)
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

  // Section 4: 5 In-Depth Topics (matching Screenshot 2: "More about the service.")
  const topicsData = [
    {
      id: "01",
      navTitle: "A closer look",
      title: "A closer look",
      paragraphs: [
        "At Worknest Connect graphic design agency in Qatar, we deliver the latest graphic design services made for your unique business needs. Our team of talented graphic designers in Qatar is here to turn your ideas into beautiful visuals. Whether you need attractive graphics for your brand, website, or marketing materials, we have you covered.",
        "Why choose us as your graphic design company in Qatar? Because we commit ourselves to bringing your vision to life with creativity and precision. Our graphics design services in Qatar therefore make it certain that your brand stands out from the crowd. As a top graphic design agency in Qatar, we know it is crucial to create strong impactful designs that leave a lasting impression.",
        "When you partner with us, you can expect top-quality graphic designing services that align with your goals and objectives. We take the time to understand your requirements and provide solutions that meet your specific needs. Logo designing in Qatar is effortless with Worknest Connect! A logo is the face of your brand that everyone notices first. Therefore, having a logo that people remember is a must.",
      ],
    },
    {
      id: "02",
      navTitle: "Packaging is all about luring",
      title: "Packaging is all about luring",
      paragraphs: [
        "Product packaging is the tangible handshake between your brand and your customer on retail shelves across Qatar. Exceptional packaging design creates instant shelf appeal, establishes premium value, and entices customers to choose your product over competitors.",
        "From luxury perfumes and confectionery to FMCG consumer goods and boutique retail bags, we craft packaging architecture that protects the product, complies with Qatari labelling regulations, and tells an alluring brand story.",
        "We balance aesthetics with functional unboxing experiences, ensuring every tactile touchpoint—from foil finishes and embossing to recyclable structural design—elevates your brand perception.",
      ],
    },
    {
      id: "03",
      navTitle: "Illustrations are visual aids",
      title: "Illustrations are visual aids",
      paragraphs: [
        "Custom illustrations elevate your brand far above generic stock photography. Unique visual assets communicate complex business workflows, technical processes, and brand philosophies with immediate clarity and charm.",
        "Our illustrators create bespoke 2D and 3D icons, character mascots, isometric diagrams, and editorial editorial graphics tailored to your brand's unique visual signature.",
        "Whether designing an investor presentation, corporate infographic, or interactive website graphic, custom illustrations create an emotional connection that words alone cannot achieve.",
      ],
    },
    {
      id: "04",
      navTitle: "Our marketing team is",
      title: "Our marketing team is",
      paragraphs: [
        "Our graphic designers work hand-in-hand with our digital marketing and brand strategy specialists. We don't just design artwork that looks pretty in a portfolio—we design commercial assets engineered to convert.",
        "Every digital banner, brochure layout, and social media creative is crafted with clear visual hierarchy, intentional contrast, and conversion-focused calls-to-action that guide Qatari customers toward making enquiries.",
        "From trade exhibition booths at DECC to high-impact Meta and Google Display campaigns, our multidisciplinary team ensures your visual collateral delivers measurable commercial results.",
      ],
    },
    {
      id: "05",
      navTitle: "Key areas",
      title: "Key areas",
      paragraphs: [
        "We provide complete visual design coverage across corporate, commercial, and consumer touchpoints in Qatar:",
        "• Corporate Identity: Logos, comprehensive brand guidelines, typography systems, and color palettes.",
        "• Print & Collateral: Company profiles, multi-page annual reports, trifold brochures, and presentation folders.",
        "• Digital Graphics: Social media ad sets, email newsletters, web banners, and digital pitch decks.",
        "• Large Format & Events: Exhibition backdrops, roll-up banners, vehicle fleet branding, and indoor/outdoor signage.",
        "Whatever your design requirements, Worknest Connect provides fast turnarounds, unlimited creative iterations, and complete source file ownership.",
      ],
    },
  ];

  // Section 5: What shapes your quote checklist
  const quoteChecklist = [
    "Types and number of materials",
    "Copy, images and brand assets supplied",
    "Languages and output specifications",
    "Review rounds and editable-file requirements",
  ];

  // Section 6: 10 FAQs (matching Screenshot 3: "Questions about graphic design.")
  const faqData = [
    {
      q: "Can you design a company profile or brochure?",
      a: "Yes, we specialize in high-end corporate company profiles, investor brochures, and product catalogues. We provide full bilingual Arabic-English layout, copy refinement, infographics, and both digital interactive PDF and print-ready formats.",
    },
    {
      q: "Do we need to provide the content and images?",
      a: "If you have existing copy and imagery, we will gladly incorporate and enhance them. If not, our in-house copywriting and creative photography team can craft professional text and select premium visual assets for your project.",
    },
    {
      q: "Can you work with our existing brand guidelines?",
      a: "Absolutely. We strictly respect your existing corporate colors, typography, logo placement rules, and design systems while creating fresh, elevated collateral.",
    },
    {
      q: "What graphic design services do you offer in Qatar?",
      a: "We offer complete visual design solutions: Logo & Brand Identity, Company Profiles, Brochures, Packaging Design, Social Media Creative Sets, Exhibition Booth Graphics, Vehicle Fleet Branding, and Print Collateral.",
    },
    {
      q: "How much does graphic design cost in Qatar?",
      a: "Pricing depends on the scope of work, number of deliverable materials, and whether custom copywriting or 3D mockups are needed. We provide transparent, fixed-scope proposals with no hidden surprises.",
    },
    {
      q: "How long does it take to complete a design project?",
      a: "Standard collateral like business stationery or single flyers takes 3–5 working days. Comprehensive company profiles and full brand identities typically take 1–3 weeks with dedicated review stages.",
    },
    {
      q: "Do you provide multiple design concepts and revisions?",
      a: "Yes! We always present multiple distinct creative directions during the initial concept phase, and include structured revision rounds to ensure you are 100% satisfied with the final result.",
    },
    {
      q: "Will I receive source files and full ownership rights?",
      a: "Yes, upon project completion and final handover, you receive full intellectual property ownership along with all open source files (AI, PSD, INDD, EPS, SVG, and high-res PDF).",
    },
    {
      q: "Can you create designs aligned with my brand guidelines?",
      a: "Yes, our team ensures every piece of collateral harmonizes seamlessly with your brand guide, or we can build a brand new comprehensive Brand Manual if your guidelines need modernizing.",
    },
    {
      q: "Why should I choose Worknest Connect for graphic design in Qatar?",
      a: "Worknest Connect combines deep understanding of Qatari business etiquette, fluent Arabic-English bilingual typography, fast turnarounds, and enterprise-grade design craftsmanship under one roof.",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* ========================================================
          HERO SECTION - MATCHING IMAGE 1 (WORKNEST GREEN THEME)
         ======================================================== */}
      <header className="relative min-h-[550px] sm:min-h-[600px] lg:min-h-[680px] xl:min-h-[710px] flex items-center bg-gradient-to-br from-[#065e47] via-[#044a37] to-[#022e23] text-white overflow-hidden pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-20 sm:pb-22 md:pb-24 lg:pb-28 rounded-none shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] relative z-20">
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
              <linearGradient id="gdWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.6" />
                <stop offset="80%" stopColor="#34d399" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 460 C 280 200, 560 520, 1020 260 C 1220 150, 1420 190, 1520 230"
              stroke="url(#gdWave1)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Main Hero Container */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: Breadcrumb, Badge, Heading, Subtitle & Buttons */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              {/* Tag / Badge Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>GRAPHIC DESIGN · QATAR</span>
              </div>

              {/* Display Heading (one size smaller) */}
              <h1 className="text-2xl sm:text-3xl md:text-[38px] lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.15] mb-4 drop-shadow-sm font-['Manrope']">
                Graphic design in Qatar for <br className="hidden sm:inline" />
                clear, consistent communication.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-7 leading-relaxed font-light">
                Graphic design for brands in Qatar, from everyday communications to campaigns, brochures and marketing materials.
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

            {/* RIGHT COLUMN: Mockup Image Card (Sharp corner radius none + shadow) */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-400/25 via-teal-300/20 to-transparent rounded-none blur-2xl pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>

                <div className="relative bg-white/10 p-2 sm:p-2.5 rounded-none border border-white/20 backdrop-blur-md shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
                  <div className="relative overflow-hidden rounded-none aspect-[16/10] bg-gray-900 shadow-inner">
                    <img
                      src="/graphic-design-stationery.jpg"
                      alt="Graphic Design & Corporate Stationery in Qatar"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = "/Business Stationary illustration.png";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/20 via-transparent to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </header>

      {/* ========================================================
          SECTION 1: INCLUDED IN THE SCOPE DISCUSSION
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
                  className="h-full bg-white rounded-lg p-7 sm:p-9 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-gray-200/80 hover:border-emerald-500/40 relative overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-md bg-emerald-50 text-[#076950] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300 shadow-xs">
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
          SECTION 2: SELECTED BRANDING & DESIGN WORK
          2 Big Visual Project Cards with Direct Portfolio Link
         ======================================================== */}
      <section id="portfolio" className="py-20 sm:py-24 lg:py-28 bg-white border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <ScrollReveal direction="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#076950] uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-[#076950]"></span>
                <span>SELECTED BRANDING / WORKNEST CONNECT</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-[1.18] font-['Manrope']">
                Explore our branding <br className="hidden sm:inline" />
                and design work.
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
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-gray-100 mb-5 shadow-md group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = "/brochure main photo.png";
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
          SECTION 3: THE WAY WE WORK (MATCHING SCREENSHOT 1: DARK THEME)
          Dark navy/emerald background matching the user's uploaded image
         ======================================================== */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-[#04261d] text-white overflow-hidden border-b border-emerald-950/40">
        <div className="absolute inset-0 pointer-events-none select-none opacity-10 bg-[radial-gradient(#34d399_1.2px,transparent_1.2px)] [background-size:24px_24px]"></div>
        
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 text-center">
          
          <ScrollReveal direction="up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#e84c3d] uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-[#e84c3d]"></span>
              <span>THE WAY WE WORK</span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-[1.2] mb-12 sm:mb-14 font-['Manrope']">
              Clear steps. <br className="hidden sm:inline" />
              <span className="text-emerald-400">Shared expectations.</span>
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
                className="h-full bg-[#0b3328] hover:bg-[#0e3c2f] rounded-lg p-7 sm:p-8 border border-emerald-800/40 transition-all duration-300 hover:-translate-y-1.5 shadow-lg group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-md bg-[#005c30] text-white font-extrabold text-xs flex items-center justify-center mb-6 shadow-md">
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
          SECTION 4: EXPLORE THE DETAILS - MORE ABOUT THE SERVICE (MATCHING SCREENSHOT 2)
          Left: Vertical 5 topics selector with active dark pill
          Right: Big clean white card with in-depth paragraphs and Prev/Next buttons
         ======================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#faf8f5] border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          {/* Section Header */}
          <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#e84c3d] uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-[#e84c3d]"></span>
              <span>EXPLORE THE DETAILS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-[1.2] mb-3 font-['Manrope']">
              More about the service.
            </h2>

            <p className="text-sm sm:text-base text-gray-500 font-normal">
              A short guide to our graphic design services for businesses in Qatar. Pick a topic to read more.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: Vertical 5 Topics Nav Pill List */}
            <ScrollReveal direction="left" className="lg:col-span-4 space-y-2.5 bg-white p-3 sm:p-4 rounded-lg border border-gray-200/80 shadow-md">
              {topicsData.map((t, idx) => {
                const isActive = activeTopic === idx;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTopic(idx)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-md text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#0c1e28] text-white shadow-md"
                        : "text-gray-700 hover:text-gray-950 hover:bg-gray-50"
                    }`}
                  >
                    <span
                      className={`text-xs font-extrabold px-2.5 py-0.5 rounded-md ${
                        isActive
                          ? "bg-[#076950] text-white"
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
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-8 bg-white rounded-lg p-8 sm:p-12 lg:p-14 border border-gray-200/80 shadow-xl">
              
              {/* Header Step Indicator & Accent Line */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs sm:text-sm font-extrabold text-[#e84c3d] tracking-wider">
                  {topicsData[activeTopic].id} / 05
                </span>
                <div className="w-16 h-0.5 bg-[#e84c3d]"></div>
              </div>

              {/* Topic Headline */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight mb-8 font-['Manrope']">
                {topicsData[activeTopic].title}
              </h3>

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
          SECTION 5: BEFORE YOU REQUEST A PROPOSAL
          Left: What will your project need? + Discuss scope CTA
          Right: Subcard with What shapes your quote checklist
         ======================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200/80">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          <div className="bg-white rounded-lg p-8 sm:p-12 lg:p-16 border border-gray-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            <ScrollReveal direction="left" className="lg:col-span-6 text-left">
              <div className="text-xs sm:text-[13px] font-extrabold uppercase tracking-widest text-[#076950] mb-3">
                BEFORE YOU REQUEST A PROPOSAL
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-[40px] font-extrabold text-[#111827] tracking-tight leading-[1.18] mb-5 font-['Manrope']">
                What will your <br />
                project need?
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal max-w-lg mb-8">
                Company profiles, brochures, campaign graphics and everyday brand materials. Make it easy for customers to recognise your business and understand your message.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#076950] hover:bg-[#065e47] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <span>Discuss the scope</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-6 bg-[#f8faf8] rounded-md p-8 sm:p-10 border border-gray-200/70 shadow-sm">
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
          SECTION 6: QUESTIONS ABOUT GRAPHIC DESIGN (MATCHING SCREENSHOT 3)
          Left: Heading + Ask our team button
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
                graphic design.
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

            {/* Right Column: 10 Numbered Accordion FAQ Items in Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-8 bg-white rounded-lg border border-gray-200/90 shadow-xl p-6 sm:p-8 divide-y divide-gray-100">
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
