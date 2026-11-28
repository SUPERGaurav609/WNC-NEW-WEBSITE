import axios from "axios";
import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import ScrollReveal from "./ScrollReveal";

function TransformBussnation() {
  const api_url = import.meta.env.VITE_API_URL;

  const [model, setModel] = useState(false);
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
      await axios.post(`${api_url}/api/demo`, formData);
      toast.success("Request sent successfully! Our team will contact you shortly.");
      setModel(false);
      setFormData({
        name: "",
        message: "",
        email: "",
        mobile: "",
      });
    } catch {
      toast.error("Failed to submit. Please try again or WhatsApp us directly.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {/* ========================================================
          CALL TO ACTION (CTA) SECTION - WORKNEST GREEN THEME (COMPACT)
         ======================================================== */}
      <section className="py-10 sm:py-12 md:py-14 bg-gradient-to-br from-[#076950] via-[#054d3b] to-[#023629] text-white relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-black/25 rounded-full blur-3xl"></div>
        </div>

        <ScrollReveal direction="up" className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 text-center relative z-10">
          
          {/* Top Badge with Pulsing Dot */}
          <div className="inline-flex items-center gap-1.5 text-emerald-300 text-[10.5px] sm:text-xs font-extrabold tracking-widest uppercase mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
            <span>START WITH A CONVERSATION</span>
          </div>

          {/* Main Headline (Chota Text) */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-2.5">
            Ready to Transform Your Business?
          </h2>

          {/* Subtitle (Chota Text) */}
          <p className="text-xs sm:text-sm md:text-base text-emerald-100/90 max-w-xl mx-auto leading-relaxed mb-6 font-normal">
            Let&apos;s build something extraordinary together and turn your vision into a powerful reality.
          </p>

          {/* 3 Action Pill Buttons (Compact & Sleek) */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Button 1: Request a proposal (Triggers Modal) */}
            <button
              type="button"
              onClick={() => setModel(true)}
              className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-white text-[#065f46] font-extrabold text-xs sm:text-sm shadow-md hover:bg-emerald-50 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              Request a proposal
            </button>

            {/* Button 2: Talk on WhatsApp */}
            <a
              href="https://wa.me/97431171127"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full border-2 border-white text-white font-extrabold text-xs sm:text-sm hover:bg-white/15 hover:scale-105 transition-all duration-300"
            >
              Talk on WhatsApp
            </a>

            {/* Button 3: Call +974 3117 1127 */}
            <a
              href="tel:+97431171127"
              className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full border-2 border-white text-white font-extrabold text-xs sm:text-sm hover:bg-white/15 hover:scale-105 transition-all duration-300"
            >
              Call +974 3117 1127
            </a>
          </div>

          {/* Location / Note at Bottom */}
          <p className="text-[11px] sm:text-xs text-emerald-200/70 font-medium mt-6 sm:mt-8 tracking-wide">
            Based in Doha, Qatar · Worknest Connect · Established 2024
          </p>
        </ScrollReveal>
      </section>

      {/* ========================================================
          REQUEST A PROPOSAL / DEMO MODAL
         ======================================================== */}
      {model && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100 relative">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#076950] to-[#044a38] text-white p-6 flex justify-between items-center">
              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-emerald-200">Get In Touch</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">Request a Proposal</h3>
              </div>
              <button
                type="button"
                onClick={() => setModel(false)}
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            {/* Modal Form */}
            <div className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="name@company.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950]"
                  />
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Phone / Mobile
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    placeholder="+974 ..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Brief Project Details
                  </label>
                  <textarea
                    rows={3}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Tell us what your business needs..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#076950] focus:ring-1 focus:ring-[#076950]"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#076950] hover:bg-[#055a44] text-white py-3.5 rounded-xl font-bold text-base transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer mt-2"
                >
                  {isLoading ? "Submitting..." : "Send Proposal Request"}
                </button>
              </form>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default TransformBussnation;
