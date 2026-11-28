import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

// SMOOTH COUNT-UP COUNTER COMPONENT
function Counter({ end, suffix = "", duration = 2200, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp = null;
    let frameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth cubic ease-out: starts briskly, smoothly settles into final number
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function AgencyVision() {
  const statsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger count-up animation when scrolled into viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 6 Track Record Stats for Worknest Connect (Doha, Qatar)
  const trackRecordStats = [
    { target: 50, suffix: " +", label: "Skilled Professionals" },
    { target: 150, suffix: " +", label: "Website & Web Apps" },
    { target: 100, suffix: " +", label: "Businesses in Qatar" },
    { target: 30, suffix: " +", label: "Mobile App Projects" },
    { target: 99, suffix: " %", label: "Client Satisfaction" },
    { target: 20, suffix: " +", label: "Ongoing Projects" },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#faf8f5] relative overflow-hidden border-b border-gray-100">
      {/* Subtle delicate background grid pattern */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#111827_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none select-none"></div>

      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        
        {/* TOP SECTION: 3-COLUMN SPLIT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 sm:mb-20">
          
          {/* LEFT COLUMN: "The Best [IT & Digital Agency] in Qatar" */}
          <ScrollReveal direction="left" className="lg:col-span-3 text-left">
            <span className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#111827] block tracking-tight">
              The Best
            </span>
            <div className="my-2">
              <span className="inline-block bg-[#076950] text-white text-xs sm:text-[13px] font-extrabold px-3.5 py-1.5 rounded-full shadow-sm">
                IT & Digital Agency
              </span>
            </div>
            <span className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#111827] block tracking-tight">
              in Qatar
            </span>
          </ScrollReveal>

          {/* MIDDLE COLUMN: Headline, Paragraph & "READ MORE" Button */}
          <ScrollReveal direction="up" delay={0.08} className="lg:col-span-7 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#111827] tracking-tight leading-[1.18] mb-5 sm:mb-6">
              New Vision For Web Design &amp; <br className="hidden sm:inline" />
              App Development in Qatar
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 font-normal">
              WorknestConnect is a premier website design, mobile app development, and digital marketing company in Qatar. As a leading full-service technology partner, we empower startups, corporate enterprises, and institutions with cutting-edge digital craftsmanship. The way we operate is what makes us special: we do not simply complete projects — we create transformative digital journeys that attract customers, scale operations, and deliver measurable growth across Doha and the GCC.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#076950] hover:bg-[#055642] text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <span>READ MORE</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {/* RIGHT COLUMN: "(Est. in 2024)" */}
          <ScrollReveal direction="right" delay={0.12} className="lg:col-span-2 text-left lg:text-right">
            <span className="text-xs sm:text-sm font-bold text-gray-400 tracking-wide">
              (Est. in 2024)
            </span>
          </ScrollReveal>

        </div>

        {/* BOTTOM SECTION: "OUR TRACK RECORD / EMPOWERING BUSINESSES IN NUMBERS" */}
        <div ref={statsRef} className="pt-10 sm:pt-14 border-t border-gray-200/70">
          
          {/* Header */}
          <ScrollReveal direction="up" className="text-center mb-10 sm:mb-14">
            <span className="text-[11px] sm:text-xs font-extrabold tracking-widest text-[#076950] uppercase mb-2 block">
              OUR TRACK RECORD
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-[38px] font-extrabold text-[#076950] tracking-tight">
              Empowering Businesses in Numbers
            </h3>
          </ScrollReveal>

          {/* 6 Dark Navy Cards Grid (3 Columns x 2 Rows) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {trackRecordStats.map((item, index) => (
              <ScrollReveal
                key={index}
                direction={getGridDirection(index, 3)}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <div
                  className="
                    h-full group relative bg-[#0e192e] rounded-2xl p-6 sm:p-7 md:p-8
                    flex flex-col justify-between min-h-[140px] sm:min-h-[160px]
                    shadow-md hover:shadow-2xl hover:-translate-y-1.5
                    border border-white/5 hover:border-emerald-500/20
                    transition-all duration-300 cursor-default
                  "
                >
                  {/* Top-Left: Number with Count-Up in Vibrant Brand Emerald */}
                  <div className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#10b981] group-hover:text-[#34d399] tracking-tight leading-none mb-4 select-none transition-colors duration-200">
                    <Counter
                      end={item.target}
                      suffix={item.suffix}
                      duration={2200}
                      isVisible={isVisible}
                    />
                  </div>

                  {/* Bottom-Right: Label in Crisp White */}
                  <div className="text-white font-bold text-base sm:text-lg md:text-[19px] tracking-tight text-right self-end mt-auto leading-snug">
                    {item.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
