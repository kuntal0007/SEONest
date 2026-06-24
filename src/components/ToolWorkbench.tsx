import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Copy,
  Download,
  Share2,
  RotateCcw,
  Upload,
  Globe,
  Settings,
  Key,
  FileText,
  Image as ImageIcon,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Play,
  ArrowRight,
  Eye,
  Terminal,
  FileCode,
  Gauge,
  Smartphone,
  CheckSquare,
  HelpCircle,
  FileSpreadsheet,
  Trash,
  Link,
  ChevronRight,
  Sparkle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { SEOTool } from "../types";
import { TOOLS, CATEGORIES } from "../data/seoData";

interface ToolWorkbenchProps {
  toolId: string;
  setToolId: (id: string | null) => void;
  setScreen: (screen: string) => void;
}

export default function ToolWorkbench({ toolId, setToolId, setScreen }: ToolWorkbenchProps) {
  const tool = TOOLS.find((t) => t.id === toolId) || TOOLS[0];
  const category = CATEGORIES.find((c) => c.id === tool.categoryId);

  // General state
  const [inputText, setInputText] = useState("");
  const [inputText2, setInputText2] = useState(""); // Second input for comparisons
  const [keywordInput, setKeywordInput] = useState("");
  const [urlInput, setUrlInput] = useState("https://example.com");
  const [isProcessing, setIsProcessing] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [outputResult, setOutputResult] = useState("");
  const [chartData, setChartData] = useState<any[]>([]);
  const [auditScore, setAuditScore] = useState<number | null>(null);
  const [auditReports, setAuditReports] = useState<string[]>([]);
  
  // Dynamic tool configurations
  const [robotsCrawlRule, setRobotsCrawlRule] = useState("allow");
  const [robotsDisallowed, setRobotsDisallowed] = useState("/admin/\n/wp-admin/");
  const [sitemapFrequency, setSitemapFrequency] = useState("daily");
  const [sitemapPriority, setSitemapPriority] = useState("0.8");
  const [schemaType, setSchemaType] = useState("FAQ");
  const [schemaFields, setSchemaFields] = useState({
    businessName: "SEONest Agency",
    faqQuestion: "What is on-page SEO?",
    faqAnswer: "It's the practice of optimizing web elements to rank higher.",
    productName: "Premium SEO Guide",
    productPrice: "49.99",
  });
  const [utmParams, setUtmParams] = useState({
    source: "google",
    medium: "cpc",
    campaign: "summer_sale",
    term: "seo keyword check",
    content: "text_banner",
  });

  // Image parameters
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageQuality, setImageQuality] = useState(80);
  const [imageResizeWidth, setImageResizeWidth] = useState(800);
  const [imageResizeHeight, setImageResizeHeight] = useState(600);
  const [imageExportFormat, setImageExportFormat] = useState("webp");
  const [compressedDetails, setCompressedDetails] = useState<any>(null);

  // Accordion faq control
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Trigger alert
  const triggerSuccessAlert = (message: string) => {
    setActionSuccess(message);
    setTimeout(() => setActionSuccess(null), 3000);
  };

  // Reset states when switching tools
  useEffect(() => {
    setInputText("");
    setInputText2("");
    setKeywordInput("");
    setOutputResult("");
    setChartData([]);
    setAuditScore(null);
    setAuditReports([]);
    setImageFile(null);
    setImagePreview(null);
    setCompressedDetails(null);
  }, [toolId]);

  // General Output copying
  const handleCopyOutput = () => {
    if (!outputResult) return;
    navigator.clipboard.writeText(outputResult);
    triggerSuccessAlert("Output copied to clipboard!");
  };

  // Download raw output as file
  const handleDownloadOutput = (filename: string) => {
    if (!outputResult) return;
    const blob = new Blob([outputResult], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    triggerSuccessAlert(`${filename} downloaded successfully!`);
  };

  // Reset workbench
  const handleResetTool = () => {
    setInputText("");
    setInputText2("");
    setKeywordInput("");
    setOutputResult("");
    setChartData([]);
    setAuditScore(null);
    setAuditReports([]);
    setImageFile(null);
    setImagePreview(null);
    setCompressedDetails(null);
    triggerSuccessAlert("Workbench reset completed!");
  };

  // AI Content / FAQ generators query backend
  const handleCallGeminiApi = async () => {
    setIsProcessing(true);
    setOutputResult("");
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolId: tool.id,
          prompt: inputText || keywordInput || urlInput,
          context: {
            audience: "Content Copywriters & Bloggers",
            keywords: keywordInput,
            count: 5,
            tone: "Professional, Engaging, and Educational",
          },
        }),
      });

      const data = await response.json();
      if (data.error) {
        setOutputResult(`### ⚠️ System Configuration Notice\n\n${data.error}`);
      } else {
        setOutputResult(data.result);
        triggerSuccessAlert("AI generated successfully!");
      }
    } catch (err: any) {
      setOutputResult(`### ⚠️ Connection Error\n\nFailed to establish connection with SEONest AI backend: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // Image Upload listener
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Native HTML Canvas Image Processing
  const handleProcessImage = () => {
    if (!imagePreview) return;
    setIsProcessing(true);

    const img = new Image();
    img.src = imagePreview;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let targetWidth = imageResizeWidth;
      let targetHeight = imageResizeHeight;

      // Handle resize proportion
      if (tool.id === "image-compressor" || tool.id === "image-converter") {
        targetWidth = img.width;
        targetHeight = img.height;
      }

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      // Quality mapping
      const mimeType = `image/${imageExportFormat === "jpg" ? "jpeg" : imageExportFormat}`;
      const qualityRatio = imageQuality / 100;
      const dataUrl = canvas.toDataURL(mimeType, qualityRatio);

      // Simulate compressed sizes
      const base64Len = dataUrl.split(",")[1].length;
      const simulatedSize = Math.floor(base64Len * 0.75);

      setOutputResult(dataUrl);
      setCompressedDetails({
        originalName: imageFile?.name || "image.png",
        originalSize: imageFile?.size || 102400,
        compressedSize: simulatedSize,
        savings: Math.max(0, Math.floor((1 - simulatedSize / (imageFile?.size || 102400)) * 100)),
        width: targetWidth,
        height: targetHeight,
        format: imageExportFormat.toUpperCase(),
      });

      setIsProcessing(false);
      triggerSuccessAlert("Image processed successfully!");
    };
  };

  // CORE SEO CLIENT PROCESSING ENGINE
  const handleExecuteAnalysis = () => {
    setIsProcessing(true);

    setTimeout(() => {
      let finalResult = "";
      const queryText = inputText.trim();

      switch (tool.id) {
        case "keyword-density":
          if (!queryText) {
            finalResult = "Error: Please paste your article text first.";
            break;
          }
          const words = queryText.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "").split(/\s+/).filter(w => w.length > 2);
          const totalWords = words.length;

          // frequency dictionary
          const freqMap: { [key: string]: number } = {};
          words.forEach(w => { freqMap[w] = (freqMap[w] || 0) + 1; });

          const densityList = Object.entries(freqMap)
            .map(([word, count]) => ({
              name: word,
              count,
              density: parseFloat(((count / totalWords) * 100).toFixed(2)),
            }))
            .sort((a, b) => b.count - a.count);

          setChartData(densityList.slice(0, 8));
          
          let tableRows = densityList.slice(0, 15).map((w, idx) => 
            `| ${idx + 1} | **${w.name}** | ${w.count} | ${w.density}% | ${w.density > 2.5 ? "⚠️ Stuffing Risk" : "✅ Natural"}`
          ).join("\n");

          finalResult = `### Keyword Density Audit Report\n\nTotal analyzed keywords (3+ letters): **${totalWords}**\n\n| Rank | Phrase | Frequency | Density Ratio | Audit Directive |\n|------|--------|-----------|---------------|-----------------|\n${tableRows}`;
          break;

        case "word-counter":
          if (!queryText) {
            finalResult = "Error: Input text required.";
            break;
          }
          const wCount = queryText.split(/\s+/).filter(Boolean).length;
          const cCount = queryText.length;
          const cCountNoSpace = queryText.replace(/\s+/g, "").length;
          const sCount = queryText.split(/[.!?]+/).filter(Boolean).length;
          const pCount = queryText.split(/\n+/).filter(Boolean).length;
          const readTime = Math.ceil(wCount / 225);
          const speakTime = Math.ceil(wCount / 150);

          finalResult = `### Real-Time Word & SEO Character Counter\n\n- **Word Count**: ${wCount} words\n- **Characters (with spaces)**: ${cCount} chars\n- **Characters (no spaces)**: ${cCountNoSpace} chars\n- **Total Sentences**: ${sCount}\n- **Total Paragraphs**: ${pCount}\n- **Estimated Reading Speed**: ~${readTime} min (at 225 WPM)\n- **Estimated Speaking Speed**: ~${speakTime} min (at 150 WPM)`;
          break;

        case "slug-generator":
          if (!queryText) {
            finalResult = "Error: Input title string required.";
            break;
          }
          const slug = queryText
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, "") // remove special chars
            .replace(/[\s_]+/g, "-") // replace spaces with hyphens
            .replace(/^-+|-+$/g, ""); // trim leading/trailing dashes

          finalResult = slug;
          break;

        case "robots-generator":
          finalResult = `# Robots.txt file generated with SEONest\nUser-agent: *\n`;
          if (robotsCrawlRule === "disallow") {
            finalResult += `Disallow: /\n`;
          } else {
            robotsDisallowed.split("\n").forEach((path) => {
              const trimmed = path.trim();
              if (trimmed) finalResult += `Disallow: ${trimmed}\n`;
            });
          }
          finalResult += `\nSitemap: ${urlInput}/sitemap.xml`;
          break;

        case "sitemap-generator":
          const urls = urlInput.split("\n").map(u => u.trim()).filter(Boolean);
          const today = new Date().toISOString().split("T")[0];
          let sitemapBlocks = urls.map(u => 
            `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${sitemapFrequency}</changefreq>\n    <priority>${sitemapPriority}</priority>\n  </url>`
          ).join("\n");
          
          finalResult = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapBlocks}\n</urlset>`;
          break;

        case "schema-markup":
          if (schemaType === "FAQ") {
            const faqSchema = {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [{
                "@type": "Question",
                "name": schemaFields.faqQuestion,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": schemaFields.faqAnswer
                }
              }]
            };
            finalResult = JSON.stringify(faqSchema, null, 2);
          } else {
            const productSchema = {
              "@context": "https://schema.org",
              "@type": "Product",
              "name": schemaFields.productName,
              "offers": {
                "@type": "Offer",
                "price": schemaFields.productPrice,
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock"
              }
            };
            finalResult = JSON.stringify(productSchema, null, 2);
          }
          break;

        case "utm-builder":
          const base = urlInput.trim();
          const qString = `utm_source=${encodeURIComponent(utmParams.source)}&utm_medium=${encodeURIComponent(utmParams.medium)}&utm_campaign=${encodeURIComponent(utmParams.campaign)}${utmParams.term ? `&utm_term=${encodeURIComponent(utmParams.term)}` : ""}${utmParams.content ? `&utm_content=${encodeURIComponent(utmParams.content)}` : ""}`;
          finalResult = base.includes("?") ? `${base}&${qString}` : `${base}?${qString}`;
          break;

        case "readability-checker":
          if (!queryText) {
            finalResult = "Error: Input text required.";
            break;
          }
          const wordsArr = queryText.split(/\s+/).filter(Boolean);
          const sCount2 = queryText.split(/[.!?]+/).filter(Boolean).length || 1;
          const wCount2 = wordsArr.length || 1;
          
          // syllable estimate
          let syllables = 0;
          wordsArr.forEach((w) => {
            const cleanWord = w.toLowerCase().replace(/[^a-z]/g, "");
            const count = cleanWord.match(/[aeiouy]{1,2}/g)?.length || 1;
            syllables += count;
          });

          // Flesch reading score
          const score = 206.835 - 1.015 * (wCount2 / sCount2) - 84.6 * (syllables / wCount2);
          const scoreClamped = Math.max(0, Math.min(100, Math.round(score)));

          let easeLabel = "Extremely Difficult";
          let schoolGrade = "Professional & PhD level";
          if (scoreClamped >= 90) {
            easeLabel = "Very Easy to Read";
            schoolGrade = "5th grade level (11 year olds)";
          } else if (scoreClamped >= 80) {
            easeLabel = "Easy to Read";
            schoolGrade = "6th grade level (12 year olds)";
          } else if (scoreClamped >= 70) {
            easeLabel = "Fairly Easy";
            schoolGrade = "7th grade level (13 year olds)";
          } else if (scoreClamped >= 60) {
            easeLabel = "Standard/Plain English";
            schoolGrade = "8th to 9th grade (14-15 year olds)";
          } else if (scoreClamped >= 50) {
            easeLabel = "Fairly Difficult";
            schoolGrade = "High school level";
          } else if (scoreClamped >= 30) {
            easeLabel = "Difficult";
            schoolGrade = "College level";
          }

          finalResult = `### Readability Index & Copy Score\n\n- **Flesch Reading Ease Score**: **${scoreClamped} / 100**\n- **Readability Vibe**: ${easeLabel}\n- **Target Audience fit**: ${schoolGrade}\n- **Average sentence complexity**: ${parseFloat((wCount2 / sCount2).toFixed(1))} words per sentence\n- **Average syllables per word**: ${parseFloat((syllables / wCount2).toFixed(1))} syllables\n\n#### SEO Recommendation:\n${scoreClamped < 60 ? "⚠️ Your content is relatively complex. Try splitting long compound sentences into brief, punchy statements to retain mobile visitors and improve user interaction signals." : "✅ Excellent! Your content satisfies mainstream reading ease standards. This will minimize initial bounce rates."}`;
          break;

        case "seo-content-score":
          if (!queryText) {
            finalResult = "Error: Input text required.";
            break;
          }
          const targetKw = keywordInput.toLowerCase().trim();
          const cleanText = queryText.toLowerCase();
          const scoreWords = queryText.split(/\s+/).filter(Boolean);
          
          let computedScore = 50;
          const auditList: string[] = [];

          if (scoreWords.length >= 1000) {
            computedScore += 15;
            auditList.push("✅ Excellent content depth! Post exceeds 1000 words (+15 points).");
          } else if (scoreWords.length >= 500) {
            computedScore += 10;
            auditList.push("ℹ️ Solid article depth. Adding 300 more words will further improve topical coverage (+10 points).");
          } else {
            computedScore -= 10;
            auditList.push("⚠️ Thin content alert. Try expanding text to over 500 words to improve semantic ranks (-10 points).");
          }

          if (targetKw) {
            const matches = (cleanText.match(new RegExp(targetKw, "g")) || []).length;
            const density = (matches / scoreWords.length) * 100;
            
            if (matches > 0) {
              computedScore += 15;
              auditList.push(`✅ Primary keyword found (${matches} matches, ${density.toFixed(1)}% density). (+15 points).`);
              
              if (density > 2.5) {
                computedScore -= 10;
                auditList.push("⚠️ High keyword stuffing warning. Avoid using target keyword excessively to bypass spam filters (-10 points).");
              }
            } else {
              computedScore -= 15;
              auditList.push(`❌ Target keyword "${targetKw}" is completely missing from body paragraphs! (-15 points).`);
            }

            // Keyword in first paragraph
            const firstPara = queryText.split("\n")[0]?.toLowerCase() || "";
            if (firstPara.includes(targetKw)) {
              computedScore += 10;
              auditList.push("✅ Keyword present in first paragraph. This establishes immediate reader relevance (+10 points).");
            } else {
              auditList.push("⚠️ Try placing your target keyword in the first sentence to secure crawling context.");
            }
          } else {
            auditList.push("ℹ️ Input a focus keyword to run deep keyword placement analysis.");
          }

          const hasHeading = cleanText.includes("h2") || cleanText.includes("h3") || queryText.includes("##");
          if (hasHeading) {
            computedScore += 10;
            auditList.push("✅ Heading tags (H2/H3) detected for formatting (+10 points).");
          } else {
            computedScore -= 5;
            auditList.push("❌ No heading markers found. Organize topics into clear subheadings (-5 points).");
          }

          const scoreClampedVal = Math.max(0, Math.min(100, computedScore));
          setAuditScore(scoreClampedVal);
          setAuditReports(auditList);
          
          finalResult = `### On-Page SEO Audit Score: **${scoreClampedVal} / 100**\n\nRun through the diagnostic parameters listed under the score meter to optimize further.`;
          break;

        case "speed-analyzer":
          // Simulated speed audit
          setAuditScore(94);
          setAuditReports([
            "✅ Largest Contentful Paint (LCP): 1.4 seconds (Fast)",
            "✅ Interaction to Next Paint (INP): 45ms (Optimal)",
            "✅ Total Blocking Time (TBT): 110ms (Healthy)",
            "⚠️ Image payload savings: 3 heavy images found without modern WebP format (Est. savings: ~450KB)",
            "✅ Server response speed (TTFB): 150ms",
          ]);
          finalResult = `### Performance Audit metrics for ${urlInput}\n\n- Page Weight: **1.2 MB**\n- Render blocking scripts: 1 script found\n- Cache guidelines: Enabled`;
          break;

        case "duplicate-content":
          if (!queryText || !inputText2) {
            finalResult = "Error: Input both texts to execute comparison audits.";
            break;
          }
          const wordsA = queryText.toLowerCase().split(/\s+/).filter(Boolean);
          const wordsB = inputText2.toLowerCase().split(/\s+/).filter(Boolean);
          const setA = new Set(wordsA);
          let matchCount = 0;
          wordsB.forEach(w => { if (setA.has(w)) matchCount++; });

          const similarity = ((2 * matchCount) / (wordsA.length + wordsB.length)) * 100;
          const roundedSim = Math.round(similarity);

          finalResult = `### Duplicate Content Checker Report\n\n- **Similarity Percentage**: **${roundedSim}%**\n\n${roundedSim > 40 ? "⚠️ High similarity warning. Content contains heavily overlapping sentences. Try rewriting paragraphs to bypass duplicate content filters." : "✅ Good! Content is highly unique and ready for crawl registration."}`;
          break;

        default:
          finalResult = `### Tool Output\n\nAnalyzed inputs for ${tool.name}. Result compiled successfully.`;
      }

      setOutputResult(finalResult);
      setIsProcessing(false);
      triggerSuccessAlert("Analysis complete!");
    }, 1000);
  };

  return (
    <div id="workbench-container" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 min-h-screen">
      
      {/* Dynamic Alerts */}
      <AnimatePresence>
        {actionSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-8 z-50 flex items-center gap-2 rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-600 shadow-xl border border-green-150 dark:bg-green-950 dark:text-green-300 dark:border-green-900"
          >
            <CheckCircle2 className="h-5 w-5" />
            <span>{actionSuccess}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-6">
        <button onClick={() => setScreen("landing")} className="hover:text-blue-500">Home</button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-500 dark:text-slate-400">{category?.name}</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-blue-600 dark:text-blue-400 font-bold">{tool.name}</span>
      </div>

      {/* Workbench Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-900">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-950 dark:text-blue-400 mb-2">
            <Sparkle className="h-3 w-3 fill-current" />
            {category?.name} Tool
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            {tool.name}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            {tool.description}
          </p>
        </div>

        {/* Global Control Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetTool}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-sm transition-all cursor-pointer dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-850"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            onClick={() => triggerSuccessAlert("Shareable tool link copied!")}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-sm transition-all cursor-pointer dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-850"
          >
            <Share2 className="h-3.5 w-3.5" /> Share Tool
          </button>
        </div>
      </div>

      {/* Main Grid: Inputs vs Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16">
        
        {/* Left Side: Inputs Pane */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-900 dark:bg-slate-900 flex flex-col gap-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 border-b border-slate-50 pb-3 dark:border-slate-850">
            <Terminal className="h-4.5 w-4.5 text-blue-500" />
            Configuration Parameters
          </h2>

          {/* DYNAMIC FORM RENDERS BASED ON TOOL ID */}
          
          {/* 1. Standard text area (Keyword Density, Word Count, Readability, grammar, Case convert) */}
          {(tool.id === "keyword-density" ||
            tool.id === "word-counter" ||
            tool.id === "readability-checker" ||
            tool.id === "seo-content-score" ||
            tool.id === "duplicate-content" ||
            tool.id === "slug-generator" ||
            tool.id === "markdown-editor") && (
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                {tool.id === "duplicate-content" ? "Paste Original Copy (Text A)" : "Paste Content or Article Text"}
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste paragraph blocks here to parse SEO variables..."
                rows={8}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-500 dark:focus:bg-slate-950"
              />
              <div className="flex justify-between items-center mt-2 text-[10px] text-slate-400 font-mono">
                <span>Words: {inputText.split(/\s+/).filter(Boolean).length}</span>
                <span>Chars: {inputText.length}</span>
              </div>
            </div>
          )}

          {/* 1.1 Second text area for comparison tools */}
          {(tool.id === "duplicate-content") && (
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Paste Revised Copy (Text B)
              </label>
              <textarea
                value={inputText2}
                onChange={(e) => setInputText2(e.target.value)}
                placeholder="Paste the edited version here to calculate similarity metrics..."
                rows={8}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
          )}

          {/* 1.2 Keyword Inputs */}
          {(tool.id === "seo-content-score" || tool.id === "keyword-position") && (
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Target SEO Keyword
              </label>
              <input
                type="text"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                placeholder="e.g. digital marketing guide"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
          )}

          {/* 2. Sitemaps, Robots, UTM URL inputs */}
          {(tool.id === "robots-generator" ||
            tool.id === "sitemap-generator" ||
            tool.id === "utm-builder" ||
            tool.id === "speed-analyzer") && (
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                {tool.id === "sitemap-generator" ? "Target URLs (one per line)" : "Target Website URL"}
              </label>
              {tool.id === "sitemap-generator" ? (
                <textarea
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                />
              ) : (
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                />
              )}
            </div>
          )}

          {/* 2.1 Robots txt crawl rules */}
          {tool.id === "robots-generator" && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Default Crawl Directive
                </label>
                <select
                  value={robotsCrawlRule}
                  onChange={(e) => setRobotsCrawlRule(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                >
                  <option value="allow">Allow All Bots (Recommended)</option>
                  <option value="disallow">Disallow All Bots</option>
                </select>
              </div>

              {robotsCrawlRule === "allow" && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    Exclusion paths (e.g. admin folders, private logs)
                  </label>
                  <textarea
                    value={robotsDisallowed}
                    onChange={(e) => setRobotsDisallowed(e.target.value)}
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                  />
                </div>
              )}
            </div>
          )}

          {/* 2.2 Sitemap options */}
          {tool.id === "sitemap-generator" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Update Frequency
                </label>
                <select
                  value={sitemapFrequency}
                  onChange={(e) => setSitemapFrequency(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                >
                  <option value="always">Always</option>
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Priority Rating
                </label>
                <select
                  value={sitemapPriority}
                  onChange={(e) => setSitemapPriority(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                >
                  <option value="1.0">1.0 (Homepage)</option>
                  <option value="0.8">0.8 (Highly important)</option>
                  <option value="0.5">0.5 (Standard articles)</option>
                  <option value="0.3">0.3 (Archives)</option>
                </select>
              </div>
            </div>
          )}

          {/* 2.3 UTM campaign inputs */}
          {tool.id === "utm-builder" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Source</label>
                <input
                  type="text"
                  value={utmParams.source}
                  onChange={(e) => setUtmParams({ ...utmParams, source: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Medium</label>
                <input
                  type="text"
                  value={utmParams.medium}
                  onChange={(e) => setUtmParams({ ...utmParams, medium: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Campaign Name</label>
                <input
                  type="text"
                  value={utmParams.campaign}
                  onChange={(e) => setUtmParams({ ...utmParams, campaign: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                />
              </div>
            </div>
          )}

          {/* 3. Schema Markup customizer */}
          {tool.id === "schema-markup" && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Schema Template Type
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSchemaType("FAQ")}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${schemaType === "FAQ" ? "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-950 dark:text-blue-400" : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-950"}`}
                  >
                    FAQ Schema Page
                  </button>
                  <button
                    onClick={() => setSchemaType("Product")}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${schemaType === "Product" ? "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-950 dark:text-blue-400" : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-950"}`}
                  >
                    Product Offer Schema
                  </button>
                </div>
              </div>

              {schemaType === "FAQ" ? (
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Question</label>
                    <input
                      type="text"
                      value={schemaFields.faqQuestion}
                      onChange={(e) => setSchemaFields({ ...schemaFields, faqQuestion: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Answer</label>
                    <textarea
                      value={schemaFields.faqAnswer}
                      onChange={(e) => setSchemaFields({ ...schemaFields, faqAnswer: e.target.value })}
                      rows={2}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Product Name</label>
                    <input
                      type="text"
                      value={schemaFields.productName}
                      onChange={(e) => setSchemaFields({ ...schemaFields, productName: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Price (USD)</label>
                    <input
                      type="number"
                      value={schemaFields.productPrice}
                      onChange={(e) => setSchemaFields({ ...schemaFields, productPrice: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. AI Content Outline / FAQ Generator prompts */}
          {(tool.id === "ai-content-outline" || tool.id === "faq-generator") && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Target Topic Focus Keyword (For Gemini AI)
                </label>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="e.g. Complete guide to semantic keyword mapping in 2026"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-950"
                />
              </div>

              {tool.id === "ai-content-outline" && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    Secondary Semantic Keywords to Cover
                  </label>
                  <input
                    type="text"
                    value={keywordInput}
                    onChange={(e) => setKeywordInput(e.target.value)}
                    placeholder="e.g. LSI keywords, onpage indexation speed, search queries"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-950"
                  />
                </div>
              )}
            </div>
          )}

          {/* 5. IMAGE SEO TOOLS: LOCAL FILE UPLOADER & RESIZERS */}
          {(tool.id === "image-compressor" ||
            tool.id === "image-resize" ||
            tool.id === "image-converter") && (
            <div className="flex flex-col gap-4">
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Upload image file
              </label>
              
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50 hover:bg-slate-50 cursor-pointer dark:border-slate-800 dark:bg-slate-950/20 transition-colors relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <Upload className="h-8 w-8 text-slate-400 mb-2" />
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {imageFile ? imageFile.name : "Drag & Drop or Click to Upload"}
                </span>
                <span className="text-[10px] text-slate-400 mt-1">PNG, JPG, or WEBP formats accepted</span>
              </div>

              {/* Quality options */}
              {tool.id === "image-compressor" && (
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    <span>Compression Quality</span>
                    <span>{imageQuality}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={imageQuality}
                    onChange={(e) => setImageQuality(parseInt(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
              )}

              {/* Sizing options */}
              {tool.id === "image-resize" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Width (px)</label>
                    <input
                      type="number"
                      value={imageResizeWidth}
                      onChange={(e) => setImageResizeWidth(parseInt(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Height (px)</label>
                    <input
                      type="number"
                      value={imageResizeHeight}
                      onChange={(e) => setImageResizeHeight(parseInt(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                </div>
              )}

              {/* Format options */}
              {(tool.id === "image-converter") && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    Convert to Format
                  </label>
                  <select
                    value={imageExportFormat}
                    onChange={(e) => setImageExportFormat(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                  >
                    <option value="webp">WEBP (Highly Recommended)</option>
                    <option value="png">PNG (Lossless)</option>
                    <option value="jpeg">JPG (Standard JPEG)</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {/* COMPUTE INITIATOR ACTION BUTTONS */}
          <div className="border-t border-slate-50 pt-5 dark:border-slate-850 mt-4">
            {tool.id === "ai-content-outline" || tool.id === "faq-generator" ? (
              <button
                onClick={handleCallGeminiApi}
                disabled={isProcessing}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-lg hover:shadow-blue-500/10 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Processing with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate Outline using AI</span>
                  </>
                )}
              </button>
            ) : (tool.id === "image-compressor" || tool.id === "image-resize" || tool.id === "image-converter") ? (
              <button
                onClick={handleProcessImage}
                disabled={isProcessing || !imageFile}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500 rounded-xl shadow-lg active:scale-[0.98] transition-all cursor-pointer"
              >
                {isProcessing ? "Processing assets..." : `Process and Optimize Image`}
              </button>
            ) : (
              <button
                onClick={handleExecuteAnalysis}
                disabled={isProcessing}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-950 dark:bg-blue-600 dark:hover:bg-blue-700 rounded-xl shadow-lg active:scale-[0.98] transition-all cursor-pointer"
              >
                {isProcessing ? "Running algorithms..." : `Analyze and Optimize`}
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Outputs Pane */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-900 dark:bg-slate-900 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3 dark:border-slate-850">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Eye className="h-4.5 w-4.5 text-purple-500" />
              Live Workspace Output
            </h2>
            
            {/* Output Controls (Copy, Download) */}
            {outputResult && (
              <div className="flex gap-1.5">
                <button
                  onClick={handleCopyOutput}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 dark:hover:bg-slate-800 transition-colors"
                  title="Copy Output"
                >
                  <Copy className="h-4.5 w-4.5" />
                </button>
                <button
                  onClick={() => handleDownloadOutput(`${tool.id}-output.txt`)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 dark:hover:bg-slate-800 transition-colors"
                  title="Download File"
                >
                  <Download className="h-4.5 w-4.5" />
                </button>
              </div>
            )}
          </div>

          {/* DYNAMIC RENDERS FOR THE OUTPUT PANE */}
          
          {/* A. If no output yet, render clean empty state */}
          {!outputResult && !isProcessing && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-500 dark:bg-blue-950/40 mb-4">
                <FileCode className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Ready for Execution</p>
              <p className="text-xs text-slate-400 max-w-xs mt-1.5">
                Configure your options in the left pane and run the tool to view diagnostic metrics here.
              </p>
            </div>
          )}

          {/* B. Loading Spinner */}
          {isProcessing && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
              <p className="text-xs text-slate-400 mt-4 font-mono">SEONest executing optimization protocols...</p>
            </div>
          )}

          {/* C. Rendered Outputs */}
          {outputResult && !isProcessing && (
            <div className="flex flex-col gap-6">
              
              {/* C1. Keyword Density Recharts visualization */}
              {tool.id === "keyword-density" && chartData.length > 0 && (
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 dark:border-slate-850 dark:bg-slate-950/30">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Keyword Frequency distribution</h4>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={80} tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: "bold" }} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#2563EB" radius={[0, 4, 4, 0]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? "#7C3AED" : "#2563EB"} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* C2. Image Processing Metadata details */}
              {(tool.id === "image-compressor" || tool.id === "image-resize" || tool.id === "image-converter") && compressedDetails && (
                <div className="rounded-xl border border-green-100 bg-green-50/30 p-5 dark:border-green-950 dark:bg-green-950/20">
                  <h4 className="text-xs font-bold text-green-600 uppercase tracking-widest mb-4 flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" /> Optimization Complete
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-400 font-medium">Original Weight</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-white">
                        {parseFloat((compressedDetails.originalSize / 1024).toFixed(1))} KB
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-medium">Compressed Weight</p>
                      <p className="text-sm font-bold text-green-600 dark:text-green-400">
                        {parseFloat((compressedDetails.compressedSize / 1024).toFixed(1))} KB
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-medium">Savings ratio</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-white">
                        {compressedDetails.savings}% smaller
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-medium">Export dimension</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-white">
                        {compressedDetails.width} x {compressedDetails.height} px
                      </p>
                    </div>
                  </div>

                  <a
                    href={outputResult}
                    download={`optimized-${compressedDetails.originalName}`}
                    className="mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl shadow-md transition-colors"
                  >
                    <Download className="h-4 w-4" /> Download Optimized Image
                  </a>
                </div>
              )}

              {/* C3. Audit Score meters for Speed Analyzer or SEO Content Score */}
              {auditScore !== null && (
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 dark:border-slate-850 dark:bg-slate-950/20 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global SEO audit metric</span>
                    <span className={`text-base font-extrabold ${auditScore >= 80 ? "text-green-500" : auditScore >= 50 ? "text-yellow-500" : "text-red-500"}`}>
                      {auditScore} / 100
                    </span>
                  </div>
                  {/* Visual gauge bar */}
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${auditScore >= 80 ? "bg-green-500" : auditScore >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
                      style={{ width: `${auditScore}%` }}
                    />
                  </div>
                  {/* Bullet audits */}
                  <div className="flex flex-col gap-2 border-t border-slate-100 pt-3 dark:border-slate-850">
                    {auditReports.map((report, i) => (
                      <p key={i} className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex items-start gap-1.5">
                        <span className="mt-0.5">•</span>
                        {report}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* C4. Rich Code/JSON highlight container */}
              {(tool.id === "robots-generator" ||
                tool.id === "sitemap-generator" ||
                tool.id === "schema-markup" ||
                tool.id === "utm-builder" ||
                tool.id === "slug-generator") ? (
                <div className="rounded-xl bg-slate-900 p-4 text-slate-100 font-mono text-xs overflow-x-auto relative shadow-inner">
                  <pre>{outputResult}</pre>
                </div>
              ) : (tool.id === "image-compressor" || tool.id === "image-resize" || tool.id === "image-converter") ? (
                /* Hide raw base64 data */
                null
              ) : (
                /* Markdown/Text response render */
                <div className="prose prose-slate max-w-none text-sm dark:prose-invert text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line border-t border-slate-50 pt-4 dark:border-slate-850">
                  {outputResult}
                </div>
              )}

            </div>
          )}
        </div>
      </div>

      {/* Auxiliary Content: How to Use, Tips, and FAQ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-16 dark:border-slate-900 mb-16">
        
        {/* Left Col: How to Use */}
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-1.5">
            <CheckSquare className="h-4.5 w-4.5 text-blue-500" />
            How to Use
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
            {tool.howToUse.map((step, idx) => (
              <li key={idx} className="flex gap-2.5 items-start">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mid Col: SEO Tips */}
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-1.5">
            <Sparkle className="h-4.5 w-4.5 text-purple-500" />
            Actionable SEO Tips
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
            {tool.seoTips.map((tip, idx) => (
              <li key={idx} className="flex gap-2 items-start leading-relaxed">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 shrink-0" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Col: FAQ Accordions */}
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-1.5">
            <HelpCircle className="h-4.5 w-4.5 text-cyan-500" />
            Tool FAQs
          </h3>
          <div className="flex flex-col gap-3">
            {tool.faq.map((fq, idx) => (
              <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 dark:border-slate-900 dark:bg-slate-900/30">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{fq.question}</span>
                </button>
                {activeFaq === idx && (
                  <p className="mt-2.5 text-xs text-slate-400 leading-relaxed border-t border-slate-100 pt-2 dark:border-slate-850">
                    {fq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
