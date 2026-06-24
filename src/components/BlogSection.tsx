import React, { useState, useEffect } from "react";
import { Search, Calendar, User, Clock, ArrowLeft, ChevronRight, Tag, Share2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SEOBlogPost } from "../types";
import { BLOG_POSTS } from "../data/seoData";

interface BlogSectionProps {
  onBackToHome: () => void;
}

export default function BlogSection({ onBackToHome }: BlogSectionProps) {
  const [posts, setPosts] = useState<SEOBlogPost[]>(BLOG_POSTS);
  const [selectedPost, setSelectedPost] = useState<SEOBlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [copiedLink, setCopiedLink] = useState(false);

  // Categories extracted dynamically from posts
  const categories = ["all", ...new Set(BLOG_POSTS.map((p) => p.category))];

  useEffect(() => {
    let filtered = BLOG_POSTS;

    if (activeCategory !== "all") {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim() !== "") {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setPosts(filtered);
  }, [searchQuery, activeCategory]);

  const handleSharePost = (slug: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/blog/${slug}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div id="blog-section-root" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 text-slate-850 dark:bg-slate-950 dark:text-slate-100 min-h-screen">
      
      {/* Alert Banner */}
      <AnimatePresence>
        {copiedLink && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-8 z-50 flex items-center gap-1.5 rounded-xl bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-600 shadow-xl dark:bg-blue-950 dark:text-blue-400"
          >
            <span>Shareable link copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!selectedPost ? (
          /* BLOG LIST VIEW */
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header */}
            <div className="mb-12 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-950 dark:text-blue-400 mb-3">
                <Sparkles className="h-3 w-3 fill-current" />
                Expert SEO Insights
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                SEONest SEO & Copywriting Blog
              </h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
                Stay updated with modern search engine algorithms, technical crawling directives, and professional conversion rate optimization tricks.
              </p>
            </div>

            {/* Filter and Search Bar */}
            <div className="mb-10 flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-100 pb-6 dark:border-slate-900">
              {/* Category tabs */}
              <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl dark:bg-slate-900 w-full md:w-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                      activeCategory === cat
                        ? "bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400"
                        : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200"
                    }`}
                  >
                    {cat === "all" ? "All Posts" : cat}
                  </button>
                ))}
              </div>

              {/* Search query input */}
              <div className="relative w-full md:max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-10 pr-4 text-xs outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900"
                />
              </div>
            </div>

            {/* Posts Grid */}
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    onClick={() => {
                      setSelectedPost(post);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer dark:border-slate-900 dark:bg-slate-900"
                  >
                    <div>
                      {/* Thumbnail */}
                      <div className="h-48 w-full overflow-hidden bg-slate-100">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
                          <span className="flex items-center gap-1">
                            <Tag className="h-3 w-3" />
                            {post.category}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {post.title}
                        </h3>
                        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-slate-50 dark:border-slate-850 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                      <span className="flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No blog posts found</p>
                <p className="text-xs text-slate-400 max-w-xs mt-1">Try adjusting your filters or query keywords.</p>
              </div>
            )}
          </motion.div>
        ) : (
          /* SINGLE BLOG ARTICLE VIEW */
          <motion.div
            key="article"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="max-w-3xl mx-auto"
          >
            {/* Back button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-sm cursor-pointer mb-8 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
            </button>

            {/* Article Header */}
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {selectedPost.category}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl leading-tight">
                {selectedPost.title}
              </h1>

              {/* Author & Publishing metadata */}
              <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-slate-100 py-4 text-xs text-slate-400 font-medium dark:border-slate-900">
                <div className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  <span className="text-slate-700 dark:text-slate-300">By {selectedPost.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>Published {selectedPost.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{selectedPost.readTime} reading depth</span>
                </div>
                <button
                  onClick={() => handleSharePost(selectedPost.slug)}
                  className="ml-auto flex items-center gap-1 hover:text-blue-500 transition-colors"
                >
                  <Share2 className="h-4 w-4" /> Share Post
                </button>
              </div>
            </div>

            {/* Banner image */}
            <div className="h-[320px] w-full rounded-2xl overflow-hidden mb-10 bg-slate-100 shadow-sm">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Content Body Rendering parsed markdown */}
            <div className="prose prose-slate max-w-none text-slate-700 dark:prose-invert dark:text-slate-300 leading-relaxed whitespace-pre-line text-sm md:text-base border-b border-slate-100 pb-10 dark:border-slate-900">
              {selectedPost.content}
            </div>

            {/* Tags footer */}
            <div className="mt-8 flex flex-wrap gap-2">
              {selectedPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 dark:bg-slate-900 dark:text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Related Posts Suggestions */}
            <div className="mt-16 border-t border-slate-100 pt-12 dark:border-slate-900">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Related SEO Insights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {BLOG_POSTS.filter((p) => p.id !== selectedPost.id)
                  .slice(0, 2)
                  .map((rp) => (
                    <div
                      key={rp.id}
                      onClick={() => {
                        setSelectedPost(rp);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm hover:shadow-md cursor-pointer flex gap-4 items-center dark:border-slate-900 dark:bg-slate-900"
                    >
                      <div className="h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-slate-100">
                        <img src={rp.image} alt={rp.title} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug hover:text-blue-500">
                          {rp.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 mt-1 block">{rp.date}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
