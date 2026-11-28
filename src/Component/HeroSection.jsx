import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function HeroSection() {
  const [currentProject, setCurrentProject] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const projects = [
    {
      id: 1,
      title: "ATC Website",
      category: "Web Design & Development",
      image: "/Project/ATC website main photo.png",
      client: "Al Suwaidi Technical Co. (ATC)",
    },
    {
      id: 2,
      title: "Golden Choice Platform",
      category: "E-Commerce & Digital Store",
      image: "/Project/golden choice main photo.png",
      client: "Golden Choice Qatar",
    },
    {
      id: 3,
      title: "MyoPain Healthcare",
      category: "Medical & Web Application",
      image: "/MyoPain main photo.png",
      client: "MyoPain Center Doha",
    },
    {
      id: 4,
      title: "ATC Corporate Profile",
      category: "Branding & Corporate Profile",
      image: "/Company profile main photo.png",
      client: "ATC Engineering Qatar",
    },
    {
      id: 5,
      title: "Corporate Brochure & Identity",
      category: "Graphic Design & Print Media",
      image: "/brochure main photo.png",
      client: "Worknext Creative Portfolio",
    },
  ];

  // Auto-slide every 3.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, projects.length]);

  const nextSlide = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentProject((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full min-h-[80vh] flex items-center bg-gradient-to-b from-[#033025] via-[#043d30] to-[#02281e] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-10 xl:px-16">
      {/* 1. PRECISION DIGITAL GRID WITH RADIAL VIGNETTE (NO CIRCLES) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_50%,transparent_100%)] pointer-events-none select-none" />

      {/* 2. DYNAMIC DIGITAL FLOWING FIBER WAVES */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-25">
        <svg
          viewBox="0 0 1440 650"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover scale-105"
        >
          <path
            d="M-100 480 C 250 220, 550 560, 950 330 C 1150 210, 1380 390, 1600 270"
            stroke="url(#heroWaveGrad1)"
            strokeWidth="2.5"
            strokeDasharray="6 8"
          />
          <path
            d="M-100 400 C 280 160, 680 490, 980 260 C 1180 110, 1400 330, 1600 190"
            stroke="url(#heroWaveGrad2)"
            strokeWidth="2"
          />
          <path
            d="M-100 530 C 350 320, 720 620, 1120 390 C 1320 290, 1460 430, 1600 350"
            stroke="url(#heroWaveGrad1)"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <defs>
            <linearGradient id="heroWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
              <stop offset="45%" stopColor="#34d399" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="heroWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#047857" stopOpacity="0" />
              <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. MULTI-LAYERED AURORA GLOWS */}
      <div className="absolute top-1/6 left-6 w-[520px] h-[520px] bg-emerald-400/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-6 right-10 w-[580px] h-[580px] bg-teal-400/12 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-emerald-600/10 rounded-full blur-[110px] pointer-events-none" />

      {/* 4. TECH CROSSHAIR ACCENTS */}
      <span className="absolute top-36 left-12 text-emerald-400/30 font-mono text-sm hidden md:inline select-none pointer-events-none">+</span>
      <span className="absolute top-44 right-20 text-emerald-400/30 font-mono text-sm hidden lg:inline select-none pointer-events-none">+</span>
      <span className="absolute bottom-24 left-1/4 text-emerald-400/20 font-mono text-xs select-none pointer-events-none">+</span>

      {/* MAIN CONTAINER (Aligned with Navbar edges) */}
      <div className="relative w-full max-w-[1550px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center z-10 px-4 sm:px-6 lg:px-8">
        {/* LEFT COLUMN: HERO HEADLINE, SUBHEAD & CTAs */}
        <ScrollReveal direction="left" className="lg:col-span-7">
          <div className="flex flex-col items-start text-left">
          {/* Main H1 Headline (Matching Project.jsx Typography & Font Size) */}
          <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold leading-[1.15] tracking-tight mb-5 drop-shadow-sm text-white font-['Manrope'] max-w-2xl">
            Smart Digital Solutions,{" "}
            <span className="block mt-1 sm:mt-2 text-emerald-100">
              Built for Your Growth.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-emerald-100/85 leading-relaxed max-w-xl mb-6 sm:mb-8 font-normal">
            We design websites, mobile apps, branding and digital marketing for
            businesses in Qatar — one team, from the first idea to ongoing support.
          </p>

          {/* Action Pill Buttons (Responsive Stack on Mobile) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto">
            <Link
              to="/contact"
              className="rounded-full bg-white text-[#064e3b] hover:bg-emerald-50 px-6 sm:px-8 py-3 sm:py-3.5 font-bold text-xs sm:text-sm md:text-base tracking-wide shadow-xl text-center transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Request a Quotation
            </Link>

            <Link
              to="/Project"
              className="rounded-full border border-white/40 text-white hover:bg-white/10 hover:border-white px-6 sm:px-8 py-3 sm:py-3.5 font-bold text-xs sm:text-sm md:text-base tracking-wide text-center transition-all duration-300 active:scale-95"
            >
              View Our Work
            </Link>
          </div>

          {/* Trust Points Checklist (Bottom) */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-6 text-[11px] sm:text-xs md:text-sm text-emerald-100/90 font-medium pt-3 border-t border-white/10 w-full">
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-bold text-sm sm:text-base">✓</span> Qatar-based team
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-bold text-sm sm:text-base">✓</span> Design to launch, in-house
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-bold text-sm sm:text-base">✓</span> Ongoing support after launch
            </span>
          </div>
          </div>
        </ScrollReveal>

        {/* RIGHT COLUMN: INTERACTIVE PROJECT SHOWCASE CARD (Artisans Reference & Mobile Optimized) */}
        <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full mt-4 lg:mt-0">
          <div
            className="w-full flex justify-center lg:justify-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
          <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 lg:p-6 shadow-2xl text-gray-900 border border-white/40 transition-transform duration-300 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)]">
            {/* SCREEN / DESKTOP MOCKUP */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-gray-950 border-[4px] sm:border-[6px] border-gray-900 shadow-inner aspect-[16/10] group">
              {/* Browser Header Bar */}
              <div className="h-4 sm:h-5 bg-gray-900 flex items-center px-2.5 sm:px-3 gap-1 sm:gap-1.5">
                <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-red-500/80" />
                <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-yellow-500/80" />
                <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-green-500/80" />
                <div className="ml-2 flex-1 h-2.5 sm:h-3 bg-gray-800 rounded-sm text-[8px] sm:text-[9px] text-gray-400 flex items-center px-1.5 truncate">
                  worknestconnect.com/{projects[currentProject].title.toLowerCase().replace(/\s+/g, "-")}
                </div>
              </div>

              {/* Slide Images */}
              <div className="relative w-full h-[calc(100%-16px)] sm:h-[calc(100%-20px)] bg-gray-100 overflow-hidden flex items-center justify-center">
                {projects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      idx === currentProject ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>

              {/* Prev / Next Overlay Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-1.5 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-70 sm:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                aria-label="Previous project"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-70 sm:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                aria-label="Next project"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* MONITOR STAND */}
            <div className="w-10 sm:w-14 h-2 sm:h-2.5 bg-gray-300 mx-auto rounded-b-md" />
            <div className="w-16 sm:w-20 h-0.5 sm:h-1 bg-gray-400 mx-auto rounded-full mt-0.5" />

            {/* INTERACTIVE PAGINATION DOTS */}
            <div className="flex items-center justify-center gap-1.5 mt-3 sm:mt-4 py-1">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentProject(idx)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                    idx === currentProject ? "w-5 sm:w-6 bg-[#064e3b]" : "w-1.5 sm:w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* PROJECT TITLE & CAPTION */}
            <div className="mt-2.5 sm:mt-3 text-left">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 tracking-tight truncate">
                  {projects[currentProject].title}
                </h3>
                <Link
                  to="/Project"
                  className="text-[11px] sm:text-xs text-[#064e3b] font-bold hover:underline inline-flex items-center gap-0.5 sm:gap-1 shrink-0"
                >
                  View Case Study <ExternalLink size={11} />
                </Link>
              </div>
              <p className="text-[11px] sm:text-xs text-emerald-700 font-semibold mt-0.5 truncate">
                {projects[currentProject].category}
              </p>
              <p className="text-[11px] sm:text-xs md:text-sm text-gray-500 mt-1.5 font-normal">
                A few of our recent builds for businesses across Qatar.
              </p>
            </div>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
