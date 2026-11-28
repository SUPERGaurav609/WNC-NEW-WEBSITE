import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Search, Phone } from "lucide-react";
import GoogleTranslateButton from "./GoogleTranslate";

export default function Navbar() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openService, setOpenService] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  const serviceTimeoutRef = useRef(null);

  const handleServiceMouseEnter = () => {
    if (serviceTimeoutRef.current) {
      clearTimeout(serviceTimeoutRef.current);
    }
    setOpenService(true);
  };

  const handleServiceMouseLeave = () => {
    serviceTimeoutRef.current = setTimeout(() => {
      setOpenService(false);
    }, 250); // 250ms smooth grace delay
  };

  useEffect(() => {
    return () => {
      if (serviceTimeoutRef.current) clearTimeout(serviceTimeoutRef.current);
    };
  }, []);

  const navigate = useNavigate();
  const location = useLocation();

  // Scroll detection for navbar background transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (openDrawer) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [openDrawer]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showSearch && !event.target.closest(".search-container")) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showSearch]);

  // Search mappings for quick navigation
  const searchMappings = {
    "digital marketing": { path: "/services/Digital_Marketing", category: "Service", title: "Digital Marketing" },
    marketing: { path: "/services/Digital_Marketing", category: "Service", title: "Digital Marketing" },
    seo: { path: "/services/Digital_Marketing", category: "Service", title: "SEO Optimization" },
    "social media": { path: "/services/Digital_Marketing", category: "Service", title: "Social Media Marketing" },
    "graphic design": { path: "/services/Graphic_designing_services", category: "Service", title: "Graphic Design" },
    branding: { path: "/services/Graphic_designing_services", category: "Service", title: "Branding & Identity" },
    "web development": { path: "/services/Website_and_App_Development", category: "Service", title: "Web Development" },
    "app development": { path: "/services/Website_and_App_Development", category: "Service", title: "App Development" },
    "it solutions": { path: "/services/IT_&_AI_Solutions", category: "Service", title: "IT Solutions" },
    "ai solutions": { path: "/services/IT_&_AI_Solutions", category: "Service", title: "AI Solutions" },
    "business consulting": { path: "/services/Business_Consultings", category: "Service", title: "Business Consulting" },
    about: { path: "/about", category: "Page", title: "About Us" },
    projects: { path: "/Project", category: "Page", title: "Our Projects" },
    works: { path: "/Project", category: "Page", title: "Our Works" },
    blog: { path: "/blog", category: "Page", title: "Blogs & Articles" },
    careers: { path: "/Careers", category: "Page", title: "Careers & Hiring" },
    demo: { path: "/GetDemo", category: "Page", title: "Get Demo" },
    contact: { path: "/contact", category: "Page", title: "Contact Us" },
  };

  const handleSearchInput = (value) => {
    setSearchQuery(value);
    if (!value.trim()) {
      setSearchSuggestions([]);
      return;
    }
    const query = value.toLowerCase().trim();
    const matches = [];
    Object.keys(searchMappings).forEach((key) => {
      if (key.includes(query) || query.includes(key)) {
        const item = searchMappings[key];
        if (!matches.find((m) => m.path === item.path && m.title === item.title)) {
          matches.push(item);
        }
      }
    });
    setSearchSuggestions(matches.slice(0, 5));
  };

  const handleSearch = (e, selectedPath = null) => {
    if (e) e.preventDefault();
    if (selectedPath) {
      navigate(selectedPath);
      setSearchQuery("");
      setSearchSuggestions([]);
      setShowSearch(false);
      return;
    }
    if (!searchQuery.trim()) return;
    const query = searchQuery.toLowerCase().trim();
    const matchedRoute = Object.keys(searchMappings).find(
      (key) => query === key || query.includes(key) || key.includes(query)
    );
    if (matchedRoute) {
      navigate(searchMappings[matchedRoute].path);
    } else {
      navigate("/contact");
    }
    setSearchQuery("");
    setSearchSuggestions([]);
    setShowSearch(false);
  };

  const servicesList = [
    { path: "/services/Digital_Marketing", name: "Digital Marketing", desc: "SEO, Meta & Google Ads, Social Growth" },
    { path: "/services/Graphic_designing_services", name: "Graphic Designing", desc: "Logos, Branding, Creative Media" },
    { path: "/services/Website_and_App_Development", name: "Web & App Development", desc: "Custom Websites, Web Apps, Mobile Apps" },
    { path: "/services/IT_&_AI_Solutions", name: "IT & AI Solutions", desc: "ERP, POS, SaaS, Automation & Chatbots" },
    { path: "/services/Business_Consultings", name: "Business Consulting", desc: "Company Setup, PRO & Strategic Advisory" },
  ];

  return (
    <>
      {/* FLOATING ARTISANS-STYLE NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "py-1.5 sm:py-2" : "py-3 sm:py-4"
        } px-4 sm:px-6 lg:px-10 xl:px-16`}
      >
        <nav
          className={`w-full max-w-[1550px] mx-auto rounded-2xl border transition-all duration-300 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 ${
            isScrolled
              ? "bg-[#043d30]/95 backdrop-blur-xl border-white/25 shadow-2xl shadow-black/20"
              : "bg-[#064e3b]/85 backdrop-blur-md border-white/20 shadow-lg shadow-black/10"
          }`}
        >
          {/* BRAND LOGO (Left) */}
          <NavLink
            to="/"
            className="shrink-0 flex items-center group mr-2 sm:mr-3 bg-white px-2 sm:px-2.5 py-1 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            {/* Phone/Mobile view logo (< sm): logo3.png from public folder */}
            <img
              src="/logo3.png"
              alt="Worknest Connect Logo"
              className="block sm:hidden h-7 sm:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            {/* Desktop & Tablet view logo (>= sm): Footer.png */}
            <img
              src="/Footer.png"
              alt="Worknest Connect Logo"
              className="hidden sm:block h-7 sm:h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </NavLink>

          {/* CENTER NAVIGATION LINKS (Desktop >= 1024px) */}
          <ul className="hidden lg:flex items-center gap-4 xl:gap-6 text-[12px] xl:text-[13.5px] font-bold tracking-wider text-white uppercase">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `transition-colors duration-200 hover:text-emerald-300 relative py-1 ${
                    isActive ? "text-emerald-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-300" : ""
                  }`
                }
              >
                HOME
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `transition-colors duration-200 hover:text-emerald-300 relative py-1 ${
                    isActive ? "text-emerald-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-300" : ""
                  }`
                }
              >
                ABOUT
              </NavLink>
            </li>

            {/* SERVICES DROPDOWN WITH HOVER BRIDGE & GENTLE TIMEOUT */}
            <li
              className="relative cursor-pointer group"
              onMouseEnter={handleServiceMouseEnter}
              onMouseLeave={handleServiceMouseLeave}
            >
              <div
                className={`flex items-center gap-1 transition-colors duration-200 hover:text-emerald-300 py-1 ${
                  location.pathname.startsWith("/services") ? "text-emerald-300" : ""
                }`}
              >
                <span>SERVICES</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${openService ? "rotate-180 text-emerald-300" : "text-white/80"}`}
                />
              </div>

              {/* DROPDOWN MENU WRAPPER WITH INVISIBLE HOVER BRIDGE */}
              <div
                onMouseEnter={handleServiceMouseEnter}
                onMouseLeave={handleServiceMouseLeave}
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80 transition-all duration-300 origin-top z-50 before:content-[''] before:absolute before:-top-3 before:left-0 before:w-full before:h-4 before:bg-transparent ${
                  openService
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="bg-white border border-gray-200 rounded-none shadow-2xl p-3 text-black">
                  <div className="flex flex-col gap-1">
                    {servicesList.map((service) => (
                      <NavLink
                        key={service.path}
                        to={service.path}
                        onClick={() => setOpenService(false)}
                        className="px-3.5 py-2.5 rounded-none hover:bg-emerald-50/80 transition-all duration-200 group/item flex flex-col"
                      >
                        <span className="text-[13px] font-extrabold text-black group-hover/item:text-[#064e3b] flex items-center justify-between">
                          {service.name}
                          <ChevronDown size={13} className="-rotate-90 opacity-0 group-hover/item:opacity-100 text-[#064e3b] transition-opacity" />
                        </span>
                        <span className="text-[11px] text-gray-600 font-medium mt-0.5 group-hover/item:text-gray-900">
                          {service.desc}
                        </span>
                      </NavLink>
                    ))}

                    <div className="mt-2 pt-2 border-t border-gray-100">
                      <NavLink
                        to="/services"
                        onClick={() => setOpenService(false)}
                        className="w-full flex items-center justify-center py-2.5 px-4 rounded-none bg-[#064e3b] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#04382b] transition-all shadow-md"
                      >
                        All Services →
                      </NavLink>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            <li>
              <NavLink
                to="/Project"
                className={({ isActive }) =>
                  `transition-colors duration-200 hover:text-emerald-300 relative py-1 ${
                    isActive ? "text-emerald-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-300" : ""
                  }`
                }
              >
                PROJECTS
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  `transition-colors duration-200 hover:text-emerald-300 relative py-1 ${
                    isActive ? "text-emerald-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-300" : ""
                  }`
                }
              >
                BLOG
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/Careers"
                className={({ isActive }) =>
                  `transition-colors duration-200 hover:text-emerald-300 relative py-1 ${
                    isActive ? "text-emerald-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-300" : ""
                  }`
                }
              >
                CAREERS
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `transition-colors duration-200 hover:text-emerald-300 relative py-1 ${
                    isActive ? "text-emerald-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-300" : ""
                  }`
                }
              >
                CONTACT
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/GetDemo"
                className={({ isActive }) =>
                  `transition-colors duration-200 hover:text-emerald-300 relative py-1 ${
                    isActive ? "text-emerald-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-300" : ""
                  }`
                }
              >
                GET DEMO
              </NavLink>
            </li>
          </ul>

          {/* RIGHT ACTION: WHITE PILL PHONE BUTTON + UTILITIES */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Icon Button */}
            <div className="relative search-container">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white/90 hover:text-white bg-white/10 hover:bg-white/20 transition-all border border-white/15"
                title="Search services & pages"
              >
                <Search size={15} />
              </button>

              {/* Search Dropdown */}
              {showSearch && (
                <div className="absolute top-full right-0 mt-3 w-80 sm:w-96 bg-[#032e24]/98 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl p-4 z-50 text-white">
                  <form onSubmit={handleSearch} className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearchInput(e.target.value)}
                      placeholder="Search: Digital Marketing, AI, Web..."
                      className="w-full pl-9 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 text-sm focus:outline-none focus:border-emerald-300 transition-colors"
                      autoFocus
                    />
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
                  </form>
                  {searchSuggestions.length > 0 && (
                    <div className="mt-3 max-h-60 overflow-y-auto flex flex-col gap-1">
                      {searchSuggestions.map((item, index) => (
                        <button
                          key={index}
                          onClick={() => handleSearch(null, item.path)}
                          className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-between group"
                        >
                          <div>
                            <p className="text-sm font-semibold text-white group-hover:text-emerald-300">{item.title}</p>
                            <p className="text-[11px] text-white/50">{item.category}</p>
                          </div>
                          <span className="text-emerald-300 text-xs">→</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <div className="hidden sm:block">
              <GoogleTranslateButton />
            </div>

            {/* ARTISANS-STYLE WHITE PILL PHONE BUTTON (Icon-only on mobile screens, Full pill on desktop) */}
            <a
              href="tel:+97431171127"
              className="w-8 h-8 sm:w-auto sm:h-auto rounded-full bg-white text-[#064e3b] font-bold p-0 sm:px-5 sm:py-2.5 text-xs sm:text-sm tracking-wide hover:bg-emerald-50 hover:shadow-lg transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center gap-2 shrink-0"
              title="Call Worknext Doha: +974 3117 1127"
              aria-label="Call Worknext Doha"
            >
              <Phone size={15} className="text-[#064e3b] shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">+974 3117 1127</span>
            </a>

            {/* MOBILE HAMBURGER BUTTON (< 1024px) */}
            <button
              onClick={() => setOpenDrawer(true)}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-all"
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE DRAWER (All links preserved) */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-500 lg:hidden ${
          openDrawer ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-500"
          onClick={() => setOpenDrawer(false)}
        />

        {/* Drawer Panel */}
        <div
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#04382b] text-white shadow-2xl transition-transform duration-500 flex flex-col justify-between border-l border-white/10 ${
            openDrawer ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Top Header */}
          <div className="p-5 flex items-center justify-between border-b border-white/10">
            <div className="bg-white px-2.5 py-1 rounded-xl shadow-sm flex items-center gap-2">
              <img src="/logo3.png" alt="Worknest Connect" className="h-8 w-auto object-contain" />
              <span className="text-[#064e3b] font-black text-sm tracking-tight">WORKNEST</span>
            </div>
            <div className="flex items-center gap-2">
              <GoogleTranslateButton />
              <button
                onClick={() => setOpenDrawer(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Links Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-3.5 text-sm font-bold tracking-wider uppercase">
            <div>
              <NavLink
                to="/"
                onClick={() => setOpenDrawer(false)}
                className="block py-2 hover:text-emerald-300 transition-colors"
              >
                HOME
              </NavLink>
            </div>

            <div>
              <NavLink
                to="/about"
                onClick={() => setOpenDrawer(false)}
                className="block py-2 hover:text-emerald-300 transition-colors"
              >
                ABOUT US
              </NavLink>
            </div>

            {/* Mobile Collapsible Services */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between py-2 hover:text-emerald-300 transition-colors text-left"
              >
                <span>SERVICES</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${mobileServicesOpen ? "rotate-180 text-emerald-300" : ""}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 mt-2 space-y-2 border-l border-white/15 text-xs font-semibold normal-case">
                  {servicesList.map((service) => (
                    <NavLink
                      key={service.path}
                      to={service.path}
                      onClick={() => setOpenDrawer(false)}
                      className="block py-1.5 text-white/80 hover:text-emerald-300 transition-colors"
                    >
                      {service.name}
                    </NavLink>
                  ))}
                  <NavLink
                    to="/services"
                    onClick={() => setOpenDrawer(false)}
                    className="block pt-2 text-emerald-300 font-bold uppercase tracking-wider"
                  >
                    View All Services →
                  </NavLink>
                </div>
              )}
            </div>

            <div>
              <NavLink
                to="/Project"
                onClick={() => setOpenDrawer(false)}
                className="block py-2 hover:text-emerald-300 transition-colors"
              >
                PROJECTS
              </NavLink>
            </div>

            <div>
              <NavLink
                to="/blog"
                onClick={() => setOpenDrawer(false)}
                className="block py-2 hover:text-emerald-300 transition-colors"
              >
                BLOG
              </NavLink>
            </div>

            <div>
              <NavLink
                to="/Careers"
                onClick={() => setOpenDrawer(false)}
                className="block py-2 hover:text-emerald-300 transition-colors"
              >
                CAREERS
              </NavLink>
            </div>

            <div>
              <NavLink
                to="/contact"
                onClick={() => setOpenDrawer(false)}
                className="block py-2 hover:text-emerald-300 transition-colors"
              >
                CONTACT US
              </NavLink>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="p-5 border-t border-white/10 space-y-3">
            <NavLink
              to="/GetDemo"
              onClick={() => setOpenDrawer(false)}
              className="w-full flex items-center justify-center py-2.5 px-4 rounded-full border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              <span>Get Free Demo</span>
            </NavLink>

            <a
              href="tel:+97431171127"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white text-[#064e3b] font-bold text-sm shadow-lg hover:bg-emerald-50 transition-all"
            >
              <Phone size={15} />
              <span>+974 3117 1127</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
