import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reviews = [
    {
      name: "Dr. Alaa Abanda",
      company: "MyoPain Medical Center – Doha, Qatar",
      rating: 5,
      img: "/Dr Alaa Abanda.jpg",
      comment:
        "Worknest Connect demonstrated exceptional teamwork and a well-structured process. Every step was clearly explained, and they handled everything with remarkable ease. Their organized approach made the entire project smooth and stress-free for us.",
    },
    {
      name: "Mr. Moshahid Reza",
      company: "CEO – Golden Choice Contracting & Services, Doha, Qatar",
      rating: 5,
      img: "/Mr Moshahid Reza (1).jpg",
      comment:
        "We approached Worknest Connect for our company profile, logo design, hiring support, and social media services. What impressed me most was their professionalism and understanding of our business needs. Their creative work and timely delivery helped us present our brand with confidence.",
    },
    {
      name: "Mr. Tabish Zareen",
      company: "Founder – Tabish Zareen Food Delivery Services, Doha, Qatar",
      rating: 5,
      img: "/Mr Tabish Zareen.jpg",
      comment:
        "From digital marketing to developing our website and mobile app, Worknest Connect handled everything brilliantly. Their team is reliable, responsive, and genuinely committed to helping businesses grow. They have been a true partner in our journey.",
    },
    {
      name: "K. C. Prashannah",
      company: "Admin & Sales Representative",
      rating: 5,
      img: "/WhatsApp Image 2025-12-11 at 20.34.49.jpeg",
      comment:
        "Working with Worknest Connect was a smooth and well-organized experience. The team delivered our website, company profile, and logo with strong attention to detail and clear understanding of our requirements. Their structured approach and timely execution helped us present our business more professionally.",
    },
    {
      name: "Mr. Khalid Farooq",
      company: "Managing Partner – Farooq Technical Solutions, Dubai, UAE",
      rating: 5,
      img: "/Mr Khalid Farooq.jpg",
      comment:
        "The team delivered our website and marketing assets exactly as we envisioned. Their communication was clear, deadlines were respected, and the final results exceeded expectations. Worknest Connect has become our go-to agency for all future digital needs.",
    },
    {
      name: "Eng. Marwan Al-Sada",
      company: "Owner – Al Sada Trading & Maintenance, Doha, Qatar",
      rating: 5,
      img: "/Eng Marwan Al-Sada.jpg",
      comment:
        "Worknest Connect brought structure and creativity together in a way that really suited our business. They understood our challenges, proposed practical solutions, and executed everything with precision. Their professionalism truly stands out in the Qatar market.",
    },
    {
      name: "Ms. Rina Joseph",
      company: "Founder – BloomCare Home Nursing Services, Doha, Qatar",
      rating: 5,
      img: "/Ms Rina Joseph.jpg",
      comment:
        "We worked with Worknest Connect for our branding, website, and ongoing digital promotions. Their team was supportive from day one and guided us through each decision. The results helped us build credibility and attract more clients in a short time.",
    },
  ];

  // Auto-slide every 5 seconds if not hovered
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, reviews.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  // Get 3 consecutive reviews for desktop slider view
  const getVisibleReviews = () => {
    const list = [];
    for (let i = 0; i < 3; i++) {
      list.push(reviews[(currentIndex + i) % reviews.length]);
    }
    return list;
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#faf9f6] relative overflow-hidden">
      {/* Background Subtle Watermark (Matching reference image) */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none overflow-hidden select-none opacity-[0.04]">
        <svg viewBox="0 0 400 400" className="w-full h-full scale-125 translate-x-20">
          <path
            d="M200 40C110 40 40 110 40 200C40 290 110 360 200 360C290 360 360 290 360 200"
            stroke="#111827"
            strokeWidth="48"
            fill="none"
          />
        </svg>
      </div>

      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        
        {/* HEADER SECTION (ARTISANS REFERENCE STYLE) */}
        <ScrollReveal direction="up" className="text-center mb-10 sm:mb-14">
          <span className="text-[11px] sm:text-xs font-extrabold tracking-widest text-[#ea3829] uppercase mb-2.5 block">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight">
            What our clients say
          </h2>
        </ScrollReveal>

        {/* 3-CARD CAROUSEL CONTAINER */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative"
        >
          {/* CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {getVisibleReviews().map((item, index) => (
              <ScrollReveal
                key={index}
                direction={getGridDirection(index, 3)}
                delay={index * 0.08}
                className="h-full"
              >
                <div
                  className="
                    h-full bg-white rounded-2xl sm:rounded-3xl border border-gray-200/80
                    p-6 sm:p-8 md:p-9 shadow-sm hover:shadow-xl
                    transition-all duration-300 flex flex-col justify-between
                    hover:-translate-y-1.5
                  "
                >
                <div>
                  {/* Red/Coral Quotation Mark (Matching Screenshot) */}
                  <div className="text-[#ea3829] text-3xl sm:text-4xl font-serif font-black leading-none mb-5 select-none">
                    “
                  </div>

                  {/* Comment */}
                  <p className="text-gray-600 text-sm sm:text-[14.5px] leading-relaxed mb-6 font-normal">
                    {item.comment}
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover border border-gray-200 shadow-sm shrink-0"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/150/076950/ffffff?text=Client";
                      }}
                    />
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-[#111827] text-sm sm:text-base leading-snug truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500 font-medium truncate mt-0.5">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  {/* 5 Stars */}
                  <div className="flex text-amber-400 gap-0.5 shrink-0 ml-2">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* NAVIGATION CONTROLS (ARROWS & INDICATORS) */}
          <div className="flex items-center justify-center gap-4 mt-8 sm:mt-10">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md hover:bg-[#ea3829] hover:text-white hover:border-[#ea3829] text-gray-700 flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-1.5">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx
                      ? "w-6 bg-[#ea3829]"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md hover:bg-[#ea3829] hover:text-white hover:border-[#ea3829] text-gray-700 flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
