import { Link } from "react-router-dom";
import {
  Code,
  Smartphone,
  Bot,
  Database,
  Briefcase,
  TrendingUp,
  Search,
  Palette,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function Services() {
  const leftServices = [
    {
      title: "Web Development",
      desc: "High-performance, responsive websites built with modern frameworks to put your brand ahead in Qatar.",
      icon: <Code className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Website_and_App_Development",
    },
    {
      title: "Mobile Application",
      desc: "Native and cross-platform iOS & Android mobile apps engineered end-to-end for seamless user experience.",
      icon: <Smartphone className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Website_and_App_Development",
    },
    {
      title: "IT & AI Solutions",
      desc: "Smart AI automation, intelligent chatbots, and custom SaaS software built to scale your business.",
      icon: <Bot className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/IT_&_AI_Solutions",
    },
    {
      title: "ERP & POS Systems",
      desc: "Comprehensive Enterprise Resource Planning (ERP), billing, and custom retail POS software systems.",
      icon: <Database className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/IT_&_AI_Solutions",
    },
    {
      title: "Business Consulting",
      desc: "Strategic market entry, company setup advisory, and organizational structuring in Qatar.",
      icon: <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Business_Consultings",
    },
  ];

  const rightServices = [
    {
      title: "Digital Marketing",
      desc: "ROI-driven Meta and Google Ads campaigns tailored to reach the right audience across Qatar and GCC.",
      icon: <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Digital_Marketing",
    },
    {
      title: "SEO Optimization",
      desc: "Technical SEO, search ranking growth, and local keyword dominance to drive high-intent organic traffic.",
      icon: <Search className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Digital_Marketing",
    },
    {
      title: "Graphic Design",
      desc: "Creative visual media, brochures, marketing collateral, and digital graphics crafted by expert designers.",
      icon: <Palette className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Graphic_designing_services",
    },
    {
      title: "Branding & Identity",
      desc: "Distinctive logo kits, brand guideline books, and stationery that define your corporate credibility.",
      icon: <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Graphic_designing_services",
    },
    {
      title: "PRO & Legal Support",
      desc: "Smooth government liaison, legal documentation, licensing, and corporate compliance in Qatar.",
      icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />,
      link: "/services/Business_Consultings",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-[#043328] via-[#02251d] to-[#011a14] text-white relative overflow-hidden">
      {/* Background soft glow circles */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-700/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Container - Width matching Navbar */}
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        
        {/* HEADER SECTION (ARTISANS REFERENCE STYLE) */}
        <ScrollReveal direction="up" className="text-center mb-12 sm:mb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 text-emerald-400 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>WHAT WE DO</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Services
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-emerald-100/70 max-w-xl mx-auto leading-relaxed">
            Choose the expertise you need. We&apos;ll help you shape the scope.
          </p>
        </ScrollReveal>

        {/* 2-COLUMN SERVICES GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 xl:gap-x-14">
          
          {/* COLUMN 1 */}
          <div className="flex flex-col">
            {leftServices.map((service, index) => (
              <ScrollReveal key={index} direction="left" delay={index * 0.06}>
              <Link
                to={service.link}
                className="group relative flex items-center justify-between py-5 sm:py-6 px-3 sm:px-5 border-b border-white/10 transition-all duration-300 hover:bg-white/[0.04] hover:border-t-2 hover:border-t-emerald-400 -mt-[1px] rounded-lg sm:rounded-none"
              >
                <div className="flex items-center gap-3.5 sm:gap-5 min-w-0 pr-3">
                  {/* Icon Box */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/15 bg-white/5 text-emerald-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-500 transition-all duration-300 shadow-sm">
                    {service.icon}
                  </div>
                  {/* Text */}
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-white/60 group-hover:text-white/85 transition-colors duration-200 mt-1 line-clamp-2 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>

                {/* Arrow Button */}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-white/70 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-200" />
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* COLUMN 2 */}
          <div className="flex flex-col">
            {rightServices.map((service, index) => (
              <ScrollReveal key={index} direction="right" delay={index * 0.06}>
              <Link
                to={service.link}
                className="group relative flex items-center justify-between py-5 sm:py-6 px-3 sm:px-5 border-b border-white/10 transition-all duration-300 hover:bg-white/[0.04] hover:border-t-2 hover:border-t-emerald-400 -mt-[1px] rounded-lg sm:rounded-none"
              >
                <div className="flex items-center gap-3.5 sm:gap-5 min-w-0 pr-3">
                  {/* Icon Box */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/15 bg-white/5 text-emerald-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-500 transition-all duration-300 shadow-sm">
                    {service.icon}
                  </div>
                  {/* Text */}
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-white/60 group-hover:text-white/85 transition-colors duration-200 mt-1 line-clamp-2 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>

                {/* Arrow Button */}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-white/70 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-200" />
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
