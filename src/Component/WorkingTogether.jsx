import React from "react";
import ScrollReveal from "./ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function WorkingTogether() {
  const steps = [
    {
      number: "01",
      title: "Understand",
      description:
        "We discuss your business, audience, goals and requirements to lay a clear foundation.",
    },
    {
      number: "02",
      title: "Shape",
      description:
        "We agree a direction, project scope, responsibilities and key milestones.",
    },
    {
      number: "03",
      title: "Create",
      description:
        "Design and development move forward seamlessly with reviews and transparency along the way.",
    },
    {
      number: "04",
      title: "Launch & support",
      description:
        "We test, prepare for launch and provide dedicated local support in Doha, Qatar.",
    },
  ];

  return (
    <section
      id="working-together"
      className="py-16 sm:py-20 md:py-24 bg-white relative overflow-hidden border-b border-gray-100"
    >
      {/* 1. Subtle Precision Dot Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#005c30_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none select-none"></div>

      {/* 2. Soft Ambient Emerald Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

      {/* 3. Subtle Decorative Watermark */}
      <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none select-none opacity-[0.025] overflow-hidden">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[#005c30] fill-current">
          <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="24" fill="none" />
        </svg>
      </div>

      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        
        {/* CENTERED HEADER (GREEN & WHITE WORKNEST THEME - MATCHING WEBSITE STYLE) */}
        <ScrollReveal direction="up" className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#005c30] uppercase mb-2.5 bg-emerald-50/80 border border-emerald-200/60 px-3.5 py-1 rounded-full shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#005c30] animate-pulse"></span>
            <span>WORKING TOGETHER</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#111827] tracking-tight leading-[1.2] max-w-2xl mx-auto">
            From a first conversation <br className="hidden sm:inline" />
            to a <span className="text-[#005c30]">shared result.</span>
          </h2>
        </ScrollReveal>

        {/* 4 PROCESS CARDS (CLEAN WHITE CARDS WITH VIBRANT GREEN ACCENTS) */}
        <div className="relative">
          
          {/* Subtle Horizontal Connector Line behind cards on Desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-px bg-gradient-to-r from-emerald-500/10 via-[#005c30]/25 to-emerald-500/10 z-0 pointer-events-none"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 relative z-10">
            {steps.map((step, index) => (
              <ScrollReveal
                key={step.number}
                direction={getGridDirection(index, 4)}
                delay={index * 0.08}
                className="h-full"
              >
              <div
                className="
                  h-full group relative
                  bg-[#fafcfa] hover:bg-white
                  border border-gray-100 hover:border-emerald-500/30
                  rounded-3xl p-7 sm:p-8
                  flex flex-col justify-start
                  shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-1.5
                  transition-all duration-300 cursor-default
                "
              >
                {/* Step Header: Signature Brand Green Number Badge & Watermark */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#005c30] text-white font-extrabold text-base flex items-center justify-center shadow-md shadow-emerald-900/15 group-hover:scale-110 group-hover:bg-[#064e3b] transition-all duration-300 select-none">
                    {step.number}
                  </div>
                  <span className="text-3xl font-black text-emerald-900/10 select-none group-hover:text-emerald-900/20 transition-colors">
                    {step.number}
                  </span>
                </div>

                {/* Step Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[#111827] tracking-tight mb-2.5 group-hover:text-[#005c30] transition-colors">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  {step.description}
                </p>

                {/* Bottom subtle green indicator line on hover */}
                <div className="mt-6 pt-2 w-8 h-1 rounded-full bg-transparent group-hover:bg-[#005c30] transition-all duration-300"></div>
              </div>
              </ScrollReveal>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
