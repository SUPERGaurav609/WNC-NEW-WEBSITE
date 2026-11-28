// components/Footer.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import axios from "axios";
import { toast } from "react-toastify";
import ScrollReveal from "./ScrollReveal";

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const api_url = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim() || !formData.subject.trim() || !formData.message.trim()) {
      toast.error("Please fill in Name, Email, Phone, Service and Message.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        company: "Website Visitor",
        service: formData.subject.trim(),
        message: formData.message.trim(),
      };

      await axios.post(`${api_url || "http://localhost:3000"}/api/contact/contact`, payload);

      toast.success("Thank you! Your message has been sent to our Doha team.");
      setFormData({
        name: "",
        email: "",
        mobile: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      const errMsg =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Something went wrong. Please WhatsApp or call us directly.";
      toast.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    { name: "Web & App Development", link: "/services/Website_and_App_Development" },
    { name: "Digital Marketing", link: "/services/Digital_Marketing" },
    { name: "Graphic Designing", link: "/services/Graphic_designing_services" },
    { name: "IT & AI Solutions", link: "/services/IT_&_AI_Solutions" },
    { name: "Business Consulting", link: "/services/Business_Consultings" },
    { name: "E-Commerce Development", link: "/Project" },
    { name: "SEO & Social Media Ads", link: "/services/Digital_Marketing" },
  ];

  const quickLinks = [
    { name: "Home", link: "/" },
    { name: "Company", link: "/about" },
    { name: "Services", link: "/services" },
    { name: "Works", link: "/Project" },
    { name: "Blogs", link: "/blog" },
    { name: "Careers", link: "/Careers" },
    { name: "Get Demo", link: "/GetDemo" },
    { name: "Contact", link: "/contact" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebookF className="w-3.5 h-3.5" />,
      link: "https://www.facebook.com/share/1FYPKKECea/",
    },
    {
      name: "Instagram",
      icon: <FaInstagram className="w-3.5 h-3.5" />,
      link: "https://www.instagram.com/worknestconnect",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn className="w-3.5 h-3.5" />,
      link: "https://www.linkedin.com/company/worknestconnect",
    },
    {
      name: "X (Twitter)",
      icon: <FaXTwitter className="w-3.5 h-3.5" />,
      link: "https://www.x.com/Worknestconnect",
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp className="w-3.5 h-3.5" />,
      link: "https://wa.me/97431171127",
    },
    {
      name: "YouTube",
      icon: <FaYoutube className="w-3.5 h-3.5" />,
      link: "https://www.youtube.com/@worknestconnect",
    },
  ];

  return (
    <footer className="relative bg-[#021f17] text-white overflow-hidden pt-24 sm:pt-28 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 border-t border-emerald-900/50">
      {/* ========================================================
          BACKGROUND TEXTURE (Diagonal Stripes & Ambient Glows)
         ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Modern Diagonal Tech Stripes Pattern matching Artisans */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              #ffffff 0,
              #ffffff 1px,
              transparent 0,
              transparent 36px
            )`,
          }}
        ></div>

        {/* Soft Ambient Aurora Spotlights */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-[140px]"></div>
        <div className="absolute -bottom-32 left-1/3 w-[600px] h-[300px] bg-teal-500/10 rounded-full blur-[130px]"></div>

        {/* Giant Subtle Watermark 'W.' in Bottom Left (like Artisans 'a.') */}
        <div className="absolute -bottom-16 -left-6 text-[220px] sm:text-[280px] font-black text-white/[0.025] select-none pointer-events-none leading-none tracking-tighter">
          W.
        </div>
      </div>

      {/* Main Container - Exactly matching Navbar */}
      <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-14 pb-16 sm:pb-20 lg:pb-24 border-b border-white/10">
          
          {/* ====================================================
              COLUMN 1 (Left): White Callout Card + Social Pills
             ==================================================== */}
          <ScrollReveal direction="left" margin="0px" className="lg:col-span-4 flex flex-col justify-between">
            {/* White Callout Card */}
            <div className="bg-white text-gray-900 rounded-2xl sm:rounded-3xl p-7 sm:p-9 lg:p-10 shadow-2xl relative group transition-all duration-300 hover:shadow-emerald-950/40 border border-white text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5 mb-6 sm:mb-10">
                <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-gray-900 leading-[1.18] tracking-tight">
                  Let&apos;s build <br className="hidden sm:inline" />
                  tomorrow, <br className="hidden sm:inline" />
                  today.
                </h3>
                <Link
                  to="/contact"
                  className="w-14 h-14 rounded-full bg-[#076950] text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 group-hover:bg-[#054d3b] transition-all duration-300"
                  aria-label="Contact Worknest"
                >
                  <FaArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-sm sm:text-base font-bold text-gray-800">
                Wanna be starting something?
              </p>
            </div>

            {/* Social Media Pill Buttons */}
            <div className="mt-8 sm:mt-10 flex justify-center sm:justify-start">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3">
                {socialLinks.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#076950] border border-white/15 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110 hover:shadow-lg"
                    aria-label={item.name}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* ====================================================
              COLUMN 2: Services
             ==================================================== */}
          <ScrollReveal direction="up" delay={0.08} margin="0px" className="lg:col-span-2 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">
                Services
              </h4>
            </div>
            <ul className="space-y-3.5 text-gray-300 text-xs sm:text-sm">
              {services.map((service, idx) => (
                <li key={idx}>
                  <Link
                    to={service.link}
                    className="hover:text-emerald-300 transition-colors duration-200 block py-0.5"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* ====================================================
              COLUMN 3: Quick Links
             ==================================================== */}
          <ScrollReveal direction="up" delay={0.14} margin="0px" className="lg:col-span-2 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">
                Quick Links
              </h4>
            </div>
            <ul className="space-y-3.5 text-gray-300 text-xs sm:text-sm">
              {quickLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.link}
                    className="hover:text-emerald-300 transition-colors duration-200 block py-0.5"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* ====================================================
              COLUMN 4: Contact Us + Mini Direct Enquiry Form
             ==================================================== */}
          <ScrollReveal direction="right" delay={0.16} margin="0px" className="lg:col-span-4 flex flex-col text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <h4 className="text-base sm:text-lg font-bold text-white tracking-wide">
                Contact Us
              </h4>
            </div>

            {/* Direct Contact Meta */}
            <div className="space-y-2 text-xs sm:text-sm text-gray-300 mb-6">
              <p>
                <a
                  href="tel:+97431171127"
                  className="hover:text-emerald-300 transition-colors font-medium"
                >
                  +974 3117 1127
                </a>
                <span className="mx-2 text-gray-500">|</span>
                <a
                  href="tel:+97431175511"
                  className="hover:text-emerald-300 transition-colors font-medium"
                >
                  +974 3117 5511
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@worknestconnect.com"
                  className="hover:text-emerald-300 transition-colors"
                >
                  info@worknestconnect.com
                </a>
              </p>
              <p className="text-gray-400 text-[11px] sm:text-xs leading-relaxed max-w-sm mx-auto sm:mx-0">
                4th Floor, Central Complex, Near Doha Municipality, B Ring Rd, Doha, Qatar
              </p>
            </div>

            {/* Interactive Mini Contact Form (Artisans-style) */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name *"
                  required
                  className="w-full bg-white/5 border border-white/15 focus:border-emerald-400 focus:bg-white/10 text-white placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition-all outline-none"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address *"
                  required
                  className="w-full bg-white/5 border border-white/15 focus:border-emerald-400 focus:bg-white/10 text-white placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition-all outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Phone No *"
                  required
                  className="w-full bg-white/5 border border-white/15 focus:border-emerald-400 focus:bg-white/10 text-white placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition-all outline-none"
                />
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#03281e] sm:bg-white/5 border border-white/15 focus:border-emerald-400 focus:bg-[#03281e] text-white text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition-all outline-none cursor-pointer"
                >
                  <option value="" className="bg-[#03231b] text-gray-400">
                    Select Service *
                  </option>
                  <option value="Web Development & App Development" className="bg-[#03231b] text-white">
                    Web Development & App Development
                  </option>
                  <option value="Digital Marketing" className="bg-[#03231b] text-white">
                    Digital Marketing
                  </option>
                  <option value="Graphic Designing" className="bg-[#03231b] text-white">
                    Graphic Designing
                  </option>
                  <option value="AI & IT Development" className="bg-[#03231b] text-white">
                    AI & IT Development
                  </option>
                  <option value="Business Consultancy" className="bg-[#03231b] text-white">
                    Business Consultancy
                  </option>
                  <option value="Other Services" className="bg-[#03231b] text-white">
                    Other Services
                  </option>
                </select>
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message *"
                required
                rows="3"
                className="w-full bg-white/5 border border-white/15 focus:border-emerald-400 focus:bg-white/10 text-white placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition-all outline-none resize-none"
              ></textarea>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-7 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </ScrollReveal>

        </div>

        {/* ========================================================
            FOOTER BOTTOM BAR
           ======================================================== */}
        <ScrollReveal direction="up" margin="0px" className="pt-8 sm:pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} WorknestConnect. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-gray-400 text-[11px] sm:text-xs">
            <Link to="/contact" className="hover:text-emerald-300 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-emerald-300 transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <span className="text-emerald-400 font-medium">#TeamWorknestConnect</span>
          </div>
        </ScrollReveal>

      </div>
    </footer>
  );
};

export default Footer;
