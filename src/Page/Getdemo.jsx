import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  Check,
  CalendarCheck,
  X,
  Phone,
  Mail,
  Globe,
} from "lucide-react";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import Footer from "../Component/Footer";
import axios from "axios";
import ContactSection from "../Component/GetDemoComponent";
import TransformBussnation from "../Component/TransformBussnation";
import { Link } from "react-router-dom";
import ScrollReveal from "../Component/ScrollReveal";
const DemoPage = () => {
  const api_url = import.meta.env.VITE_API_URL;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = await axios.post(`${api_url}/api/demo`, formData);
      console.log(data);
      toast.success("Form data saved successfully");
      setIsModalOpen(false);
      setFormData({
        name: "",
        email: "",
        mobile: "",
        message: "",
      });
    } catch (error) {
      toast.error("Failed to submit form. Please try again." +error);
    } finally {
      setIsLoading(false);
    }
  };
  const bubbles = [
    { size: 8, x: 10, y: 20, delay: 0 },
    { size: 12, x: 80, y: 50, delay: 1 },
    { size: 6, x: 40, y: 80, delay: 0.5 },
    { size: 10, x: 70, y: 10, delay: 1.5 },
  ];


  return (
    <div className="main overflow-x-hidden">
      {/* ========================================================
          HERO SECTION - CONTACT US THEME ALIGNED (WORKNEST GREEN)
          Rich forest & emerald green background, max-w-[1550px]
         ======================================================== */}
      <header className="relative w-full min-h-[68vh] flex items-center bg-gradient-to-b from-[#033025] via-[#043d30] to-[#02281e] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-14 sm:pb-16">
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
              stroke="url(#demoWaveGrad1)"
              strokeWidth="2.5"
              strokeDasharray="6 8"
            />
            <path
              d="M-100 400 C 280 160, 680 490, 980 260 C 1180 110, 1400 330, 1600 190"
              stroke="url(#demoWaveGrad2)"
              strokeWidth="2"
            />
            <path
              d="M-100 530 C 350 320, 720 620, 1120 390 C 1320 290, 1460 430, 1600 350"
              stroke="url(#demoWaveGrad1)"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
            <defs>
              <linearGradient id="demoWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                <stop offset="45%" stopColor="#34d399" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="demoWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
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

        {/* Main Hero Container - Exactly matching Navbar */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: Badge, Heading, Subtext, Buttons & Stats */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              {/* Tag / Badge Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>COMPLETE BUSINESS SOLUTIONS</span>
              </div>

              {/* Display Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.16] mb-4 drop-shadow-sm font-['Manrope']">
                Transform your business with our digital solutions.
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-emerald-50/95 max-w-xl mb-6 leading-relaxed font-light">
                From custom web & app development to AI automation and performance marketing, explore how our Doha-based specialists deliver real growth. Book a personalized, one-on-one walkthrough today.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 rounded-lg bg-white text-[#065f46] font-bold text-xs sm:text-sm shadow-xl hover:bg-emerald-50 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#065f46]" />
                  <span>Request Free Demo</span>
                </button>

                <a
                  href="https://wa.me/97431171127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-lg border-2 border-white text-white font-bold text-xs sm:text-sm hover:bg-white/15 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Talk on WhatsApp</span>
                </a>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-white/15 max-w-lg">
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">40+</div>
                  <div className="text-[11px] sm:text-xs text-emerald-100/80 font-medium mt-0.5">Projects Completed</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">99%</div>
                  <div className="text-[11px] sm:text-xs text-emerald-100/80 font-medium mt-0.5">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">50+</div>
                  <div className="text-[11px] sm:text-xs text-emerald-100/80 font-medium mt-0.5">Team Experts</div>
                </div>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: White Floating "Why Book a Demo?" Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full">
              <div className="bg-white rounded-xl p-5 sm:p-6 shadow-xl border border-white/40 text-gray-800 transition-transform duration-300 hover:shadow-black/20">
                <div className="mb-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] mb-1">
                    Why Book a Demo?
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-medium">
                    Tailored demonstration with actionable insights for your business.
                  </p>
                </div>

                {/* 4 Benefits from Reference Image */}
                <div className="space-y-2.5 mb-5">
                  {[
                    {
                      title: "No obligation, no pressure",
                      desc: "Explore our solutions at your own pace without any commitments.",
                    },
                    {
                      title: "Personalized walkthrough",
                      desc: "Tailored demonstration based on your specific business needs.",
                    },
                    {
                      title: "Clear explanation of features & benefits",
                      desc: "Understand exactly how our solutions can transform your business.",
                    },
                    {
                      title: "Practical insights for your business",
                      desc: "Get actionable recommendations for your unique challenges.",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-lg bg-gray-50/80 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/40 transition-all duration-200"
                    >
                      <div className="w-4 h-4 rounded-md bg-[#076950] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs sm:text-sm text-gray-900 leading-snug">
                          {item.title}
                        </div>
                        <div className="text-[11px] sm:text-xs text-gray-500 leading-relaxed mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Schedule Consultation Button */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full bg-[#064e3b] hover:bg-[#04382b] text-white py-3 rounded-lg font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                >
                  <CalendarCheck className="w-4 h-4 text-emerald-300" />
                  <span>Schedule Consultation</span>
                </button>

                {/* Quick Contact Footer */}
                <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <a
                    href="tel:+97431171127"
                    className="hover:text-[#076950] font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#076950]" />
                    <span>+974 3117 1127</span>
                  </a>
                  <a
                    href="mailto:info@worknestconnect.com"
                    className="hover:text-[#076950] font-medium flex items-center gap-1.5 transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#076950]" />
                    <span>info@worknestconnect.com</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </header>
<ContactSection/>


      {/* CTA Section */}
      <TransformBussnation />

      {/* Footer */}
      <Footer />

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-[#0f172a] rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-fade-in border border-gray-800">
            <div className="bg-gradient-to-r from-[#076950] to-[#054d3b] text-white p-5 sm:p-6 rounded-t-xl flex justify-between items-center">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">Request a Live Demo</h2>
                <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
                  Our Doha team will prepare a tailored walkthrough.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-white hover:text-emerald-200 transition duration-300 p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-5 text-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-200 text-sm font-medium mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900/80 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950] transition duration-200 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-200 text-sm font-medium mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900/80 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950] transition duration-200 text-sm"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-200 text-sm font-medium mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      placeholder="+974 ..."
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900/80 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950] transition duration-200 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-200 text-sm font-medium mb-1.5">
                      Message / Requirement
                    </label>
                    <input
                      type="text"
                      name="message"
                      placeholder="Brief details about your project"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900/80 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950] transition duration-200 text-sm"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#064e3b] hover:bg-[#04382b] text-white py-3.5 rounded-lg font-bold text-base transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 relative overflow-hidden cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <div className="absolute top-0 left-0 w-6 h-6 border-3 border-transparent border-t-emerald-200 rounded-full animate-spin" style={{animationDuration: '0.8s'}}></div>
                        </div>
                        <span className="animate-pulse">Sending your request...</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
                    </>
                  ) : (
                    "Submit Request"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default DemoPage;
