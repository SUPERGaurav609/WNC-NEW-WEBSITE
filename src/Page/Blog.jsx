import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../Component/Footer";
import TransformBussnation from "../Component/TransformBussnation";
import ScrollReveal from "../Component/ScrollReveal";
import { getGridDirection } from "../utils/scrollDirection";
import {
  ArrowUpRight,
  Search,
  ArrowRight,
  ArrowLeft,
  Calendar,
  User,
  Tag as TagIcon,
} from "lucide-react";
import {
  FaCalendarAlt,
  FaUser,
  FaArrowRight,
  FaSearch,
  FaTag,
  FaArrowLeft,
} from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL;

// Cloudinary full URL directly use karo
const getImageUrl = (img) => {
  if (Array.isArray(img)) return img[0] || "/blog-featured-artisan.jpg";
  return img || "/blog-featured-artisan.jpg";
};

// ─── DETECT MEDIA TYPE ───────────────────────────────────────────────────────
const getMediaType = (url = "") => {
  const u = url.toLowerCase().split("?")[0];
  if (/\.(mp4|webm|ogg|mov)$/.test(u)) return "video";
  if (/\.(mp3|wav|ogg|aac|m4a)$/.test(u)) return "audio";
  if (/\.pdf$/.test(u)) return "pdf";
  if (/\.(gif)$/.test(u)) return "gif";
  if (/\.(json)$/.test(u)) return "lottie";
  return "image";
};

// ─── SINGLE MEDIA ITEM ───────────────────────────────────────────────────────
function MediaItem({ src, className, isCard = false }) {
  const type = getMediaType(src);

  if (type === "video") return (
    <video
      src={src}
      className={`w-full h-full object-cover ${className}`}
      autoPlay muted loop playsInline
    />
  );

  if (type === "audio") return (
    <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-green-900 to-[#013026] w-full h-full ${className}`}>
      <span className="text-4xl mb-3">🎵</span>
      {!isCard && <audio src={src} controls className="w-full max-w-xs" />}
      {isCard && <p className="text-white text-xs font-semibold">Audio</p>}
    </div>
  );

  if (type === "pdf") return (
    <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-red-900 to-red-700 w-full h-full ${className}`}>
      <span className="text-4xl mb-2">📄</span>
      <p className="text-white text-xs font-semibold">PDF Document</p>
      {!isCard && (
        <a href={src} target="_blank" rel="noreferrer"
          className="mt-3 px-4 py-1.5 bg-white text-red-700 text-xs font-bold rounded-full hover:scale-105 transition-all">
          Open PDF
        </a>
      )}
    </div>
  );

  if (type === "gif") return (
    <img src={src} className={`w-full h-full object-cover ${className}`} alt="animation" />
  );

  // default: image
  return (
    <img
      src={src}
      className={`w-full h-full object-cover ${className}`}
      alt="blog"
      onError={(e) => (e.target.src = "/blog-featured-artisan.jpg")}
    />
  );
}

// ─── MEDIA SLIDER (replaces ImageSlider) ─────────────────────────────────────
function ImageSlider({ images, className, isCard = false }) {
  const [index, setIndex] = useState(0);
  const items = Array.isArray(images) ? images.filter(Boolean) : [images].filter(Boolean);

  useEffect(() => {
    if (items.length <= 1) return;
    const interval = setInterval(() => setIndex((p) => (p + 1) % items.length), 4000);
    return () => clearInterval(interval);
  }, [items.length]);

  if (items.length === 0) return <img src="/blog-featured-artisan.jpg" className={className} alt="blog" />;
  if (items.length === 1) return <MediaItem src={items[0]} className={className} isCard={isCard} />;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {items.map((src, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: i === index ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full"
        >
          <MediaItem src={src} className="w-full h-full" isCard={isCard} />
        </motion.div>
      ))}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
        {items.map((_, i) => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === index ? "bg-white w-3" : "bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
}

// Date formatter matching screenshot: "22 Oct 2026"
const formatArticleDate = (iso) => {
  if (!iso) return "22 Oct 2026";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "22 Oct 2026";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Calculate realistic reading time
const getReadTime = (text = "") => {
  const words = (text || "").replace(/<[^>]*>/g, " ").trim().split(/\s+/).length;
  const mins = Math.max(4, Math.ceil(words / 140));
  return `${mins} min read`;
};

// Curated Category Filter List Matching User Reference Image
const CATEGORIES = [
  "All topics",
  "Web Design",
  "Web Development",
  "SEO",
  "eCommerce",
  "Ai-Agency",
  "Mobile App Development",
  "Digital Marketing",
  "Branding",
];

// ─── BLOG DETAIL VIEW ────────────────────────────────────────────────────────
function BlogDetail({ blogId, onBack }) {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    axios
      .get(`${API_URL}/api/blog/${blogId}`)
      .then((res) => {
        setBlog(res.data?.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Blog load nahi hua. Please try again.");
        setLoading(false);
      });
  }, [blogId]);

  return (
    <div className="overflow-x-hidden min-h-screen bg-[#faf8f5]">
      {/* Hero */}
      <header className="relative text-white overflow-hidden pt-28 sm:pt-32 pb-16 lg:pb-24" style={{ background: 'linear-gradient(to bottom, #065e47, #044a37, #022e23)' }}>
        <div className="absolute inset-0 bg-[radial-gradient(#34d399_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-15 pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-6 bg-white/20 rounded-full w-32 mx-auto" />
              <div className="h-10 bg-white/20 rounded-xl w-3/4 mx-auto" />
              <div className="h-10 bg-white/20 rounded-xl w-1/2 mx-auto" />
            </div>
          ) : error ? (
            <h1 className="text-3xl font-bold text-white">Something went wrong</h1>
          ) : (
            <>
              {blog?.category && (
                <div className="inline-flex items-center bg-white/12 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-5 shadow-sm">
                  <span className="text-emerald-300 font-extrabold text-xs tracking-wider uppercase">{blog.category}</span>
                </div>
              )}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight drop-shadow-sm text-white font-['Manrope']">
                {blog?.heading}
              </h1>
              <div className="flex flex-wrap justify-center items-center gap-4 text-xs sm:text-sm text-emerald-100/90 font-medium">
                <span className="flex items-center gap-1.5"><FaUser className="text-emerald-300" /> {blog?.author || "Worknest Team"}</span>
                <span>•</span>
                <span className="flex items-center gap-1.5"><FaCalendarAlt className="text-emerald-300" /> {formatArticleDate(blog?.createdAt)}</span>
                <span>•</span>
                <span>{getReadTime(blog?.description)}</span>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Content */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200/70">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">

          {/* Back button */}
          <button
            onClick={() => { onBack(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="inline-flex items-center gap-2 text-[#076950] font-bold text-sm sm:text-base mb-8 hover:gap-3 transition-all duration-300 group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Articles
          </button>

          {/* Loading skeleton */}
          {loading && (
            <div className="animate-pulse space-y-6">
              <div className="h-72 bg-gray-200 rounded-3xl" />
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
                <div className="h-4 bg-gray-200 rounded w-4/6" />
              </div>
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="text-center py-16">
              <p className="text-5xl mb-4">⚠️</p>
              <h3 className="text-xl font-bold text-gray-700">{error}</h3>
              <button
                onClick={() => window.location.reload()}
                className="mt-6 px-6 py-3 bg-[#076950] text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300"
              >
                Retry
              </button>
            </div>
          )}

          {/* Blog Content */}
          {!loading && !error && blog && (
            <>
              {/* TOP MEDIA */}
              {blog.youtubeUrl ? (
                <div className="mb-10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      src={`https://www.youtube.com/embed/${
                        blog.youtubeUrl.includes("youtu.be/")
                          ? blog.youtubeUrl.split("youtu.be/")[1]?.split("?")[0]
                          : new URLSearchParams(new URL(blog.youtubeUrl).search).get("v")
                      }`}
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      title="YouTube Video"
                    />
                  </div>
                </div>
              ) : blog.image?.length > 0 && (
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl mb-10 h-72 sm:h-96 md:h-[420px]">
                  <ImageSlider images={blog.image} className="w-full h-full" />
                </div>
              )}

              {/* Tags */}
              {blog.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {blog.tags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-1.5 bg-emerald-50 text-[#076950] border border-emerald-200/60 text-xs font-bold px-3 py-1.5 rounded-full">
                      <FaTag className="text-[10px]" /> {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <div className="blog-detail-content pb-10 text-gray-700 leading-relaxed font-normal">
                <style>{`
                  .blog-detail-content { font-size: 1.05rem; line-height: 1.85; color: #374151; }
                  .blog-detail-content p { margin: 1em 0; }
                  .blog-detail-content h1 { font-size: 2.1em; font-weight: 800; margin: 1.3em 0 0.5em; color: #111827; letter-spacing: -0.02em; }
                  .blog-detail-content h2 { font-size: 1.7em; font-weight: 800; margin: 1.2em 0 0.5em; color: #111827; letter-spacing: -0.02em; }
                  .blog-detail-content h3 { font-size: 1.35em; font-weight: 700; margin: 1.1em 0 0.5em; color: #111827; }
                  .blog-detail-content h4 { font-size: 1.15em; font-weight: 700; margin: 0.9em 0 0.4em; color: #111827; }
                  .blog-detail-content ul { list-style-type: disc; padding-left: 2em; margin: 0.8em 0; }
                  .blog-detail-content ol { list-style-type: decimal; padding-left: 2em; margin: 0.8em 0; }
                  .blog-detail-content li { margin: 0.4em 0; }
                  .blog-detail-content strong, .blog-detail-content b { font-weight: 700; color: #111827; }
                  .blog-detail-content blockquote { border-left: 4px solid #076950; padding: 1em 1.25em; margin: 1.5em 0; color: #1f2937; font-style: italic; background: #f0fdf4; border-radius: 0 12px 12px 0; font-size: 1.1em; }
                  .blog-detail-content img { max-width: 100%; height: auto; display: block; margin: 16px auto; border-radius: 16px; }
                `}</style>
                <div dangerouslySetInnerHTML={{ __html: blog.description }} />
              </div>
            </>
          )}
        </div>
      </section>

      <TransformBussnation />
      <Footer />
    </div>
  );
}

// ─── MAIN BLOG PAGE ───────────────────────────────────────────────────────────
export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All topics");
  const [selectedBlog, setSelectedBlog] = useState(null);
  const navigate = useNavigate();

  // Fetch all blogs
  useEffect(() => {
    axios
      .get(`${API_URL}/api/blog`)
      .then((res) => {
        setBlogs(res.data?.data || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Blogs load nahi ho sake. Please try again.");
        setLoading(false);
      });
  }, []);

  // If a blog is selected → show detail view
  if (selectedBlog) {
    return <BlogDetail blogId={selectedBlog} onBack={() => setSelectedBlog(null)} />;
  }

  // Smart Category Matcher
  const matchesCategory = (b, cat) => {
    if (cat === "All topics") return true;
    const c = cat.toLowerCase();
    const blogCat = (b.category || "").toLowerCase();
    const blogTags = (b.tags || []).map((t) => (t || "").toLowerCase());
    const blogHeading = (b.heading || "").toLowerCase();

    if (c === "web design") {
      return (
        blogCat.includes("web design") ||
        blogCat.includes("design") ||
        blogTags.some((t) => t.includes("design") || t.includes("web design")) ||
        blogHeading.includes("design")
      );
    }
    if (c === "web development") {
      return (
        blogCat.includes("web dev") ||
        blogCat.includes("web development") ||
        blogCat.includes("web") ||
        blogTags.some((t) => t.includes("web") || t.includes("development")) ||
        blogHeading.includes("web") ||
        blogHeading.includes("redesign")
      );
    }
    if (c === "seo") {
      return (
        blogCat.includes("seo") ||
        blogTags.some((t) => t.includes("seo")) ||
        blogHeading.includes("seo")
      );
    }
    if (c === "ecommerce") {
      return (
        blogCat.includes("commerce") ||
        blogTags.some((t) => t.includes("commerce") || t.includes("retail")) ||
        blogHeading.includes("commerce") ||
        blogHeading.includes("store")
      );
    }
    if (c === "ai-agency" || c === "ai & automation") {
      return (
        blogCat.includes("ai") ||
        blogCat.includes("automation") ||
        blogCat.includes("erp") ||
        blogTags.some((t) => t.includes("ai") || t.includes("automation") || t.includes("erp")) ||
        blogHeading.includes("ai") ||
        blogHeading.includes("erp") ||
        blogHeading.includes("automation")
      );
    }
    if (c === "mobile app development") {
      return (
        blogCat.includes("app") ||
        blogCat.includes("mobile") ||
        blogTags.some((t) => t.includes("app") || t.includes("mobile")) ||
        blogHeading.includes("app") ||
        blogHeading.includes("software")
      );
    }
    if (c === "digital marketing") {
      return (
        blogCat.includes("marketing") ||
        blogTags.some((t) => t.includes("marketing") || t.includes("social")) ||
        blogHeading.includes("marketing") ||
        blogHeading.includes("social")
      );
    }
    if (c === "branding") {
      return (
        blogCat.includes("brand") ||
        blogCat.includes("exhibition") ||
        blogTags.some((t) => t.includes("brand") || t.includes("identity") || t.includes("exhibition")) ||
        blogHeading.includes("brand") ||
        blogHeading.includes("identity")
      );
    }
    return blogCat.includes(c) || blogTags.some((t) => t.includes(c));
  };

  // Filter by search & selected category pill
  const filtered = (blogs || []).filter((b) => {
    const matchesSearch =
      !search.trim() ||
      b?.heading?.toLowerCase().includes(search.toLowerCase()) ||
      b?.description?.toLowerCase().includes(search.toLowerCase()) ||
      b?.category?.toLowerCase().includes(search.toLowerCase());

    return matchesSearch && matchesCategory(b, activeCategory);
  });

  const featuredBlog = blogs?.[0];

  return (
    <div className="overflow-x-hidden min-h-screen bg-white">
      {/* ========================================================
          HERO SECTION - ARTISANS IDEAS & INSIGHTS (WORKNEST GREEN)
         ======================================================== */}
      <header className="relative w-full min-h-[80vh] flex items-center bg-gradient-to-br from-[#065e47] via-[#044a37] to-[#022e23] text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20">
        {/* Animated Background Graphics & Ambient Aurora */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute inset-0 bg-[radial-gradient(#34d399_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-15 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_50%,transparent_100%)]"></div>
          <div className="absolute -top-24 -left-20 w-[500px] h-[500px] bg-emerald-400/15 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-emerald-300/15 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: "6s" }}></div>
          <div className="absolute -bottom-28 right-1/4 w-[600px] h-[350px] bg-teal-400/10 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: "8s" }}></div>

          <svg
            className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
            viewBox="0 0 1440 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="blogWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.6" />
                <stop offset="80%" stopColor="#34d399" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="blogWave2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#059669" stopOpacity="0" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#a7f3d0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 460 C 280 200, 560 520, 1020 260 C 1220 150, 1420 190, 1520 230"
              stroke="url(#blogWave1)"
              strokeWidth="2"
            />
            <path
              d="M-40 490 C 320 240, 600 550, 1060 290 C 1260 180, 1460 220, 1560 260"
              stroke="url(#blogWave2)"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
          </svg>
        </div>

        {/* Main Hero Container */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: Badge, Heading, Subtitle & Action Buttons */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <span>IDEAS &amp; INSIGHTS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-sm font-['Manrope']">
                Web design, SEO &amp; <br className="hidden sm:inline" />
                digital insights for Qatar.
              </h1>

              <p className="text-base sm:text-lg text-emerald-50/95 max-w-xl mb-8 leading-relaxed font-light">
                Practical guides on websites, design, SEO and digital decisions for businesses in Qatar, written by the WorknestConnect team in Doha.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#articles"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-[#065f46] font-bold text-sm sm:text-base shadow-xl hover:bg-emerald-50 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  Browse articles
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-white text-white font-bold text-sm sm:text-base hover:bg-white/15 hover:scale-105 transition-all duration-300"
                >
                  Discuss your project
                </Link>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: Featured Article Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 w-full flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px] group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-400/25 via-teal-300/20 to-transparent rounded-3xl blur-2xl pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>

                <div
                  onClick={() => {
                    if (featuredBlog?._id) {
                      setSelectedBlog(featuredBlog._id);
                    } else {
                      document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="relative bg-white text-gray-900 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/80 transition-all duration-500 group-hover:scale-[1.02] cursor-pointer"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={
                        featuredBlog?.image?.length > 0
                          ? getImageUrl(featuredBlog.image)
                          : "/blog-featured-artisan.jpg"
                      }
                      alt={featuredBlog?.heading || "Web Design and SEO Insights"}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = "/blog-featured-artisan.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                  </div>

                  <div className="p-4 sm:p-5 text-left">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[#076950] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                        LATEST
                      </span>
                      <span className="text-[11px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        {featuredBlog?.category || featuredBlog?.tags?.[0] || "SEO"}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 group-hover:text-[#076950] transition-colors line-clamp-2 leading-snug mb-3">
                      {featuredBlog?.heading ||
                        "How Do You Plan a Website Redesign Without Losing Important SEO Work?"}
                    </h3>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs sm:text-sm font-bold text-gray-800 group-hover:text-[#076950] transition-colors">
                      <span>Read the article</span>
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-50 text-[#076950] group-hover:bg-[#076950] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </header>

      {/* ========================================================
          BLOG ARTICLES SECTION - EXACT MATCH TO REFERENCE IMAGE
          Top: Filter Pills (All topics, Web Design, etc.) + Search Bar
          Bottom: 3-Column Editorial Grid with Round Images & Red Arrow
         ======================================================== */}
      <section id="articles" className="py-14 sm:py-18 lg:py-22 bg-white">
        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">

          {/* 1. FILTER PILLS & SEARCH BAR (MATCHING SCREENSHOT EXACTLY) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-12 sm:mb-16">
            
            {/* Scrollable Category Pills */}
            <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-1">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#0c1e28] text-white shadow-md hover:bg-[#076950]"
                        : "bg-white text-gray-700 hover:text-gray-950 border border-gray-200 hover:border-gray-400 hover:bg-gray-50/80 shadow-xs"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Pill Input on the Right */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-9 py-2.5 rounded-full border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#076950] focus:ring-2 focus:ring-[#076950]/20 transition-all shadow-xs"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-700 w-5 h-5 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  ✕
                </button>
              )}
            </div>

          </div>

          {/* 2. LOADING STATE */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-4 animate-pulse">
                  <div className="aspect-[16/10] bg-gray-200 rounded-3xl" />
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                  <div className="h-5 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                </div>
              ))}
            </div>
          )}

          {/* 3. ERROR STATE */}
          {error && !loading && (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">⚠️</p>
              <h3 className="text-xl font-bold text-gray-700">{error}</h3>
              <button
                onClick={() => window.location.reload()}
                className="mt-6 px-6 py-2.5 bg-[#076950] text-white font-semibold rounded-full hover:bg-[#065e47] transition-all"
              >
                Retry
              </button>
            </div>
          )}

          {/* 4. NO RESULTS STATE */}
          {!loading && !error && filtered?.length === 0 && (
            <div className="text-center py-24 bg-gray-50/50 rounded-3xl border border-dashed border-gray-200">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#076950] flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">No articles found in &ldquo;{activeCategory}&rdquo;</h3>
              <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">
                Try selecting &ldquo;All topics&rdquo; or entering a different keyword in search.
              </p>
              <button
                onClick={() => { setActiveCategory("All topics"); setSearch(""); }}
                className="px-5 py-2 bg-[#076950] text-white text-xs sm:text-sm font-bold rounded-full hover:bg-[#065e47] transition-colors"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* 5. 3-COLUMN EDITORIAL BLOG CARDS GRID (EXACT MATCH TO REFERENCE IMAGE) */}
          {!loading && !error && (filtered?.length || 0) > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {filtered.map((blog, idx) => {
                const rawDesc = blog.description
                  ?.replace(/<[^>]*>/g, " ")
                  ?.replace(/&[a-z]+;/gi, " ")
                  ?.replace(/\s+/g, " ")
                  ?.trim() || "";
                
                // Primary category display (uppercase like in reference screenshot)
                const categoryBadge = (blog.category || blog.tags?.[0] || "INSIGHTS").toUpperCase();
                const readTime = getReadTime(blog.description);
                const dateFormatted = formatArticleDate(blog.createdAt);
                const imageSrc = blog.image?.length > 0 ? getImageUrl(blog.image) : "/blog-featured-artisan.jpg";

                return (
                  <ScrollReveal
                    key={blog._id}
                    direction={getGridDirection(idx, 3)}
                    delay={(idx % 3) * 0.08}
                    className="h-full"
                  >
                  <article
                    onClick={() => setSelectedBlog(blog._id)}
                    className="h-full group cursor-pointer flex flex-col text-left transition-all duration-300"
                  >
                    {/* Top: Image Container with Smooth Rounded Corners & Floating Accent Arrow */}
                    <div className="relative aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-100 mb-5 shadow-xs group-hover:shadow-xl transition-all duration-500">
                      <img
                        src={imageSrc}
                        alt={blog.heading}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          e.target.src = "/blog-featured-artisan.jpg";
                        }}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none opacity-40 group-hover:opacity-20 transition-opacity"></div>

                      {/* Floating Orange/Coral Circle Arrow Button (Matching Reference Image) */}
                      <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#e84c3d] text-white flex items-center justify-center shadow-md transform transition-all duration-300 group-hover:scale-110 group-hover:bg-[#076950]">
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                      </div>
                    </div>

                    {/* Category Label (Uppercase, Coral/Red, bold, matching screenshot) */}
                    <div className="mb-2">
                      <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#e84c3d]">
                        {categoryBadge}
                      </span>
                    </div>

                    {/* Card Heading (Bold, clean, 2-line clamp) */}
                    <h3 className="text-lg sm:text-xl md:text-[21px] font-extrabold text-[#111827] leading-[1.28] tracking-tight group-hover:text-[#076950] transition-colors mb-3 line-clamp-2 font-['Manrope']">
                      {blog.heading}
                    </h3>

                    {/* Excerpt / Subtext (3-line clean gray text) */}
                    <p className="text-sm sm:text-[15px] text-gray-500 leading-relaxed line-clamp-3 mb-5 font-normal">
                      {rawDesc}
                    </p>

                    {/* Bottom Metadata: Date • Read time */}
                    <div className="mt-auto pt-1 flex items-center gap-2 text-xs sm:text-[13px] text-gray-400 font-medium">
                      <span>{dateFormatted}</span>
                      <span>•</span>
                      <span>{readTime}</span>
                    </div>
                  </article>
                  </ScrollReveal>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* ── CALL TO ACTION ── */}
      <TransformBussnation />

      {/* ── FOOTER ── */}
      <Footer />
    </div>
  );
}
