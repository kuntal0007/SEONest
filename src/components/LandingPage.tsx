import React, { useState } from "react";
import {
  Sparkles,
  Search,
  Key,
  Settings,
  FileText,
  Globe,
  Image as ImageIcon,
  BarChart3,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Smartphone,
  Star,
  Users,
  Clock,
  Heart,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { SEOTool, SEOToolCategory } from "../types";
import { CATEGORIES, TOOLS, TESTIMONIALS, SYSTEM_FAQS } from "../data/seoData";

interface LandingPageProps {
  setScreen: (screen: string) => void;
  setToolId: (id: string | null) => void;
}

export default function LandingPage({ setScreen, setToolId }: LandingPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const handleToolClick = (toolId: string) => {
    setToolId(toolId);
    setScreen("tool");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail || !newsEmail.includes("@")) return;
    setNewsSuccess(true);
    setNewsEmail("");
  };

  // Helper to get category icons dynamically
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Key":
        return <Key className="h-6 w-6 text-blue-500" />;
      case "Settings":
        return <Settings className="h-6 w-6 text-purple-500" />;
      case "FileText":
        return <FileText className="h-6 w-6 text-cyan-500" />;
      case "Globe":
        return <Globe className="h-6 w-6 text-indigo-500" />;
      case "Image":
        return <ImageIcon className="h-6 w-6 text-rose-500" />;
      case "BarChart3":
        return <BarChart3 className="h-6 w-6 text-green-500" />;
      default:
        return <Sparkles className="h-6 w-6 text-blue-500" />;
    }
  };

  // Count tools per category
  const getToolCount = (catId: string) => {
    return TOOLS.filter((t) => t.categoryId === catId).length;
  };

  // Filtered tools list
  const filteredTools =
    activeCategory === "all"
      ? TOOLS.filter((t) => t.popular)
      : TOOLS.filter((t) => t.categoryId === activeCategory);

  return (
    <div id="landing-page-container" className="bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-36 bg-gradient-to-b from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950">
        {/* Abstract Glow circles */}
        <div className="absolute -left-10 top-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-900/20" />
        <div className="absolute -right-10 top-1/3 h-96 w-96 rounded-full bg-purple-400/10 blur-3xl dark:bg-purple-900/20" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            
            {/* Left Column Text & Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Everything You Need to Rank Higher on Google</span>
              </div>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
                Boost Your Google Rankings with{" "}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400">
                  Free SEO Tools
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0">
                Access 50+ professional, fully functional SEO tools designed for bloggers, agencies, content creators, and businesses. Optimize sitemaps, compress images, audit metadata, and check readability instantly.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => handleToolClick("keyword-density")}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                >
                  Start Using Tools
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#categories-section"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-full shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-850 transition-all cursor-pointer"
                >
                  Explore Categories
                </a>
              </div>

              {/* Statistics Grid */}
              <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4 border-t border-slate-200/60 pt-10 dark:border-slate-800/60">
                <div className="text-center lg:text-left">
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white">100K+</p>
                  <p className="text-xs text-slate-400 font-medium dark:text-slate-500">Monthly Users</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white">50+</p>
                  <p className="text-xs text-slate-400 font-medium dark:text-slate-500">SEO Tools</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white">99.9%</p>
                  <p className="text-xs text-slate-400 font-medium dark:text-slate-500">Uptime Guarantee</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white">4.9★</p>
                  <p className="text-xs text-slate-400 font-medium dark:text-slate-500">User Rating</p>
                </div>
              </div>
            </motion.div>

            {/* Right Column Interactive Illustration (SEO Auditing / Analytics Chart) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative flex justify-center"
            >
              <div className="relative w-full max-w-lg aspect-square rounded-3xl bg-gradient-to-tr from-blue-100 to-purple-100 p-8 shadow-2xl dark:from-slate-900/50 dark:to-slate-800/50 border border-white/20">
                {/* Simulated SaaS dashboard widget */}
                <div className="absolute top-4 left-4 right-4 rounded-2xl bg-white p-5 shadow-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-850">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400">
                      SEO Score: 98/100
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Traffic Growth Index</p>
                  <p className="text-xs text-slate-400 mb-4">Simulated Google Rank Analytics</p>
                  
                  {/* Styled Chart SVG */}
                  <svg viewBox="0 0 400 150" className="w-full h-24 overflow-visible">
                    <defs>
                      <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line x1="0" y1="30" x2="400" y2="30" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3" className="dark:stroke-slate-800" />
                    <line x1="0" y1="75" x2="400" y2="75" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3" className="dark:stroke-slate-800" />
                    <line x1="0" y1="120" x2="400" y2="120" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3" className="dark:stroke-slate-800" />
                    {/* Path fill */}
                    <path d="M0 130 C 50 110, 100 40, 150 60 C 200 80, 250 10, 300 30 C 350 50, 400 5, 400 5 L 400 150 L 0 150 Z" fill="url(#chartGlow)" />
                    {/* Line path */}
                    <path d="M0 130 C 50 110, 100 40, 150 60 C 200 80, 250 10, 300 30 C 350 50, 400 5, 400 5" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
                    {/* Nodes */}
                    <circle cx="150" cy="60" r="5" fill="#2563EB" stroke="white" strokeWidth="2" />
                    <circle cx="300" cy="30" r="5" fill="#7C3AED" stroke="white" strokeWidth="2" />
                  </svg>
                </div>

                {/* Floating bubble keyword widgets */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-blue-600 text-white rounded-full px-4 py-2 shadow-lg hover:scale-105 transition-transform">
                  <TrendingUp className="h-4 w-4 animate-bounce" />
                  <span className="text-xs font-bold font-mono">Rank #1: SEO Tools</span>
                </div>

                <div className="absolute right-6 bottom-16 flex items-center gap-2 bg-slate-900 text-slate-100 rounded-full px-4 py-2 shadow-lg hover:scale-105 transition-transform dark:bg-white dark:text-slate-900">
                  <Key className="h-4 w-4 text-purple-400 dark:text-purple-600" />
                  <span className="text-xs font-bold font-mono">Diff: Easy (28)</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section id="categories-section" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Professional SEO Tool Categories
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400">
              Browse through our structured categories to find exactly what you need to optimize and rank.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  const el = document.getElementById("popular-tools-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative rounded-2xl border border-slate-100 bg-slate-50/50 p-6 shadow-sm hover:shadow-md cursor-pointer hover:-translate-y-1 transition-all duration-300 dark:border-slate-900 dark:bg-slate-900/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-800 mb-6 group-hover:scale-110 transition-transform">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {cat.name}
                </h3>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-850">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {getToolCount(cat.id)} Active Tools
                  </span>
                  <span className="text-xs font-bold text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-0.5">
                    View list <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. POPULAR TOOLS GRID (FILTERABLE) */}
      <section id="popular-tools-section" className="py-24 bg-slate-50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {activeCategory === "all" ? "Popular SEO Tools" : "Browse Category Tools"}
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {activeCategory === "all"
                  ? "Our most highly-rated tools chosen daily by professional digital marketers."
                  : `Explore our collection of tools in ${CATEGORIES.find((c) => c.id === activeCategory)?.name}.`}
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl dark:bg-slate-900">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  activeCategory === "all"
                    ? "bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400"
                    : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                Featured Popular
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    activeCategory === c.id
                      ? "bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400"
                      : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tools Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => handleToolClick(tool.id)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer dark:border-slate-850 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                      <Sparkles className="h-4.5 w-4.5 group-hover:rotate-12 transition-transform" />
                    </span>
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-0.5 dark:text-slate-500">
                      ★ {tool.rating}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-50 pt-3 dark:border-slate-850">
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                    Used {tool.usageCount.toLocaleString()}+ times
                  </span>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-0.5">
                    Launch <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PLATFORM FEATURES & TRUST */}
      <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            
            {/* Left Info Column */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Why Marketers Prefer SEONest
              </h2>
              <p className="mt-4 text-slate-500 dark:text-slate-400 leading-relaxed">
                We believe premium utility software shouldn't require complex signups or paywalls. That's why we built SEONest — a suite of clean, secure, browser-native digital toolkits.
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-green-950/40 dark:text-green-400">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Blazing Fast</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">Runs on highly optimized code for instant outputs.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                    <Lock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Privacy First</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">Your data is processed locally and never stored.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">No Signup Needed</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">Access everything instantly without logging in.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-400">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Fully Mobile Friendly</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">Audit and configure SEO assets straight from your phone.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Graphics Panel */}
            <div className="rounded-3xl bg-slate-50 p-8 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-900">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-3 w-3 rounded-full bg-blue-500 animate-ping" />
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-mono">
                  Safe Cloud Platform
                </span>
              </div>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                "Our files are never uploaded to any remote server."
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                All client utilities like the **Image Compressor, URL Decoder, HTML Validator, and Case Converter** process assets locally inside your sandbox browser memory. This guarantees absolute compliance with strict business data protection standards.
              </p>
              <div className="flex gap-3">
                <span className="text-xs px-3 py-1 rounded-full bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  GDPR Compliant
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  CCPA Safe
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Approved by SEO Professionals
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400">
              Read how marketers and agencies use SEONest to deliver rapid, organic ranking success.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((test) => (
              <div
                key={test.id}
                className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 dark:border-slate-850 dark:bg-slate-900 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-0.5 text-yellow-400 mb-4">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    "{test.comment}"
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-4 border-t border-slate-50 pt-4 dark:border-slate-850">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    className="h-10 w-10 rounded-full object-cover bg-slate-100"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{test.name}</h4>
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      {test.role}, <span className="font-semibold">{test.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION SECTION */}
      <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400">
              Clear, honest answers about our platform features, data security, and SEO methodologies.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {SYSTEM_FAQS.map((faq) => (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 dark:border-slate-900 dark:bg-slate-900/30 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                  className="flex w-full items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-base font-bold text-slate-900 dark:text-white">
                    {faq.question}
                  </span>
                  <HelpCircle className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${activeFaq === faq.id ? "rotate-180 text-blue-500" : ""}`} />
                </button>
                {activeFaq === faq.id && (
                  <div className="mt-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 pt-3 dark:border-slate-850">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEWSLETTER SECTION */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Get Free SEO Insights Delivered Weekly
          </h2>
          <p className="mt-4 text-blue-100 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Join 15,000+ digital marketers who receive our custom rankings audits, algorithm alerts, and optimization strategies direct to their inbox.
          </p>

          <div className="mt-10 max-w-md mx-auto">
            {newsSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-white/10 p-6 backdrop-blur-md border border-white/20"
              >
                <CheckCircle className="mx-auto h-10 w-10 text-green-300" />
                <h4 className="mt-3 text-lg font-bold">Awesome! You're Subscribed</h4>
                <p className="mt-1 text-xs text-blue-200">
                  Check your inbox soon for your first ranking checklist audit.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 rounded-full px-5 py-3 text-slate-900 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <button
                  type="submit"
                  className="rounded-full px-6 py-3 bg-slate-900 hover:bg-slate-950 text-white font-bold text-sm shadow-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  Subscribe <Send className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-3 text-[10px] text-blue-200/80">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-16 dark:bg-slate-950 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Globe className="h-4 w-4" />
              </div>
              <span className="text-lg font-extrabold text-white">SEONest</span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Professional, free browser-native SEO tools designed for agencies, bloggers, students, and businesses. Optimize structures, calculate volumes, and rank higher on Google.
            </p>
            <p className="mt-6 text-xs text-slate-600">
              © {new Date().getFullYear()} SEONest Inc. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-200">Tool Categories</h4>
            <div className="mt-4 flex flex-col gap-2.5 text-xs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    document.getElementById("popular-tools-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-left hover:text-white transition-colors"
                >
                  {cat.name} Tools
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-200">Legal & Privacy</h4>
            <div className="mt-4 flex flex-col gap-2.5 text-xs">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Use</a>
              <a href="#" className="hover:text-white">Cookie Preferences</a>
              <a href="#" className="hover:text-white">Data Processing Agreement</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-200">Our Mission</h4>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Our vision is to democratize high-level SEO toolsets, enabling organic growth for content creators in India and globally, free from aggressive monetization walls.
            </p>
            <div className="mt-6 flex gap-1 items-center text-xs text-slate-500">
              Made with <Heart className="h-3 w-3 text-red-500 fill-current" /> for SEO Copywriters.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
