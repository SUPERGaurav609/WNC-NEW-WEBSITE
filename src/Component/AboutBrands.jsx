import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function AboutBrands() {
  // 12 top client brand logos with custom calibrated scales for prominent visibility
  const clientLogos = [
    { src: "/WNC All Clients/1.png", name: "Dreamteams Management Consulting", scale: 2.25 },
    { src: "/WNC All Clients/2.png", name: "Noble Housekeeping", scale: 2.45 },
    { src: "/WNC All Clients/3.png", name: "Sparkle Cleaning Services", scale: 2.15 },
    { src: "/WNC All Clients/4.png", name: "Nand Contracting", scale: 2.05 },
    { src: "/WNC All Clients/5.png", name: "DEC Engineering Consultants", scale: 2.2 },
    { src: "/WNC All Clients/6.png", name: "Green Gate Advisory", scale: 2.25 },
    { src: "/WNC All Clients/7.png", name: "Arlenvia Training & Consultancy", scale: 2.0 },
    { src: "/WNC All Clients/8.png", name: "Irfan Global", scale: 1.9 },
    { src: "/WNC All Clients/9.png", name: "T&K Healthcare", scale: 2.25 },
    { src: "/WNC All Clients/10.png", name: "Al Suwaidi Medical Center", scale: 2.45 },
    { src: "/WNC All Clients/11.png", name: "Al Suwaidi Paper Factory", scale: 2.5 },
    { src: "/WNC All Clients/12.png", name: "Al Ahli Medical Center", scale: 2.3 },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white relative overflow-hidden border-b border-gray-100">
      {/* Subtle delicate background grid pattern matching theme */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#111827_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none select-none"></div>

      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        
        {/* HEADER: LEFT-ALIGNED HEADLINE & RIGHT-ALIGNED "MEET OUR CLIENTS" LINK */}
        <ScrollReveal direction="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#076950] uppercase mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#076950]"></span>
              <span>IN GOOD COMPANY</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#111827] tracking-tight leading-[1.18]">
              Some of the brands <br />
              we create with.
            </h2>
          </div>

          <Link
            to="/project"
            className="inline-flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#111827] hover:text-[#076950] transition-colors group self-start sm:self-end"
          >
            <span className="border-b-2 border-transparent group-hover:border-[#076950] pb-0.5 transition-colors">
              Meet our clients
            </span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#076950] text-white flex items-center justify-center group-hover:scale-110 group-hover:translate-x-1 transition-all duration-300 shadow-sm">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </ScrollReveal>

        {/* 6x2 CLIENT LOGOS GRID (PROMINENT, ENLARGED, HIGH-CLARITY DISPLAY) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-6">
          {clientLogos.map((client, index) => (
            <ScrollReveal
              key={index}
              direction={getGridDirection(index, 3)}
              delay={(index % 6) * 0.05}
              className="h-full"
            >
            <div
              className="
                bg-white rounded-2xl sm:rounded-3xl border border-gray-200/90 hover:border-[#076950]/50
                shadow-xs hover:shadow-xl hover:-translate-y-1.5
                h-28 sm:h-32 md:h-36 flex items-center justify-center p-3 sm:p-4
                transition-all duration-300 group cursor-pointer overflow-hidden relative
              "
            >
              {/* Scaled container so each logo fills the card boldly without clipping */}
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ transform: `scale(${client.scale})` }}
              >
                <img
                  src={client.src}
                  alt={client.name}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 pointer-events-none select-none"
                  loading="lazy"
                />
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
