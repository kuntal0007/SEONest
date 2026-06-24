import React, { useState, useEffect, useRef } from "react";
import { Search, Sun, Moon, Sparkles, Globe, Laptop, HelpCircle, Code, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SEOTool } from "../types";
import { TOOLS } from "../data/seoData";

interface NavbarProps {
  currentScreen: string;
  setScreen: (screen: string) => void;
  selectedToolId: string | null;
  setToolId: (id: string | null) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({
  currentScreen,
  setScreen,
  selectedToolId,
  setToolId,
  isDarkMode,
  toggleDarkMode,
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<SEOTool[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSuggestions([]);
      return;
    }
    const filtered = TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5);
    setSuggestions(filtered);
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (suggestionRef.current && !suggestionRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectSuggestion = (toolId: string) => {
    setToolId(toolId);
    setScreen("tool");
    setSearchQuery("");
    setShowSuggestions(false);
  };

  const handleLogoClick = () => {
    setToolId(null);
    setScreen("landing");
  };

  return (
    <nav
      id="navbar-root"
      className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-all duration-300 dark:border-slate-800/80 dark:bg-slate-950/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={handleLogoClick}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 text-white shadow-md shadow-blue-500/10">
              <Globe className="h-5 w-5 animate-pulse" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400">
              SEONest
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => { setToolId(null); setScreen("landing"); }}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                currentScreen === "landing" && !selectedToolId
                  ? "bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => { setToolId("keyword-density"); setScreen("tool"); }}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                currentScreen === "tool"
                  ? "bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
              }`}
            >
              SEO Tools
            </button>
            <button
              onClick={() => { setToolId(null); setScreen("blog"); }}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                currentScreen === "blog"
                  ? "bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
              }`}
            >
              Blog
            </button>
            <button
              onClick={() => { setToolId(null); setScreen("admin"); }}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${
                currentScreen === "admin"
                  ? "bg-slate-100 text-purple-600 dark:bg-slate-800 dark:text-purple-400"
                  : "text-slate-600 hover:bg-slate-50 hover:text-purple-600 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-purple-400"
              }`}
            >
              <Code className="h-4 w-4" /> Admin Panel
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-md hidden sm:block" ref={suggestionRef}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search 50+ free SEO tools..."
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-10 pr-4 text-sm outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:focus:border-blue-500 dark:focus:bg-slate-950 dark:focus:ring-blue-900/30"
              />
            </div>

            {/* Global Search Suggestion Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 mt-2 w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50"
                >
                  <p className="px-3 py-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                    Suggested SEO Tools
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {suggestions.map((tool) => (
                      <button
                        key={tool.id}
                        onClick={() => handleSelectSuggestion(tool.id)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800 w-full transition-colors group"
                      >
                        <div>
                          <p className="font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {tool.name}
                          </p>
                          <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-1">
                            {tool.description}
                          </p>
                        </div>
                        <Sparkles className="h-3.5 w-3.5 text-slate-300 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Area (Theme and CTA buttons) */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Quick Demo Login / CTA */}
            <button
              onClick={() => { setToolId("ai-content-outline"); setScreen("tool"); }}
              className="hidden lg:inline-flex items-center gap-1 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
            >
              Get Started Free
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 bg-white px-4 py-4 shadow-inner dark:border-slate-900 dark:bg-slate-950 flex flex-col gap-3"
          >
            {/* Search (Mobile version) */}
            <div className="relative mb-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
              />
              {suggestions.length > 0 && (
                <div className="mt-2 rounded-xl border border-slate-100 bg-slate-50 p-1 dark:border-slate-900 dark:bg-slate-900">
                  {suggestions.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => {
                        handleSelectSuggestion(tool.id);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-white dark:hover:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                    >
                      {tool.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => { setToolId(null); setScreen("landing"); setMobileMenuOpen(false); }}
              className="px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl dark:text-slate-300 dark:hover:bg-slate-900"
            >
              Home
            </button>
            <button
              onClick={() => { setToolId("keyword-density"); setScreen("tool"); setMobileMenuOpen(false); }}
              className="px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl dark:text-slate-300 dark:hover:bg-slate-900"
            >
              SEO Tools
            </button>
            <button
              onClick={() => { setToolId(null); setScreen("blog"); setMobileMenuOpen(false); }}
              className="px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl dark:text-slate-300 dark:hover:bg-slate-900"
            >
              SEO Blog
            </button>
            <button
              onClick={() => { setToolId(null); setScreen("admin"); setMobileMenuOpen(false); }}
              className="px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl dark:text-slate-300 dark:hover:bg-slate-900 flex items-center gap-1"
            >
              <Code className="h-4 w-4 text-purple-500" /> Admin Dashboard
            </button>

            <button
              onClick={() => { setToolId("ai-content-outline"); setScreen("tool"); setMobileMenuOpen(false); }}
              className="w-full py-2.5 text-center text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-md"
            >
              Get Started Free
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
