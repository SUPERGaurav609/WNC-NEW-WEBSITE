import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function AboutOverview() {
  return (
    <section
      id="about-overview"
      className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden border-b border-gray-100"
    >
      {/* Subtle delicate background grid pattern matching theme */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#111827_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none select-none"></div>

      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: TAG & BOLD HEADLINE (COMPACT REFINED TYPOGRAPHY) */}
          <ScrollReveal direction="left" className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-2 text-[10.5px] sm:text-[11.5px] font-extrabold tracking-widest text-[#076950] uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#076950]"></span>
              <span>ABOUT WORKNEST</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-extrabold text-[#111827] tracking-tight leading-[1.2]">
              Making the complex <br className="hidden sm:inline" />
              feel connected.
            </h2>
          </ScrollReveal>

          {/* RIGHT COLUMN: PARAGRAPHS, COMPACT STAT CARDS & EXPLORE SERVICES LINK */}
          <ScrollReveal direction="right" delay={0.1} className="lg:col-span-7 text-left">
            <p className="text-gray-700 text-xs sm:text-sm md:text-[14.5px] leading-relaxed mb-3 font-normal">
              Since 2024, Worknest Connect has worked across design, development and digital services in Qatar. Our work connects visual identity with the websites, applications, content and experiences that bring a brand to life.
            </p>

            <p className="text-gray-600 text-xs sm:text-[13.5px] leading-relaxed mb-5 font-normal">
              We start with your business and the people it serves. Then we bring the right skills together, from the first conversation through design, development, launch and ongoing local support.
            </p>

            {/* 2 STAT / INFO CARDS (COMPACT HEIGHT & PADDING) */}
            <div className="grid grid-cols-2 gap-3 sm:gap-5 mb-5 max-w-md">
              <div className="bg-[#fcfbf9] border border-gray-200/70 rounded-xl p-4 sm:p-5 shadow-2xs hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#111827] block tracking-tight mb-0.5">
                  2024
                </span>
                <span className="text-[10.5px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Established
                </span>
              </div>

              <div className="bg-[#fcfbf9] border border-gray-200/70 rounded-xl p-4 sm:p-5 shadow-2xs hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#111827] block tracking-tight mb-0.5">
                  Doha
                </span>
                <span className="text-[10.5px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Qatar
                </span>
              </div>
            </div>

            {/* COMPACT ACTION LINK */}
            <Link
              to="/service"
              className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111827] hover:text-[#076950] transition-colors group"
            >
              <span className="border-b border-transparent group-hover:border-[#076950] pb-0.5 transition-colors">
                Explore our services
              </span>
              <span className="w-6 h-6 rounded-full bg-[#076950] text-white flex items-center justify-center group-hover:scale-110 group-hover:translate-x-1 transition-all duration-200 shadow-2xs">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
