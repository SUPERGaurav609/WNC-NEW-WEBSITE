import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPhone,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaTiktok,
  FaEnvelope,
  FaArrowRight,
  FaTimes,
} from "react-icons/fa";

export default function SidebarText() {
  const [showMore, setShowMore] = useState(false);

  const phone = "+974 3117 1127";
  const whatsappUrl = "https://wa.me/97431171127";

  const socialLinks = [
    {
      name: "Instagram",
      icon: <FaInstagram className="text-lg text-white" />,
      link: "https://www.instagram.com/worknestconnect/",
      bg: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
    },
    {
      name: "Facebook",
      icon: <FaFacebookF className="text-lg text-white" />,
      link: "https://www.facebook.com/share/1FYPKKECea/",
      bg: "bg-[#1877f2]",
    },
    {
      name: "Twitter",
      icon: <FaTwitter className="text-lg text-white" />,
      link: "https://www.x.com/Worknestconnect",
      bg: "bg-black",
    },
    {
      name: "TikTok",
      icon: <FaTiktok className="text-lg text-white" />,
      link: "https://www.tiktok.com/@worknestconnect?lang=en",
      bg: "bg-[#010101]",
    },
    {
      name: "Email Us",
      icon: <FaEnvelope className="text-lg text-white" />,
      link: "mailto:info@worknestconnect.com",
      bg: "bg-[#076950]",
    },
  ];

  return (
    <>
      {/* ========================================================
          STICKY EDGE CONTACT DOCK (ARTISANS REFERENCE STYLE)
          Attached flat to right viewport edge ("chipka hua", not round)
         ======================================================== */}
      <aside
        aria-label="Quick Contact Dock"
        className="
          fixed right-0 top-1/2 -translate-y-1/2
          z-50 flex items-center select-none
        "
      >
        {/* EXPANDABLE SOCIAL DRAWER (SLIDES OUT TO THE LEFT) */}
        <div
          className={`
            transition-all duration-300 ease-in-out flex flex-col gap-1.5 mr-2
            ${
              showMore
                ? "opacity-100 translate-x-0 pointer-events-auto"
                : "opacity-0 translate-x-4 pointer-events-none"
            }
          `}
        >
          {socialLinks.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className={`
                group relative flex items-center justify-center
                w-10 h-10 rounded-xl shadow-lg ${item.bg}
                hover:scale-110 hover:shadow-xl transition-all duration-200
              `}
            >
              {item.icon}
              {/* Tooltip on hover */}
              <span
                className="
                  absolute right-full mr-2 px-2.5 py-1
                  bg-gray-900 text-white text-[11px] font-semibold
                  rounded-md shadow-md whitespace-nowrap
                  opacity-0 group-hover:opacity-100 pointer-events-none
                  transition-opacity duration-200
                "
              >
                {item.name}
              </span>
            </a>
          ))}
        </div>

        {/* MAIN STICKY BAR (CHIPKA HUA RIGHT EDGE TAB) */}
        <div
          className="
            flex flex-col shadow-2xl rounded-l-2xl overflow-hidden
            border-l border-y border-white/20 divide-y divide-white/10
          "
        >
          {/* 1. TOP BLOCK: BLACK WITH ARROW (TOGGLES SOCIALS OR LINKS TO CONTACT) */}
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            aria-label="Toggle more contact options"
            className="
              group relative w-11 sm:w-12 h-11 sm:h-12 bg-black hover:bg-neutral-800
              flex items-center justify-center text-white transition-colors duration-200 cursor-pointer
            "
          >
            {showMore ? (
              <FaTimes className="text-sm transition-transform duration-200" />
            ) : (
              <FaArrowRight className="text-sm transform group-hover:translate-x-0.5 transition-transform duration-200" />
            )}
            {/* Tooltip */}
            <span
              className="
                absolute right-full mr-2.5 px-2.5 py-1
                bg-gray-900/95 text-white text-[11px] font-semibold
                rounded-md shadow-lg whitespace-nowrap
                opacity-0 group-hover:opacity-100 pointer-events-none
                transition-opacity duration-200
              "
            >
              {showMore ? "Close Socials" : "More Socials"}
            </span>
          </button>

          {/* 2. MIDDLE BLOCK: BLUE WITH PHONE ICON */}
          <a
            href={`tel:${phone}`}
            aria-label="Call Worknest Connect"
            className="
              group relative w-11 sm:w-12 h-12 sm:h-14 bg-[#1877f2] hover:bg-blue-600
              flex items-center justify-center text-white transition-colors duration-200
            "
          >
            <FaPhone className="text-base sm:text-lg transform group-hover:scale-110 transition-transform duration-200" />
            {/* Tooltip */}
            <span
              className="
                absolute right-full mr-2.5 px-2.5 py-1
                bg-gray-900/95 text-white text-[11px] font-semibold
                rounded-md shadow-lg whitespace-nowrap
                opacity-0 group-hover:opacity-100 pointer-events-none
                transition-opacity duration-200
              "
            >
              Call: {phone}
            </span>
          </a>

          {/* 3. BOTTOM BLOCK: GREEN WITH WHATSAPP ICON */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="
              group relative w-11 sm:w-12 h-12 sm:h-14 bg-[#25d366] hover:bg-[#20bd5a]
              flex items-center justify-center text-white transition-colors duration-200
            "
          >
            <FaWhatsapp className="text-xl sm:text-2xl transform group-hover:scale-110 transition-transform duration-200" />
            {/* Tooltip */}
            <span
              className="
                absolute right-full mr-2.5 px-2.5 py-1
                bg-gray-900/95 text-white text-[11px] font-semibold
                rounded-md shadow-lg whitespace-nowrap
                opacity-0 group-hover:opacity-100 pointer-events-none
                transition-opacity duration-200
              "
            >
              Chat on WhatsApp
            </span>
          </a>
        </div>
      </aside>
    </>
  );
}
