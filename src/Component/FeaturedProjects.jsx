import { useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Globe,
  Calendar,
  Users,
  CheckCircle,
  Settings,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";

const FeaturedProjects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // 6 Real Client Projects in Qatar
  const projects = [
    {
      id: 1,
      title: "Arlenvia Training Services",
      client: "Arlenvia",
      category: "TRAINING & CONSULTANCY",
      description:
        "A premier corporate platform for Arlenvia Training Consultancy Services in Doha, showcasing executive training and organizational development programs.",
      image: "/image copy 11.png",
      images: ["/image copy 11.png"],
      technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
      duration: "1 month",
      year: "2024",
      status: "Completed",
      projectUrl: "https://www.arlenvia.com/",
      results: "Expanded corporate reach and established high-credibility digital brand.",
      highlights: [
        "Executive digital presence",
        "Clear service communication",
        "User-friendly navigation",
        "High performance & responsive design",
      ],
      fullDescription:
        "A professional platform developed for Arlenvia Training Consultancy Services in Qatar to showcase their executive training and consultancy offerings to private and public sector clients.",
    },
    {
      id: 2,
      title: "MBA Contracting",
      client: "MBA Contracting",
      category: "CONSTRUCTION & CONTRACTING",
      description:
        "A corporate website for MBA Contracting, highlighting their large-scale construction, fit-out, and civil contracting services in Qatar.",
      image: "/image copy 12.png",
      images: ["/image copy 12.png"],
      technologies: ["React", "Vite", "Tailwind CSS"],
      duration: "2 months",
      year: "2024",
      status: "Completed",
      projectUrl: "https://www.mbacontractingqa.com",
      results: "Enhanced brand trust and facilitated corporate tender inquiries.",
      highlights: [
        "Corporate contracting layout",
        "Full project portfolio showcase",
        "Inquiry & lead generation forms",
        "Mobile-first responsive layout",
      ],
      fullDescription:
        "A corporate website designed for MBA Contracting. The platform highlights their construction and contracting services across Qatar, featuring a dedicated project portfolio to build client trust.",
    },
    {
      id: 3,
      title: "Noble Housekeeping",
      client: "Noble Housekeeping",
      category: "HOSPITALITY & HOUSEKEEPING",
      description:
        "An elegant, user-friendly website for Noble Housekeeping Trading & Contracting in Doha, Qatar, offering premium housekeeping and commercial cleaning.",
      image: "/image copy 13.png",
      images: ["/image copy 13.png"],
      technologies: ["React", "Node.js", "Tailwind CSS"],
      duration: "2 months",
      year: "2024",
      status: "Completed",
      projectUrl: "https://www.noblecontractingqa.com",
      results: "Increased online service bookings and residential contract inquiries.",
      highlights: [
        "Clean, elegant aesthetic",
        "Direct service inquiry system",
        "Mobile-optimized customer journey",
        "Rapid page speed & SEO optimized",
      ],
      fullDescription:
        "Developed an elegant website for Noble Housekeeping Trading & Contracting located in Doha, Qatar. The platform facilitates easy service browsing and inquiries for premium hospitality and cleaning solutions.",
    },
    {
      id: 4,
      title: "Ahmed Facility Services",
      client: "Ahmed Facility Services",
      category: "FACILITY & STAFFING",
      description:
        "A trustworthy platform for Ahmed for Facility Services, providing top-tier residential and commercial staffing solutions in Qatar.",
      image: "/image copy 14.png",
      images: ["/image copy 14.png"],
      technologies: ["React", "Next.js", "Tailwind CSS"],
      duration: "1.5 months",
      year: "2024",
      status: "Completed",
      projectUrl: "https://www.ahmedforfacilityservices.com",
      results: "Streamlined family and corporate staffing requests.",
      highlights: [
        "Trustworthy, modern layout",
        "Transparent staffing service details",
        "Secure inquiry channels",
        "Fast mobile loading",
      ],
      fullDescription:
        "A trustworthy and professional platform built for Ahmed for Facility Services. It focuses on premium staffing services in Qatar with clear service details and secure inquiry forms.",
    },
    {
      id: 5,
      title: "NAND Contracting & Hospitality",
      client: "NAND Contracting",
      category: "COMMERCIAL & HOSPITALITY",
      description:
        "A comprehensive digital presence for NAND Contracting & Hospitality (NandQA), showcasing trading and multi-disciplinary contracting capabilities.",
      image: "/image copy 15.png",
      images: ["/image copy 15.png"],
      technologies: ["React", "Vite", "CSS3"],
      duration: "2 months",
      year: "2024",
      status: "Completed",
      projectUrl: "https://nandqa.com",
      results: "Solidified online market presence in the commercial contracting sector.",
      highlights: [
        "Modern corporate identity",
        "Comprehensive service index",
        "B2B service presentation",
        "Smooth navigation",
      ],
      fullDescription:
        "Developed a comprehensive digital presence for NAND Contracting & Hospitality. The website showcases their diverse trading and contracting capabilities, establishing a strong footprint in Qatar.",
    },
    {
      id: 6,
      title: "Al Suwaidi Technical (ATC)",
      client: "ATC Company",
      category: "INDUSTRIAL & ENGINEERING",
      description:
        "Designed and developed to establish a strong digital presence for a leading technical and engineering-focused organization in Qatar.",
      image: "/Project/ATC website main photo.png",
      images: ["/Project/ATC website main photo.png"],
      technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      duration: "4 months",
      year: "2025",
      status: "Completed",
      projectUrl: "https://www.alsuwaiditechnical.com/",
      results: "Substantial increase in international engineering client inquiries.",
      highlights: [
        "Engineering & industrial focus",
        "Structured service catalog",
        "Technical credibility showcase",
        "Interactive project gallery",
      ],
      fullDescription:
        "The ATC Website was designed and developed to establish a strong digital presence for a technical and engineering organization in Qatar, clearly communicating services, capabilities, and company credibility.",
    },
  ];

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProject?.images) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject?.images) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <>
      {/* ========================================================
          PORTFOLIO / FEATURED PROJECTS SECTION (ARTISANS THEME)
         ======================================================== */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#faf9f6]">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          
          {/* SECTION HEADER (MATCHING REFERENCE IMAGE) */}
          <ScrollReveal direction="left" className="mb-10 sm:mb-12 text-left">
            {/* Sub-label */}
            <span className="text-[11px] sm:text-xs font-extrabold tracking-widest text-[#ea3829] uppercase mb-2 block">
              OUR PORTFOLIO
            </span>

            {/* Main Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight mb-5">
              A few of the 100+ businesses we&apos;ve worked with in Qatar
            </h2>

            {/* View All Projects Button */}
            <Link
              to="/project"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#ea3829] hover:bg-[#d63022] text-white font-bold text-xs sm:text-sm rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {/* 6 PROJECTS GRID (3 COLUMNS X 2 ROWS) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
            {projects.map((project, idx) => (
              <ScrollReveal
                key={project.id}
                direction={getGridDirection(idx, 3)}
                delay={(idx % 3) * 0.08}
                className="h-full"
              >
                <div
                  className="h-full group bg-white rounded-2xl overflow-hidden border border-gray-200/70 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col"
                >
                {/* TOP: Device Mockup / Screenshot Showcase */}
                <div
                  onClick={() => openProjectModal(project)}
                  className="relative h-52 sm:h-60 bg-gradient-to-b from-gray-50/80 to-gray-100/90 p-4 sm:p-5 flex items-center justify-center overflow-hidden border-b border-gray-100 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="max-h-full max-w-full object-contain rounded-lg shadow-md group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/600x400/076950/ffffff?text=Worknest+Project";
                    }}
                  />
                  {/* Subtle hover overlay hint */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>

                {/* BOTTOM: Category, Title & Outlined "View project" Button */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow text-left justify-between">
                  <div>
                    {/* Category */}
                    <span className="text-[10.5px] sm:text-[11px] font-bold tracking-wider uppercase text-[#ea3829] mb-1.5 block">
                      {project.category}
                    </span>

                    {/* Title */}
                    <h3
                      onClick={() => openProjectModal(project)}
                      className="text-base sm:text-lg font-extrabold text-[#111827] group-hover:text-[#ea3829] transition-colors leading-snug line-clamp-1 mb-4 cursor-pointer"
                    >
                      {project.title}
                    </h3>
                  </div>

                  {/* Outlined Action Button */}
                  <button
                    onClick={() => openProjectModal(project)}
                    type="button"
                    className="inline-flex items-center justify-center px-4 py-1.5 rounded-md border border-[#ea3829] text-[#ea3829] hover:bg-[#ea3829] hover:text-white text-xs font-bold transition-all duration-200 self-start cursor-pointer"
                  >
                    View project
                  </button>
                </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          INTERACTIVE PROJECT DETAILS MODAL
         ======================================================== */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl border border-gray-200 relative flex flex-col">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100">
              <div>
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#ea3829]">
                  {selectedProject.category}
                </span>
                <h3 className="text-lg sm:text-2xl font-extrabold text-gray-900">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={closeProjectModal}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              
              {/* Image Preview */}
              <div className="relative h-60 sm:h-80 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center p-3">
                <img
                  src={
                    selectedProject.images
                      ? selectedProject.images[currentImageIndex]
                      : selectedProject.image
                  }
                  alt={selectedProject.title}
                  className="max-h-full max-w-full object-contain rounded-lg shadow-md"
                />

                {selectedProject.images?.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-gray-700 transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-gray-700 transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Meta Tags */}
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-600">
                <span className="flex items-center gap-1.5 font-medium">
                  <Users className="w-4 h-4 text-gray-400" />
                  Client: <strong className="text-gray-900">{selectedProject.client}</strong>
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  Year: <strong className="text-gray-900">{selectedProject.year}</strong>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                  {selectedProject.status}
                </span>
              </div>

              {/* Description */}
              <div className="bg-gray-50 rounded-xl p-4 sm:p-5 border border-gray-100">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {selectedProject.fullDescription || selectedProject.description}
                </p>
              </div>

              {/* Highlights */}
              {selectedProject.highlights?.length > 0 && (
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#ea3829]" />
                    Key Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ea3829] mt-2 shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Settings className="w-4 h-4 text-[#ea3829]" />
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies?.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-gray-100 text-gray-700 text-xs font-medium border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
              {selectedProject.projectUrl ? (
                <a
                  href={selectedProject.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ea3829] hover:bg-[#d63022] text-white font-bold text-xs sm:text-sm rounded-lg shadow-sm transition-all"
                >
                  <Globe className="w-4 h-4" />
                  <span>Visit Live Website</span>
                </a>
              ) : <div></div>}
              <button
                onClick={closeProjectModal}
                className="px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold text-xs sm:text-sm rounded-lg transition-all cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default FeaturedProjects;
