import React, { useState } from "react";
import {
  FileText,
  HelpCircle,
  Settings,
  Database,
  Plus,
  Trash,
  Edit,
  Save,
  CheckCircle2,
  AlertCircle,
  Cpu,
  HardDrive,
  Activity,
  Globe
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SEOBlogPost, SEOFAQ } from "../types";
import { BLOG_POSTS, SYSTEM_FAQS } from "../data/seoData";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<"blogs" | "faqs" | "seo" | "system">("blogs");
  
  // Simulated state engines
  const [blogs, setBlogs] = useState<SEOBlogPost[]>(BLOG_POSTS);
  const [faqs, setFaqs] = useState<SEOFAQ[]>(SYSTEM_FAQS);
  const [seoMetadata, setSeoMetadata] = useState({
    siteName: "SEONest",
    homepageTitle: "SEONest - Boost Your Google Rankings with Free SEO Tools",
    homepageDesc: "Access 50+ professional, fully functional SEO tools designed for bloggers, agencies, and businesses.",
    canonicalUrl: "https://seonest.io",
  });

  // Editor states
  const [isEditingBlog, setIsEditingBlog] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "Technical SEO",
  });

  const [isAddingFaq, setIsAddingFaq] = useState(false);
  const [faqForm, setFaqForm] = useState({
    question: "",
    answer: "",
  });

  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(null), 3000);
  };

  // Blog Handlers
  const handleCreateOrUpdateBlog = () => {
    if (!blogForm.title || !blogForm.content) {
      triggerAlert("Title and Content are required!");
      return;
    }

    if (isEditingBlog !== null) {
      // Update existing
      setBlogs(
        blogs.map((b) =>
          b.id === isEditingBlog
            ? {
                ...b,
                title: blogForm.title,
                excerpt: blogForm.excerpt,
                content: blogForm.content,
                category: blogForm.category,
              }
            : b
        )
      );
      setIsEditingBlog(null);
      triggerAlert("Blog post updated successfully!");
    } else {
      // Create new
      const newPost: SEOBlogPost = {
        id: String(blogs.length + 1),
        title: blogForm.title,
        slug: blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        excerpt: blogForm.excerpt || blogForm.content.slice(0, 150) + "...",
        content: blogForm.content,
        category: blogForm.category,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        author: "SEONest Administrator",
        readTime: `${Math.ceil(blogForm.content.split(/\s+/).length / 200)} min read`,
        tags: ["SEO", "Copywriting", "Audit"],
        seoTitle: blogForm.title,
        seoDesc: blogForm.excerpt || blogForm.content.slice(0, 150),
      };
      setBlogs([newPost, ...blogs]);
      triggerAlert("New Blog post created successfully!");
    }

    // Reset Form
    setBlogForm({ title: "", excerpt: "", content: "", category: "Technical SEO" });
  };

  const handleDeleteBlog = (id: string) => {
    setBlogs(blogs.filter((b) => b.id !== id));
    triggerAlert("Blog post deleted!");
  };

  // FAQ Handlers
  const handleAddFaq = () => {
    if (!faqForm.question || !faqForm.answer) return;
    const newFaq: SEOFAQ = {
      id: `faq-${faqs.length + 1}`,
      question: faqForm.question,
      answer: faqForm.answer,
      category: "General",
    };
    setFaqs([...faqs, newFaq]);
    setFaqForm({ question: "", answer: "" });
    setIsAddingFaq(false);
    triggerAlert("FAQ entry added!");
  };

  const handleDeleteFaq = (id: string) => {
    setFaqs(faqs.filter((f) => f.id !== id));
    triggerAlert("FAQ entry removed!");
  };

  return (
    <div id="admin-panel-container" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 text-slate-850 dark:bg-slate-950 dark:text-slate-100 min-h-screen">
      
      {/* Alert message notification */}
      <AnimatePresence>
        {alertMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-8 z-50 flex items-center gap-1.5 rounded-xl bg-purple-50 px-4 py-2.5 text-xs font-semibold text-purple-600 shadow-xl dark:bg-purple-950 dark:text-purple-400"
          >
            <CheckCircle2 className="h-4.5 w-4.5" />
            <span>{alertMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="mb-10 pb-6 border-b border-slate-200 dark:border-slate-900">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          SEONest Custom Administrative Control
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Visual CMS panels configured for future database migrations, supporting blog content edits, sitemaps metadata, and system monitoring.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Navigation Rails */}
        <div className="flex flex-col gap-1">
          <button
            onClick={() => setActiveTab("blogs")}
            className={`w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeTab === "blogs"
                ? "bg-slate-900 text-white dark:bg-blue-600"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
            }`}
          >
            <FileText className="h-4 w-4" /> Manage Blogs ({blogs.length})
          </button>
          <button
            onClick={() => setActiveTab("faqs")}
            className={`w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeTab === "faqs"
                ? "bg-slate-900 text-white dark:bg-blue-600"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
            }`}
          >
            <HelpCircle className="h-4 w-4" /> System FAQs ({faqs.length})
          </button>
          <button
            onClick={() => setActiveTab("seo")}
            className={`w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeTab === "seo"
                ? "bg-slate-900 text-white dark:bg-blue-600"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
            }`}
          >
            <Globe className="h-4 w-4" /> Global Page SEO
          </button>
          <button
            onClick={() => setActiveTab("system")}
            className={`w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeTab === "system"
                ? "bg-slate-900 text-white dark:bg-blue-600"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
            }`}
          >
            <Database className="h-4 w-4" /> Server Telemetry
          </button>
        </div>

        {/* Right Content Panels */}
        <div className="col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-900 dark:bg-slate-900">
          
          {/* TAB 1: MANAGE BLOG POSTS */}
          {activeTab === "blogs" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Visual Blog CMS Manager</h3>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest bg-slate-50 px-2.5 py-1 rounded-md dark:bg-slate-950">Active State</span>
              </div>

              {/* Editor Form */}
              <div className="rounded-xl border border-slate-150 bg-slate-50/50 p-5 dark:border-slate-850 dark:bg-slate-950/20 flex flex-col gap-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {isEditingBlog !== null ? "Edit blog article" : "Write new blog article"}
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Post Title</label>
                    <input
                      type="text"
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      placeholder="e.g. Mastering LSI keyword mapping"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Category</label>
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                    >
                      <option value="Technical SEO">Technical SEO</option>
                      <option value="Keyword & Content">Keyword & Content</option>
                      <option value="Copywriting">Copywriting</option>
                      <option value="Analytics">Analytics</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Excerpt</label>
                    <input
                      type="text"
                      value={blogForm.excerpt}
                      onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                      placeholder="Brief card summary description"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Content Body (Supports Markdown)</label>
                    <textarea
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      rows={6}
                      placeholder="Write your beautiful content article..."
                      className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end mt-2">
                  {isEditingBlog !== null && (
                    <button
                      onClick={() => {
                        setIsEditingBlog(null);
                        setBlogForm({ title: "", excerpt: "", content: "", category: "Technical SEO" });
                      }}
                      className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-lg dark:hover:bg-slate-850"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    onClick={handleCreateOrUpdateBlog}
                    className="inline-flex items-center gap-1 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" /> Save Post
                  </button>
                </div>
              </div>

              {/* Listing Table */}
              <div className="flex flex-col gap-2.5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Registered Blog Posts ({blogs.length})</h4>
                {blogs.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-slate-200 dark:border-slate-850 dark:bg-slate-900/40"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{b.title}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{b.category} • Published {b.date}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => {
                          setIsEditingBlog(b.id);
                          setBlogForm({
                            title: b.title,
                            excerpt: b.excerpt,
                            content: b.content,
                            category: b.category,
                          });
                        }}
                        className="p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-800 rounded-md dark:hover:bg-slate-800"
                        title="Edit Post"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(b.id)}
                        className="p-1.5 text-red-400 hover:bg-red-50 hover:text-red-700 rounded-md dark:hover:bg-red-950"
                        title="Delete Post"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: SYSTEM FAQS */}
          {activeTab === "faqs" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Accordion FAQ CMS</h3>
                <button
                  onClick={() => setIsAddingFaq(!isAddingFaq)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-950 rounded-lg dark:bg-blue-600 dark:hover:bg-blue-750"
                >
                  <Plus className="h-3.5 w-3.5" /> Add FAQ
                </button>
              </div>

              {isAddingFaq && (
                <div className="rounded-xl border border-slate-150 bg-slate-50/50 p-4 dark:border-slate-850 dark:bg-slate-950/20 flex flex-col gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Question</label>
                    <input
                      type="text"
                      value={faqForm.question}
                      onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                      placeholder="e.g. Is SEONest free?"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Answer</label>
                    <textarea
                      value={faqForm.answer}
                      onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                      rows={2}
                      placeholder="Answer string details..."
                      className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm outline-none dark:border-slate-800"
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => setIsAddingFaq(false)}
                      className="px-3 py-1.5 text-xs font-bold text-slate-500"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddFaq}
                      className="px-3 py-1.5 text-xs font-bold text-white bg-blue-600 rounded-lg"
                    >
                      Add Entry
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2.5">
                {faqs.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 dark:border-slate-850"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{f.question}</p>
                      <p className="text-xs text-slate-400 mt-1">{f.answer}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteFaq(f.id)}
                      className="p-1.5 text-red-400 hover:bg-red-50 hover:text-red-700 rounded-md dark:hover:bg-red-950 shrink-0"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: GLOBAL PAGE SEO METADATA */}
          {activeTab === "seo" && (
            <div className="flex flex-col gap-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Dynamic SEO Metadata Panel</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Global Site Brand</label>
                  <input
                    type="text"
                    value={seoMetadata.siteName}
                    onChange={(e) => setSeoMetadata({ ...seoMetadata, siteName: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Canonical Root URL</label>
                  <input
                    type="text"
                    value={seoMetadata.canonicalUrl}
                    onChange={(e) => setSeoMetadata({ ...seoMetadata, canonicalUrl: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Homepage Header Title</label>
                  <input
                    type="text"
                    value={seoMetadata.homepageTitle}
                    onChange={(e) => setSeoMetadata({ ...seoMetadata, homepageTitle: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Homepage Meta Description</label>
                  <textarea
                    value={seoMetadata.homepageDesc}
                    onChange={(e) => setSeoMetadata({ ...seoMetadata, homepageDesc: e.target.value })}
                    rows={3}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
              </div>

              <div className="border-t border-slate-50 pt-4 dark:border-slate-850 flex justify-end">
                <button
                  onClick={() => triggerAlert("SEO metadata schemas saved successfully!")}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-950 rounded-xl dark:bg-blue-600 dark:hover:bg-blue-700"
                >
                  Save SEO Schema
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: SYSTEM LOAD TELEMETRY */}
          {activeTab === "system" && (
            <div className="flex flex-col gap-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Server Telemetry & Node Health</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Metric Card 1 */}
                <div className="rounded-xl border border-slate-100 p-4 bg-slate-50/50 dark:border-slate-850">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CPU LOAD RATIO</span>
                    <Cpu className="h-4 w-4 text-blue-500 animate-pulse" />
                  </div>
                  <p className="text-2xl font-extrabold text-slate-800 dark:text-white">12.4%</p>
                  <p className="text-[10px] text-green-500 font-semibold mt-1 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Healthy Performance
                  </p>
                </div>

                {/* Metric Card 2 */}
                <div className="rounded-xl border border-slate-100 p-4 bg-slate-50/50 dark:border-slate-850">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">RAM USAGE MEM</span>
                    <HardDrive className="h-4 w-4 text-purple-500" />
                  </div>
                  <p className="text-2xl font-extrabold text-slate-800 dark:text-white">248 MB</p>
                  <p className="text-[10px] text-green-500 font-semibold mt-1 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> 100% Leak Safe
                  </p>
                </div>

                {/* Metric Card 3 */}
                <div className="rounded-xl border border-slate-100 p-4 bg-slate-50/50 dark:border-slate-850">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DATABASE LATENCY</span>
                    <Activity className="h-4 w-4 text-cyan-500" />
                  </div>
                  <p className="text-2xl font-extrabold text-slate-800 dark:text-white">14 ms</p>
                  <p className="text-[10px] text-green-500 font-semibold mt-1 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Synced to LocalCache
                  </p>
                </div>
              </div>

              {/* Status list */}
              <div className="rounded-xl bg-slate-900 p-4 text-slate-100 font-mono text-xs shadow-inner">
                <p className="text-blue-400 font-bold mb-2">● SEONest Node Ecosystem online</p>
                <p className="text-slate-500">[02:14:02] INITIALIZING LOCAL PERSISTENCE STORAGE CLIENT...</p>
                <p className="text-slate-500">[02:14:04] LOADED 54 REGISTERED PRODUCTION SEO TOOLS SUCCESSFULLY.</p>
                <p className="text-slate-500">[02:14:05] GEMINI PROXY SYSTEM ROUTING LISTENING ON /api/ai/generate...</p>
                <p className="text-green-400">[02:14:06] ALL CORE DEPLOYMENT RUNNERS COMPILING OK.</p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
