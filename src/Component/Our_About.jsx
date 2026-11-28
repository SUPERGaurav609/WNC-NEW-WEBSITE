import React from "react";
import {
  Layers,
  Zap,
  BadgePercent,
  MapPin,
  Bot,
  Headphones,
  TrendingUp,
  Compass,
  Eye,
  CheckCircle2,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function AboutWorknest() {
  const whyChooseUs = [
    {
      step: "01",
      icon: Layers,
      title: "All-in-One Platform",
      description:
        "All business services — HR, documentation, digital marketing, branding, IT & e-commerce — unified under one trusted roof.",
    },
    {
      step: "02",
      icon: Zap,
      title: "Faster & Efficient Workflows",
      description:
        "Integrated digital systems and agile execution that save valuable time and eliminate unnecessary operational bottlenecks.",
    },
    {
      step: "03",
      icon: BadgePercent,
      title: "Affordable & Transparent",
      description:
        "Quality corporate solutions designed for SMEs, startups, and enterprises with clear scopes and zero hidden charges.",
    },
    {
      step: "04",
      icon: MapPin,
      title: "Local Expertise in Qatar",
      description:
        "Deep understanding of Qatar's business ecosystem, legal compliance, regional cultural context, and industry regulations.",
    },
    {
      step: "05",
      icon: Bot,
      title: "Technology & AI-Driven",
      description:
        "Leveraging modern tech stacks, process automation, AI assistants, and digital strategies to keep your business ahead.",
    },
    {
      step: "06",
      icon: Headphones,
      title: "Dedicated Doha Support Team",
      description:
        "A responsive local team of professionals always ready to provide strategic guidance, assistance, and proactive support.",
    },
    {
      step: "07",
      icon: TrendingUp,
      title: "Proven Results & ROI Impact",
      description:
        "Measurable enhancement in operational efficiency, digital brand presence, customer enquiries, and overall business growth.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-green-50/20 to-white">
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        
        {/* ========================================================
            1. ABOUT US OVERVIEW CARD
           ======================================================== */}
        <div className="mb-20 sm:mb-24">
          <ScrollReveal direction="up" className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              WHO WE ARE
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              About{" "}
              <span className="bg-gradient-to-r from-[#076950] to-[#059669] bg-clip-text text-transparent">
                WorknestConnect
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.08} className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 md:p-12 border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#076950] via-emerald-400 to-teal-400"></div>
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none"></div>

            <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed mb-6 font-normal">
              Worknest Connect is a Doha-based business solutions company in Qatar offering digital marketing, branding, IT solutions, business consulting, and e-commerce development — all through one unified platform.
            </p>
            <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed mb-6 font-normal">
              Founded in 2025 in Doha, our purpose is simple: to make business operations easier, faster, and more affordable for companies across Qatar.
            </p>
            <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed mb-6 font-normal">
              We work closely with SMEs, startups, and corporate organizations to build strong digital systems, improve operational efficiency, and drive sustainable business growth using modern technology and result-driven strategies.
            </p>

            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0"></span>
              <p className="text-[#076950] text-base sm:text-lg md:text-xl font-bold tracking-tight">
                At Worknest Connect, we don&apos;t just deliver services — we partner with businesses in Doha to help them scale with confidence.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* ========================================================
            2. OUR MISSION & OUR VISION (EXECUTIVE CARDS)
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 mb-24 sm:mb-28">
          
          {/* Mission Card - Dark Luxury Emerald */}
          <ScrollReveal direction="left" className="h-full">
          <div className="h-full bg-gradient-to-br from-[#065e47] via-[#044a37] to-[#022e23] rounded-3xl p-8 sm:p-10 lg:p-12 text-white shadow-2xl relative overflow-hidden group border border-emerald-500/20 flex flex-col justify-between">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-6">
                <Compass className="w-3.5 h-3.5 text-emerald-300" />
                <span>PURPOSE &amp; COMMITMENT</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight text-white">
                OUR MISSION
              </h3>

              <div className="space-y-4 text-emerald-50/95 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  Our mission is to help businesses work smarter by combining essential services with modern technology.
                </p>
                <p>
                  We provide fast, affordable, and integrated solutions in HR, documentation, marketing, branding, IT, and e-commerce to support the growth of SMEs, startups, and corporates in Qatar.
                </p>
                <p>
                  Our focus is on simplifying operations, improving efficiency, and delivering long-term value to every client.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
              <p className="text-lg sm:text-xl font-bold text-white tracking-wide">
                Making business easier, faster, and smarter.
              </p>
            </div>
          </div>
          </ScrollReveal>

          {/* Vision Card - Crisp White with Emerald Accents */}
          <ScrollReveal direction="right" delay={0.1} className="h-full">
          <div className="h-full bg-white rounded-3xl p-8 sm:p-10 lg:p-12 shadow-2xl border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-50 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-[#076950] text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-200/60">
                <Eye className="w-3.5 h-3.5 text-[#076950]" />
                <span>QATAR NATIONAL VISION 2030</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight text-gray-900">
                OUR VISION
              </h3>

              <div className="space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed">
                <p>
                  Our vision is to become Qatar&apos;s leading multi-service business platform, empowering SMEs and enterprises to grow through digital transformation.
                </p>
                <p>
                  We aim to support Qatar&apos;s National Vision 2030 by offering simple, secure, and innovative solutions that help businesses improve operations, adopt technology easily, and build a strong future in a rapidly changing market.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#076950] shrink-0" />
              <p className="text-lg sm:text-xl font-bold text-[#076950] tracking-wide">
                Building a digital and future-ready business community.
              </p>
            </div>
          </div>
          </ScrollReveal>

        </div>

        {/* ========================================================
            3. WHY CHOOSE WORKNESTCONNECT? (REDESIGNED SECTION)
           ======================================================== */}
        <div className="mb-20 sm:mb-24">
          <ScrollReveal direction="up" className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              YOUR STRATEGIC ADVANTAGE
            </div>
            
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              WHY CHOOSE WORKNESTCONNECT?
            </h3>

            {/* Prominent Callout Quote */}
            <div className="inline-block max-w-3xl mx-auto px-6 sm:px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-green-50 border border-emerald-200/80 shadow-sm mb-5">
              <p className="text-lg sm:text-xl md:text-2xl text-emerald-950 font-bold tracking-tight">
                &ldquo;Everything your business needs — in one reliable platform.&rdquo;
              </p>
            </div>

            {/* Strategic Value Proposition */}
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal">
              WorknestConnect is more than a service provider — we are your long-term business partner. We offer end-to-end solutions that help companies in Qatar work smarter, reduce costs, and grow confidently.
            </p>
          </ScrollReveal>

          {/* 7 Core Advantage Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <ScrollReveal
                  key={index}
                  direction={getGridDirection(index, 3)}
                  delay={(index % 3) * 0.08}
                  className="h-full"
                >
                <div
                  className="h-full bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-emerald-300 group flex flex-col justify-between hover:-translate-y-1.5 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-extrabold tracking-wider text-[#076950] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/50">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-gray-50 text-gray-600 flex items-center justify-center group-hover:bg-[#076950] group-hover:text-white transition-all duration-300 shadow-sm">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-[#076950] transition-colors mb-2.5 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
