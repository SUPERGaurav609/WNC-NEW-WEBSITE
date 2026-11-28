import React from 'react';
import ScrollReveal from './ScrollReveal';

const LogoSlider = () => {
  const logos = [
    "/WNC All Clients/1.png",
    "/WNC All Clients/2.png",
    "/WNC All Clients/3.png",
    "/WNC All Clients/4.png",
    "/WNC All Clients/5.png",
    "/WNC All Clients/6.png",
    "/WNC All Clients/7.png",
    "/WNC All Clients/8.png",
    "/WNC All Clients/9.png",
    "/WNC All Clients/10.png",
    "/WNC All Clients/11.png",
    "/WNC All Clients/12.png",
    "/WNC All Clients/13.png",
    "/WNC All Clients/14.png",
    "/WNC All Clients/15.png",
    "/WNC All Clients/16.png",
    "/WNC All Clients/17.png",
    "/WNC All Clients/18.png",
    "/WNC All Clients/19.png",
    "/WNC All Clients/20.png",
    "/WNC All Clients/21.png",
    "/WNC All Clients/22.png",
    "/WNC All Clients/23.png",
    "/WNC All Clients/24.png",
    "/WNC All Clients/25.png",
    "/WNC All Clients/26.png",
    "/WNC All Clients/27.png",
    "/WNC All Clients/28.png",
    "/WNC All Clients/29.png",
    "/WNC All Clients/30.png",
    "/WNC All Clients/31.png",
    "/WNC All Clients/32.png",
    "/WNC All Clients/33.png",
  ];

  return (
    <section
      id="clients"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#faf8f5] via-[#f7faf8] to-[#faf8f5] relative overflow-hidden border-b border-gray-200/70"
    >
      {/* 1. Precision Digital Matrix Background Pattern */}
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#076950_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none select-none"></div>

      {/* 2. Ambient Aurora Glows */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-gradient-to-b from-emerald-500/12 via-teal-500/5 to-transparent blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 right-10 w-[400px] h-[220px] bg-emerald-500/8 blur-3xl pointer-events-none"></div>

      {/* 3. Subtle Cyber Line Accents */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>

      <ScrollReveal direction="up" className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10 mb-10 sm:mb-14 text-center">
        {/* Modern Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-emerald-200/80 shadow-xs mb-3.5">
          <span className="w-2 h-2 rounded-full bg-[#076950] animate-pulse"></span>
          <span className="text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-[#076950]">
            TRUSTED PARTNERS
          </span>
        </div>

        {/* Dynamic & High-Impact Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#111827] tracking-tight leading-tight mb-3">
          Trusted by <span className="text-[#076950]">100+ Leading Brands</span> &amp; Businesses in Qatar
        </h2>

        {/* Informative Subtext */}
        <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-normal leading-relaxed">
          From fast-growing startups to established institutions, we empower organizations across Doha and the GCC with transformative digital craftsmanship.
        </p>
      </ScrollReveal>

      {/* Infinite Logo Marquee with Seamless Left/Right Edge Fades */}
      <ScrollReveal direction="zoom" delay={0.1} className="w-full overflow-hidden relative">
        {/* Left Smooth Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-36 md:w-48 bg-gradient-to-r from-[#faf8f5] via-[#faf8f5]/80 to-transparent z-10 pointer-events-none"></div>

        {/* Right Smooth Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-36 md:w-48 bg-gradient-to-l from-[#faf8f5] via-[#faf8f5]/80 to-transparent z-10 pointer-events-none"></div>

        <div
          className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center py-2"
          style={{ animationDuration: "50s" }}
        >
          {/* Duplicated logos for infinite seamless loop */}
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-3 flex items-center justify-center h-40 w-52 sm:h-36 sm:w-80 bg-white shadow-sm hover:shadow-md rounded-md overflow-hidden p-[2px] transition-all duration-300"
            >
              <img
                src={logo}
                alt={`Client Logo ${(index % logos.length) + 1}`}
                className="w-full h-full object-contain scale-[1.7] transition-all duration-300 transform hover:scale-[1.8]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
};

export default LogoSlider;
