import { useState } from "react";
import Footer from "../Component/Footer";
import { toast } from "react-toastify";
import OfficeLocation from "../Component/OfficeLocation";
import ContactFAQ from "../Component/ContactFAQ";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowRight,
  FaPlay,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import ScrollReveal from "../Component/ScrollReveal";

export default function ContactHeader() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    company: "",
    service: "",
    message: "",
  });

  const api_url = import.meta.env.VITE_API_URL;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log("Submitting contact enquiry:", formData);

    try {
      const response = await axios.post(
        `${api_url}/api/contact/contact`,
        formData
      );

      console.log(response);
      toast.success("Thank you! Your enquiry has been received. Our team in Doha will get back to you shortly.");

      setFormData({
        name: "",
        email: "",
        mobile: "",
        company: "",
        service: "",
        message: "",
      });
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Something went wrong. Please try again.";
      console.log(error);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="main">
      {/* ========================================================
          HERO SECTION - ARTISANS INSPIRATION THEME (WORKNEST GREEN)
          Rich forest & emerald green background matching the brand
         ======================================================== */}
      <header className="relative w-full min-h-[80vh] flex items-center bg-gradient-to-b from-[#033025] via-[#043d30] to-[#02281e] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20">
        {/* 1. PRECISION DIGITAL GRID WITH RADIAL VIGNETTE (NO CIRCLES) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_50%,transparent_100%)] pointer-events-none select-none" />

        {/* 2. DYNAMIC DIGITAL FLOWING FIBER WAVES */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-25">
          <svg
            viewBox="0 0 1440 650"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover scale-105"
          >
            <path
              d="M-100 480 C 250 220, 550 560, 950 330 C 1150 210, 1380 390, 1600 270"
              stroke="url(#contactWaveGrad1)"
              strokeWidth="2.5"
              strokeDasharray="6 8"
            />
            <path
              d="M-100 400 C 280 160, 680 490, 980 260 C 1180 110, 1400 330, 1600 190"
              stroke="url(#contactWaveGrad2)"
              strokeWidth="2"
            />
            <path
              d="M-100 530 C 350 320, 720 620, 1120 390 C 1320 290, 1460 430, 1600 350"
              stroke="url(#contactWaveGrad1)"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
            <defs>
              <linearGradient id="contactWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                <stop offset="45%" stopColor="#34d399" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="contactWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#047857" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 3. MULTI-LAYERED AURORA GLOWS */}
        <div className="absolute top-1/6 left-6 w-[520px] h-[520px] bg-emerald-400/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-6 right-10 w-[580px] h-[580px] bg-teal-400/12 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-emerald-600/10 rounded-full blur-[110px] pointer-events-none" />

        {/* 4. TECH CROSSHAIR ACCENTS */}
        <span className="absolute top-36 left-12 text-emerald-400/30 font-mono text-sm hidden md:inline select-none pointer-events-none">+</span>
        <span className="absolute top-44 right-20 text-emerald-400/30 font-mono text-sm hidden lg:inline select-none pointer-events-none">+</span>
        <span className="absolute bottom-24 left-1/4 text-emerald-400/20 font-mono text-xs select-none pointer-events-none">+</span>

        {/* Main Hero Container */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* LEFT COLUMN: Badge, Heading, Subtext & Action Buttons */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              {/* Tag / Badge Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>A GOOD PROJECT STARTS WITH A CONVERSATION</span>
              </div>

              {/* Display Heading (Matching Project.jsx Typography & Font Size) */}
              <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
                Let&apos;s talk about <br className="hidden sm:inline" />
                your project.
              </h1>

              {/* Subtitle / Paragraph */}
              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-8 leading-relaxed font-light">
                Tell us what your business needs. We can discuss the scope, answer your
                questions and prepare a proposal. Prefer a quick conversation? Call or
                WhatsApp our team in Doha.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-[#065f46] font-bold text-sm sm:text-base shadow-xl hover:bg-emerald-50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Send an enquiry
                </a>

                <a
                  href="https://wa.me/97431171127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-white text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:scale-105 transition-all duration-300"
                >
                  Talk on WhatsApp
                </a>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: White Floating Contact Info Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full">
              <div className="bg-white rounded-3xl sm:rounded-[2.2rem] p-5 sm:p-7 shadow-2xl border border-white/40 text-gray-800 transition-transform duration-300 hover:shadow-black/20">
                <div className="flex flex-col divide-y divide-gray-100">
                  
                  {/* Row 1: Prefer to Call? */}
                  <a
                    href="tel:+97431171127"
                    className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl hover:bg-emerald-50/70 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#076950] flex items-center justify-center shrink-0 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300 shadow-sm">
                        <FaPhone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-gray-400">
                          PREFER TO CALL?
                        </span>
                        <span className="block text-sm sm:text-base font-bold text-gray-900 group-hover:text-[#076950] transition-colors truncate">
                          +974 3117 1127 / +974 3117 5511
                        </span>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0 ml-2 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300">
                      <FaArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </a>

                  {/* Row 2: Start With a Message (WhatsApp) */}
                  <a
                    href="https://wa.me/97431171127"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl hover:bg-emerald-50/70 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <FaWhatsapp className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-gray-400">
                          START WITH A MESSAGE
                        </span>
                        <span className="block text-sm sm:text-base font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                          Talk on WhatsApp
                        </span>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0 ml-2 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                      <FaArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </a>

                  {/* Row 3: Or Email Us */}
                  <a
                    href="mailto:info@worknestconnect.com"
                    className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl hover:bg-emerald-50/70 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#076950] flex items-center justify-center shrink-0 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300 shadow-sm">
                        <FaEnvelope className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-gray-400">
                          OR EMAIL US
                        </span>
                        <span className="block text-sm sm:text-base font-bold text-gray-900 group-hover:text-[#076950] transition-colors truncate">
                          info@worknestconnect.com
                        </span>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0 ml-2 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300">
                      <FaArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </a>

                  {/* Row 4: Find Our Office */}
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=4th+Floor,+Office+405,+Room+09,+Central+Complex,+Near+Doha+Municipality,+B+Ring+Rd,+Doha,+Qatar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl hover:bg-emerald-50/70 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#076950] flex items-center justify-center shrink-0 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300 shadow-sm">
                        <FaMapMarkerAlt className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-gray-400">
                          FIND OUR OFFICE
                        </span>
                        <span className="block text-xs sm:text-[13px] font-bold text-gray-900 group-hover:text-[#076950] transition-colors leading-snug line-clamp-2">
                          Building 08, Central Complex, B Ring Rd, Doha, Qatar
                        </span>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0 ml-2 group-hover:bg-[#076950] group-hover:text-white transition-all duration-300">
                      <FaArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </a>

                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </header>

      {/* ========================================================
          ENQUIRY / PROJECT BRIEF SECTION (ARTISANS INSPIRED)
          Clean 2-column layout matching reference design
         ======================================================== */}
      <section
        className="py-16 sm:py-20 lg:py-24 bg-[#faf9f6]/80 relative overflow-hidden border-t border-gray-100"
        id="contact"
      >
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
            
            {/* LEFT COLUMN: Steps & Guidance */}
            <ScrollReveal direction="left" className="lg:col-span-5">
              {/* Eyebrow tag */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#076950] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#076950]"></span>
                <span>SEND AN ENQUIRY</span>
              </div>

              {/* Section Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight leading-[1.15] mb-4">
                What can we help you with?
              </h2>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 leading-relaxed font-light">
                A few details are enough to start the conversation. You don&apos;t need a finished brief.
              </p>

              {/* 3 Numbered Steps Cards */}
              <div className="space-y-4 sm:space-y-5 mb-8">
                {/* Step 1 */}
                <div className="flex items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#076950] flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-100">
                    01
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">
                      Tell us what you need
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      The service, your business and any deadline you have in mind.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#076950] flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-100">
                    02
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">
                      We discuss the scope
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Our team in Doha gets in touch to understand your requirements.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#076950] flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-100">
                    03
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">
                      You receive a proposal
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Scope, price and timeline are agreed with you before any work starts.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom WhatsApp / Expert Link */}
              <div className="pt-2">
                <a
                  href="https://wa.me/97431171127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm sm:text-base font-semibold text-gray-900 hover:text-[#076950] group transition-colors underline underline-offset-4 decoration-gray-300 hover:decoration-[#076950]"
                >
                  <span>Need help shaping your brief? Talk to an expert</span>
                  <span className="w-7 h-7 rounded-full bg-[#076950] text-white flex items-center justify-center text-xs group-hover:translate-x-1 transition-transform">
                    <FaArrowRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: Project Enquiry Form Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-7 w-full">
              <div className="bg-white rounded-xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-lg border border-gray-100">
                <div className="mb-8">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mb-2">
                    Tell us about your project
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500">
                    One contact method is enough to get started.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Row 1: Full Name & Email Address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#f8faf9] focus:bg-white border border-gray-200 focus:border-[#076950] focus:ring-2 focus:ring-[#076950]/10 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-400 outline-none transition-all duration-200"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#f8faf9] focus:bg-white border border-gray-200 focus:border-[#076950] focus:ring-2 focus:ring-[#076950]/10 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-400 outline-none transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone No & Company (optional) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <input
                        type="tel"
                        name="mobile"
                        required
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="Phone No"
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#f8faf9] focus:bg-white border border-gray-200 focus:border-[#076950] focus:ring-2 focus:ring-[#076950]/10 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-400 outline-none transition-all duration-200"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company (optional)"
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#f8faf9] focus:bg-white border border-gray-200 focus:border-[#076950] focus:ring-2 focus:ring-[#076950]/10 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-400 outline-none transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Row 3: Service required */}
                  <div>
                    <select
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#f8faf9] focus:bg-white border border-gray-200 focus:border-[#076950] focus:ring-2 focus:ring-[#076950]/10 rounded-lg text-gray-900 text-sm sm:text-base outline-none transition-all duration-200 cursor-pointer"
                    >
                      <option value="">Service required</option>
                      <option value="Web Development & App Development">
                        Web Development & App Development
                      </option>
                      <option value="Digital Marketing">
                        Digital Marketing
                      </option>
                      <option value="Graphic Designing">
                        Graphic Designing
                      </option>
                      <option value="AI & IT Development">
                        AI & IT Development
                      </option>
                      <option value="Business Consultancy">
                        Business Consultancy
                      </option>
                      <option value="Branding & Creative Design">
                        Branding & Creative Design
                      </option>
                      <option value="Custom Software Solutions">
                        Custom Software Solutions
                      </option>
                    </select>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Message"
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#f8faf9] focus:bg-white border border-gray-200 focus:border-[#076950] focus:ring-2 focus:ring-[#076950]/10 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-400 outline-none transition-all duration-200 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 sm:px-10 py-3.5 rounded-lg bg-[#064e3b] hover:bg-[#04382b] text-white font-bold text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        "Send Project Enquiry"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Office Location & Google Map Section (Doha, Qatar) */}
      <OfficeLocation />

      {/* Good Questions / FAQ Section (Artisans Inspired) */}
      <ContactFAQ />

      <Footer />

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}
