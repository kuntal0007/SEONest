import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import ToolWorkbench from "./components/ToolWorkbench";
import BlogSection from "./components/BlogSection";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  const [screen, setScreen] = useState<string>("landing");
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);
  
  // Dark mode handler
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const cached = localStorage.getItem("seonest-theme");
    if (cached) return cached === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("seonest-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("seonest-theme", "light");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="min-h-screen font-sans bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-slate-100 selection:bg-blue-500/20 transition-colors duration-300">
      {/* 1. STICKY NAVBAR */}
      <Navbar
        currentScreen={screen}
        setScreen={setScreen}
        selectedToolId={selectedToolId}
        setToolId={setSelectedToolId}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* 2. ROUTED SCREEN PORT */}
      <main id="main-content-port" className="relative">
        {screen === "landing" && !selectedToolId && (
          <LandingPage setScreen={setScreen} setToolId={setSelectedToolId} />
        )}

        {screen === "tool" && selectedToolId && (
          <ToolWorkbench
            toolId={selectedToolId}
            setToolId={setSelectedToolId}
            setScreen={setScreen}
          />
        )}

        {screen === "blog" && (
          <BlogSection onBackToHome={() => { setSelectedToolId(null); setScreen("landing"); }} />
        )}

        {screen === "admin" && (
          <AdminPanel />
        )}
      </main>
    </div>
  );
}
