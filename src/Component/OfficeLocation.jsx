import { FaArrowRight } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

export default function OfficeLocation() {
  // Exact GPS Coordinates for Central Complex, Near Doha Municipality, B Ring Rd, Doha, Qatar
  const latitude = "25.274368";
  const longitude = "51.534246";
  const mapQueryUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&hl=en&z=16&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-center">
          
          {/* LEFT COLUMN: Office Details */}
          <ScrollReveal direction="left" className="lg:col-span-5 text-left">
            {/* Eyebrow Tag */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#076950] mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#076950]"></span>
              <span>VISIT US</span>
            </div>

            {/* Display Heading */}
            <h2
              style={{ fontFamily: "'Roboto', 'Roboto Variable', sans-serif" }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0f172a] tracking-tight leading-snug mb-4 font-roboto"
            >
              Find our office <br className="hidden sm:inline" />
              in Doha.
            </h2>

            {/* Address */}
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal mb-8 max-w-md">
              4th Floor, Office 405, Room 09, Central Complex, Near Doha
              Municipality, B Ring Rd, Doha, Qatar
            </p>

            {/* Info Table / List with Dividers */}
            <div className="border-t border-gray-200/80 divide-y divide-gray-200/80 mb-8 max-w-md">
              {/* Phone Row */}
              <div className="py-4 flex items-center justify-between text-sm sm:text-base">
                <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-gray-400">
                  PHONE
                </span>
                <a
                  href="tel:+97431171127"
                  className="font-bold text-gray-900 hover:text-[#076950] transition-colors"
                >
                  +974 3117 1127
                </a>
              </div>

              {/* WhatsApp Row */}
              <div className="py-4 flex items-center justify-between text-sm sm:text-base">
                <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-gray-400">
                  WHATSAPP
                </span>
                <a
                  href="https://wa.me/97431171127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-gray-900 hover:text-[#076950] transition-colors"
                >
                  Message our team
                </a>
              </div>

              {/* Email Row */}
              <div className="py-4 flex items-center justify-between text-sm sm:text-base">
                <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-gray-400">
                  EMAIL
                </span>
                <a
                  href="mailto:info@worknestconnect.com"
                  className="font-bold text-gray-900 hover:text-[#076950] transition-colors"
                >
                  info@worknestconnect.com
                </a>
              </div>
            </div>

            {/* Get Directions Button */}
            <div className="pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3.5 px-7 py-3.5 rounded-lg bg-[#0b132b] hover:bg-[#076950] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Get directions</span>
                <span className="w-7 h-7 rounded-lg bg-[#076950] group-hover:bg-white text-white group-hover:text-[#076950] flex items-center justify-center text-xs transition-colors">
                  <FaArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            </div>
          </ScrollReveal>

          {/* RIGHT COLUMN: Google Map Card */}
          <ScrollReveal direction="right" delay={0.1} className="lg:col-span-7 w-full">
            <div className="w-full h-[380px] sm:h-[440px] lg:h-[480px] rounded-xl overflow-hidden shadow-lg border border-gray-200/80 bg-gray-100 relative group">
              <iframe
                title="Worknest Connect Office Location in Doha"
                src={mapQueryUrl}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              {/* Floating Location Card Overlay */}
              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-lg border border-gray-200/80 flex items-center gap-3 transition-all duration-300 pointer-events-auto">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#076950] flex items-center justify-center text-lg shadow-sm shrink-0">
                  📍
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 tracking-wide">
                    WorknestConnect
                  </h4>
                  <p className="text-[11px] sm:text-xs text-gray-500 font-medium">
                    Central Complex, B Ring Rd, Doha
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
