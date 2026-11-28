import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";
import {
  TrendingUp,
  Settings,
  Palette,
  Code,
  Megaphone,
  DollarSign,
  Home,
  BookOpen,
  Heart,
  ArrowRight,
  Briefcase,
  Users,
  Award,
  CheckCircle2,
} from "lucide-react";

const CareersPage = () => {
  const navigate = useNavigate();

  // 5 Specialized Divisions / Teams
  const teams = [
    {
      icon: <TrendingUp className="text-[#076950]" size={26} />,
      title: "Marketing & Sales Team",
      description:
        "Our growth engine—responsible for business development, client acquisition, strategic partnerships, and revenue expansion across Qatar and the GCC.",
      roles: [
        "Sales Executives",
        "Business Development",
        "Account Managers",
        "Client Relationship",
      ],
    },
    {
      icon: <Settings className="text-[#076950]" size={26} />,
      title: "Operations Team",
      description:
        "The backbone of our organization—ensuring smooth project execution, workflow management, quality assurance, vendor coordination, and seamless delivery.",
      roles: [
        "Operations Executives",
        "Project Coordinators",
        "Admin Support",
        "PRO Executives",
      ],
    },
    {
      icon: <Palette className="text-[#076950]" size={26} />,
      title: "Creative Design Team",
      description:
        "Where imagination becomes impact. Crafting visual experiences that define brands—identity systems, typography, UI/UX layouts, motion design, and video editing.",
      roles: [
        "UI/UX Designers",
        "Brand Designers",
        "Graphic Designers",
        "Motion Editors",
      ],
    },
    {
      icon: <Code className="text-[#076950]" size={26} />,
      title: "IT & AI Solutions Team",
      description:
        "Our innovation powerhouse—building custom enterprise software, AI automation pipelines, responsive web applications, and scalable cloud architectures.",
      roles: [
        "Full-Stack Developers",
        "AI Engineers",
        "Frontend Engineers",
        "QA Engineers",
      ],
    },
    {
      icon: <Megaphone className="text-[#076950]" size={26} />,
      title: "Digital Marketing Team",
      description:
        "The performance team driving visibility, conversions, and growth. Managing high-ROI paid ads, SEO optimization, content storytelling, and audience analytics.",
      roles: [
        "Performance Marketers",
        "SEO Specialists",
        "Social Media Managers",
        "Content Creators",
      ],
    },
  ];

  // Employee Benefits
  const benefits = [
    {
      icon: <DollarSign className="text-[#076950]" size={28} />,
      title: "Competitive Compensation",
      description:
        "Industry-leading salary structures, quarterly performance incentives, and annual appraisal bonuses.",
    },
    {
      icon: <Home className="text-[#076950]" size={28} />,
      title: "Flexible & Hybrid Work",
      description:
        "Modern collaborative workspace in Doha with supportive remote-friendly options and healthy work-life balance.",
    },
    {
      icon: <BookOpen className="text-[#076950]" size={28} />,
      title: "Learning & Mentorship",
      description:
        "Sponsored technical certifications, industry workshops, access to premium tools, and leadership mentorship.",
    },
    {
      icon: <Heart className="text-[#076950]" size={28} />,
      title: "Comprehensive Health",
      description:
        "Complete medical coverage, wellness programs, paid personal time off, and team building retreats.",
    },
  ];

  return (
    <div className="overflow-x-hidden bg-white">
      {/* ========================================================
          1. HERO SECTION - WORKNEST SIGNATURE GREEN THEME
          Matching Home, About, Contact & GetDemo pages
         ======================================================== */}
      <header className="relative w-full min-h-[80vh] flex items-center bg-gradient-to-b from-[#033025] via-[#043d30] to-[#02281e] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20">
        {/* Precision Digital Matrix Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_50%,transparent_100%)] pointer-events-none select-none" />

        {/* Dynamic Digital Flowing Fiber Waves */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-25">
          <svg
            viewBox="0 0 1440 650"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover scale-105"
          >
            <path
              d="M-100 480 C 250 220, 550 560, 950 330 C 1150 210, 1380 390, 1600 270"
              stroke="url(#careersWaveGrad1)"
              strokeWidth="2.5"
            />
            <path
              d="M-80 530 C 280 270, 580 600, 980 370 C 1180 250, 1400 420, 1620 310"
              stroke="url(#careersWaveGrad2)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <defs>
              <linearGradient id="careersWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                <stop offset="25%" stopColor="#34d399" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#10b981" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="careersWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#047857" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Multi-Point Aurora Ambient Glows */}
        <div className="absolute top-1/6 left-6 w-[520px] h-[520px] bg-emerald-400/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-6 right-10 w-[580px] h-[580px] bg-teal-400/12 rounded-full blur-[160px] pointer-events-none" />

        {/* Tech Crosshair Accents */}
        <span className="absolute top-36 left-12 text-emerald-400/30 font-mono text-sm hidden md:inline select-none pointer-events-none">+</span>
        <span className="absolute top-44 right-20 text-emerald-400/30 font-mono text-sm hidden lg:inline select-none pointer-events-none">+</span>

        {/* Right-Side Stylized Watermark Graphic */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full hidden lg:flex items-center justify-end pr-10 xl:pr-20 pointer-events-none select-none overflow-hidden">
          <div className="relative flex items-center justify-center">
            <span className="text-[340px] xl:text-[420px] font-black leading-none text-white/[0.045] font-['Manrope'] tracking-tighter select-none">
              W
            </span>
            <div className="absolute bottom-16 -right-6 w-24 h-24 xl:w-28 xl:h-28 rounded-full bg-white shadow-2xl"></div>
          </div>
        </div>

        {/* Main Hero Container */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <ScrollReveal direction="left" className="max-w-3xl text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
              <span>WE ARE HIRING · WORKNEST DOHA</span>
            </div>

            {/* Display 3-Line Headline (Matching Project.jsx Typography & Font Size) */}
            <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
              Shape the future. <br />
              Do meaningful work. <br />
              Grow with us.
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="text-base sm:text-lg md:text-[19px] text-emerald-50/90 max-w-2xl mb-9 leading-relaxed font-light">
              Join our multidisciplinary team of designers, developers, marketers and innovators in Doha, Qatar. We build digital products that scale businesses across the GCC.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#teams"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-[#065f46] font-bold text-sm sm:text-base shadow-xl hover:bg-emerald-50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Explore Open Roles
              </a>

              <a
                href="#benefits"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white/80 text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:border-white hover:scale-105 transition-all duration-300"
              >
                Why Work With Us
              </a>
            </div>

          </ScrollReveal>
        </div>
      </header>

      {/* ========================================================
          OUR TEAMS SECTION (5 SPECIALIZED DIVISIONS)
         ======================================================== */}
      <section
        id="teams"
        className="py-16 sm:py-20 md:py-24 bg-[#faf8f5] relative overflow-hidden border-b border-gray-200/70"
      >
        {/* Subtle delicate background grid pattern matching theme */}
        <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#111827_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none select-none"></div>

        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
          
          {/* Header */}
          <ScrollReveal direction="up" className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#076950] uppercase mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#076950]"></span>
              <span>SPECIALIZED DIVISIONS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#111827] tracking-tight leading-[1.2] mb-3.5">
              Where Talent Meets Purpose
            </h2>

            <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
              At Worknest Connect, our strength comes from five multidisciplinary teams working collaboratively to deliver end-to-end digital solutions for businesses in Qatar.
            </p>
          </ScrollReveal>

          {/* 5 Teams Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {teams.map((team, index) => (
              <ScrollReveal
                key={index}
                direction={getGridDirection(index, 3)}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
              <div
                className="
                  h-full group relative bg-white rounded-2xl p-6 sm:p-8
                  border border-gray-100 hover:border-emerald-500/40
                  shadow-xs hover:shadow-xl hover:-translate-y-1.5
                  flex flex-col justify-between
                  transition-all duration-300
                "
              >
                <div>
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300 shadow-2xs">
                    <span className="group-hover:[&>svg]:text-white transition-colors">
                      {team.icon}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#111827] group-hover:text-[#076950] transition-colors tracking-tight mb-2.5">
                    {team.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal mb-6">
                    {team.description}
                  </p>
                </div>

                {/* Roles Pill Tags */}
                <div className="pt-4 border-t border-gray-100">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                    Key Openings:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {team.roles.map((role, idx) => (
                      <span
                        key={idx}
                        className="bg-[#faf8f5] border border-gray-200/80 text-gray-700 text-[11px] font-medium px-2.5 py-1 rounded-md"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          4. BENEFITS SECTION (WHY JOIN WORKNEST CONNECT)
         ======================================================== */}
      <section
        id="benefits"
        className="py-16 sm:py-20 md:py-24 bg-white relative overflow-hidden border-b border-gray-200/70"
      >
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
          
          {/* Header */}
          <ScrollReveal direction="up" className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold tracking-widest text-[#076950] uppercase mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#076950]"></span>
              <span>LIFE AT WORKNEST</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#111827] tracking-tight leading-[1.2] mb-3.5">
              Built For People To Flourish
            </h2>

            <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
              We provide an empowering culture, industry-leading compensation, and real opportunities for continuous career growth in Doha.
            </p>
          </ScrollReveal>

          {/* 4 Benefit Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, index) => (
              <ScrollReveal key={index} direction={getGridDirection(index, 4)} delay={index * 0.08} className="h-full">
              <div
                className="
                  h-full group bg-[#fcfbf9] rounded-2xl p-6 sm:p-7
                  border border-gray-100 hover:border-emerald-500/40
                  shadow-xs hover:shadow-lg hover:-translate-y-1.5
                  text-left transition-all duration-300
                "
              >
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#076950] transition-all duration-300">
                  <span className="group-hover:[&>svg]:text-white transition-colors">
                    {item.icon}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#111827] group-hover:text-[#076950] transition-colors mb-2 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          5. CTA SECTION
         ======================================================== */}
      <TransformBussnation />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CareersPage;
