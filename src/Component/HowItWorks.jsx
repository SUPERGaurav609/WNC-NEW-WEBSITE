import React from "react";
import ScrollReveal from "./ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Tell us what you need",
      description:
        "Share your goals and we'll ask the right questions to understand your business.",
    },
    {
      number: "02",
      title: "Get a clear proposal",
      description:
        "A plan, timeline and quotation before any work begins.",
    },
    {
      number: "03",
      title: "We design and build",
      description:
        "Your project moves through design, development and testing, with regular updates.",
    },
    {
      number: "04",
      title: "Launch, then support",
      description:
        "We launch together and stay on for maintenance and support.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#faf8f5] relative overflow-hidden border-b border-gray-200/70">
      {/* Subtle delicate background grid pattern matching theme */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#111827_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none select-none"></div>

      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        
        {/* CENTERED HEADER (WORKNEST SIGNATURE BRAND GREEN THEME) */}
        <ScrollReveal direction="up" className="text-center mb-12 sm:mb-16 md:mb-20">
          <span className="text-[11px] sm:text-xs font-extrabold tracking-widest text-[#076950] uppercase mb-2 block">
            OUR PROCESS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#076950] tracking-tight leading-tight mb-3">
            How it works
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-[17px] font-normal max-w-xl mx-auto leading-relaxed">
            A simple, four-step process from first conversation to launch.
          </p>
        </ScrollReveal>

        {/* 4 HORIZONTAL STEPS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8 xl:gap-12">
          {steps.map((step, index) => (
            <ScrollReveal
              key={step.number}
              direction={getGridDirection(index, 4)}
              delay={index * 0.08}
              className="h-full"
            >
              <div
                className="h-full group text-left transition-all duration-300"
              >
                {/* Step Number in Worknest Brand Green */}
                <div className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#076950] group-hover:text-emerald-500 leading-none tracking-tight mb-3 sm:mb-4 group-hover:scale-105 transition-all duration-200 origin-left select-none">
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="text-base sm:text-lg md:text-[19px] font-bold text-[#111827] tracking-tight mb-2 sm:mb-2.5 leading-snug">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs sm:text-sm md:text-[14.5px] text-gray-600 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
