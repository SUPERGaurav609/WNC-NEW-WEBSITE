import React from "react";
import { Link } from "react-router-dom";
import Footer from "../Component/Footer";
import AboutWorknest from "../Component/Our_About";
import TransformBussnation from "../Component/TransformBussnation";
import OrgChart from "../Component/Orgchart";
import AboutOverview from "../Component/AboutOverview";
import WorkingTogether from "../Component/WorkingTogether";
import AboutBrands from "../Component/AboutBrands";
import ScrollReveal from "../Component/ScrollReveal";

const AboutUs = () => {
  return (
    <div className="overflow-x-hidden">
      {/* ========================================================
          HERO SECTION - ARTISANS REFERENCE DESIGN (WORKNEST BRAND GREEN)
          Matching Image 1: Breadcrumb, Badge, 3-Line Headline, Subtext,
          Action Buttons & Stylized Right-Side Watermark Graphic
         ======================================================== */}
      <header className="relative w-full min-h-[80vh] flex items-center bg-gradient-to-b from-[#033025] via-[#043d30] to-[#02281e] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20">
        {/* 1. PRECISION DIGITAL GRID WITH RADIAL VIGNETTE */}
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
              stroke="url(#aboutWaveGrad1)"
              strokeWidth="2.5"
            />
            <path
              d="M-80 530 C 280 270, 580 600, 980 370 C 1180 250, 1400 420, 1620 310"
              stroke="url(#aboutWaveGrad2)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <defs>
              <linearGradient id="aboutWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                <stop offset="25%" stopColor="#34d399" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#10b981" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="aboutWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#047857" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 3. MULTI-LAYERED AURORA AMBIENT GLOWS */}
        <div className="absolute top-1/6 left-6 w-[520px] h-[520px] bg-emerald-400/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-6 right-10 w-[580px] h-[580px] bg-teal-400/12 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-emerald-600/10 rounded-full blur-[110px] pointer-events-none" />

        {/* 4. TECH CROSSHAIR ACCENTS */}
        <span className="absolute top-36 left-12 text-emerald-400/30 font-mono text-sm hidden md:inline select-none pointer-events-none">+</span>
        <span className="absolute top-44 right-20 text-emerald-400/30 font-mono text-sm hidden lg:inline select-none pointer-events-none">+</span>

        {/* 5. RIGHT-SIDE STYLIZED WATERMARK GRAPHIC (MATCHING ARTISANS LAYOUT) */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full hidden lg:flex items-center justify-end pr-10 xl:pr-20 pointer-events-none select-none overflow-hidden">
          <div className="relative flex items-center justify-center">
            {/* Massive Stylized 'W' Monogram Watermark */}
            <span className="text-[340px] xl:text-[420px] font-black leading-none text-white/[0.045] font-['Manrope'] tracking-tighter select-none">
              W
            </span>
            {/* Floating Solid Circle Dot (matching Artisans lettermark dot) */}
            <div className="absolute bottom-16 -right-6 w-24 h-24 xl:w-28 xl:h-28 rounded-full bg-white shadow-2xl"></div>
          </div>
        </div>

        {/* MAIN HERO CONTENT CONTAINER */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <ScrollReveal direction="left" className="max-w-3xl text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
              <span>WORKNEST CONNECT · EST. 2024</span>
            </div>

            {/* Main 3-Line Headline (Matching Project.jsx Typography & Font Size) */}
            <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
              Good people. <br />
              Thoughtful work. <br />
              Shared possibilities.
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="text-base sm:text-lg md:text-[19px] text-emerald-50/90 max-w-2xl mb-9 leading-relaxed font-light">
              We are a creative digital partner in Qatar, bringing web design, development, apps, branding and marketing together around your business.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-[#065f46] font-bold text-sm sm:text-base shadow-xl hover:bg-emerald-50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Discuss your project
              </Link>

              <a
                href="#working-together"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white/80 text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:border-white hover:scale-105 transition-all duration-300"
              >
                How we work
              </a>
            </div>

          </ScrollReveal>
        </div>
      </header>

      {/* ========================================================
          NEW SECTION - ABOUT OVERVIEW (MATCHING IMAGE 2)
          "Making the complex feel connected" with Established 2024 & Doha
         ======================================================== */}
      <AboutOverview />

      {/* ========================================================
          WORKING TOGETHER 4-STEP PROCESS SECTION (MATCHING SCREENSHOT)
          "From a first conversation to a shared result."
         ======================================================== */}
      <WorkingTogether />

      {/* ========================================================
          IN GOOD COMPANY - CLIENT BRANDS SECTION (MATCHING SCREENSHOT)
          "Some of the brands we create with."
         ======================================================== */}
      <AboutBrands />

      {/* Why Choose Us & Company Overview */}
      <AboutWorknest />

      {/* Compact CTA Section */}
      <TransformBussnation />

      {/* Organization Chart */}
      <OrgChart />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutUs;
