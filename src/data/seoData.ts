import { SEOToolCategory, SEOTool, SEOBlogPost, SEOFAQ, Testimonial } from "../types";

export const CATEGORIES: SEOToolCategory[] = [
  {
    id: "keyword-content",
    name: "Keyword & Content",
    description: "Discover profitable keywords, analyze density, and draft perfectly optimized high-ranking content.",
    iconName: "Key",
  },
  {
    id: "technical-seo",
    name: "Technical SEO",
    description: "Audit your meta tags, validate sitemaps, generate robots.txt, and analyze speed metrics.",
    iconName: "Settings",
  },
  {
    id: "text-tools",
    name: "Text Tools",
    description: "Clean up paragraphs, extract strings, convert markup, and count exact SEO metadata characters.",
    iconName: "FileText",
  },
  {
    id: "url-tools",
    name: "URL & Domain",
    description: "Parse parameters, inspect domain WHOIS, query DNS tables, and generate UTM strings instantly.",
    iconName: "Globe",
  },
  {
    id: "image-seo",
    name: "Image SEO",
    description: "Optimize asset names, write rich image alt attributes, convert formats, and compress payloads.",
    iconName: "Image",
  },
  {
    id: "content-analysis",
    name: "Content Analysis",
    description: "Verify readability scores, inspect heading structures, and calculate keyword distributions.",
    iconName: "BarChart3",
  },
];

export const TOOLS: SEOTool[] = [
  // Keyword & Content Tools
  {
    id: "keyword-density",
    categoryId: "keyword-content",
    name: "Keyword Density Checker",
    description: "Analyze the frequency and percentage of individual keywords in your text to prevent keyword stuffing.",
    iconName: "Hash",
    rating: 4.8,
    usageCount: 12400,
    popular: true,
    howToUse: [
      "Paste your article or copy into the text input box.",
      "Specify optional stop words to filter out common articles (the, is, at, which, etc.).",
      "Click 'Analyze Keyword Density' to calculate single, double, and triple-word phrase ratios.",
      "Review the density percentage table and interactive frequency distribution chart."
    ],
    seoTips: [
      "Optimal keyword density is generally between 1% and 2.5% for primary target keywords.",
      "Distribute keywords naturally across your page, specifically in the title, intro, conclusion, and one subheading.",
      "Avoid 'keyword stuffing' (density > 4%), as Google's Hummingbird algorithm penalizes repetitive language."
    ],
    faq: [
      { question: "What is the perfect keyword density?", answer: "There is no single 'magic' percentage, but most experts agree that keeping your target keyword between 1% and 2% is highly effective without triggering spam filters." },
      { question: "How does Google identify keyword stuffing?", answer: "Google uses advanced Natural Language Processing (NLP) models to evaluate the semantic flow of text. When keywords appear out of context or excessively, search bots flag it as unhelpful content." }
    ]
  },
  {
    id: "keyword-position",
    categoryId: "keyword-content",
    name: "Keyword Position Checker",
    description: "Simulate ranking audits for specific search queries and identify top search competitors.",
    iconName: "Target",
    rating: 4.7,
    usageCount: 9320,
    popular: false,
    howToUse: [
      "Enter your target domain address (e.g., mysite.com).",
      "Input the primary keywords you wish to track (one per line).",
      "Choose your target Google Region (US, UK, IN, CA, etc.).",
      "Click 'Check Position' to see simulated rank metrics, CPC estimates, and search volumes."
    ],
    seoTips: [
      "Track both desktop and mobile keyword positions; search rankings can vary heavily by device type.",
      "Check search results manually in an incognito window with location parameters to verify automated rank report values.",
      "Focus on boosting keywords ranking on Page 2 (ranks 11-20) to Page 1 for rapid organic traffic jumps."
    ],
    faq: [
      { question: "Why do my keyword ranks change daily?", answer: "Google continuously runs A/B testing and algorithmic updates, plus user signals, personalization, and localized search query adjustments create constant fluid shifts." }
    ]
  },
  {
    id: "keyword-suggestion",
    categoryId: "keyword-content",
    name: "Keyword Suggestion Tool",
    description: "Generate highly relevant organic search term suggestions based on seed keywords.",
    iconName: "ListPlus",
    rating: 4.9,
    usageCount: 25800,
    popular: true,
    howToUse: [
      "Type in your primary root/seed keyword (e.g., 'vegan diet').",
      "Select a target country and language to customize localization.",
      "Press 'Generate Suggestions' to search the dynamic SEO term directory.",
      "Download the list of matching ideas complete with estimated search volume and search intent indicators."
    ],
    seoTips: [
      "Look for high-intent queries starting with action modifiers like 'how to', 'best', 'review', or 'buy'.",
      "Target keywords with mixed transactional and informational search intents to capture buyers at different stages."
    ],
    faq: [
      { question: "What is seed keyword search?", answer: "A seed keyword is a short, broad term (usually 1 or 2 words) used as a baseline to explore and generate more specific search queries." }
    ]
  },
  {
    id: "keyword-difficulty",
    categoryId: "keyword-content",
    name: "Keyword Difficulty Estimator",
    description: "Estimate how hard it will be to rank on page one of Google for a given query.",
    iconName: "ShieldAlert",
    rating: 4.6,
    usageCount: 8400,
    popular: false,
    howToUse: [
      "Enter your target keyword query.",
      "Input your current website's estimated Domain Authority (or leave it blank).",
      "Click 'Estimate Difficulty' to run competitor backlink and content strength metrics.",
      "Check the resulting color-coded scale from 0 (Very Easy) to 100 (Super Hard) and ranking strategy tips."
    ],
    seoTips: [
      "If your site is new, focus heavily on keywords with a difficulty score under 30.",
      "High difficulty keywords require a comprehensive 'Topic Cluster' strategy and authoritative backlink acquisition."
    ],
    faq: [
      { question: "How is Keyword Difficulty (KD) calculated?", answer: "KD is calculated by measuring the average Domain Authority and backlink profiles of the top 10 websites currently ranking for that keyword." }
    ]
  },
  {
    id: "longtail-generator",
    categoryId: "keyword-content",
    name: "Long Tail Keyword Generator",
    description: "Generate descriptive multi-word search queries that attract highly targeted transactional visitors.",
    iconName: "Workflow",
    rating: 4.8,
    usageCount: 18100,
    popular: true,
    howToUse: [
      "Type a core topic term in the prompt area.",
      "Choose modifiers you want to pair: informational (who, how), commercial (best, comparison), or transactional (buy, coupon).",
      "Click 'Generate Long Tail Keywords' to combine terms and output target search queries."
    ],
    seoTips: [
      "Long-tail keywords account for over 70% of total search traffic and generally have much lower competition.",
      "Use long-tail keywords in your blog subheadings (H2, H3) and answer them directly in the body text."
    ],
    faq: [
      { question: "Why are long-tail keywords important?", answer: "They reflect specific user intent, meaning users are closer to the decision or purchasing point, resulting in much higher conversion rates." }
    ]
  },
  {
    id: "lsi-keyword-generator",
    categoryId: "keyword-content",
    name: "LSI Keyword Generator",
    description: "Find Latent Semantic Indexing terms to improve your content's topical relevance in Google.",
    iconName: "SearchCode",
    rating: 4.7,
    usageCount: 11200,
    popular: false,
    howToUse: [
      "Input your target primary focus keyword.",
      "Press 'Find LSI Terms' to query our semantic relation directories.",
      "Copy related secondary keywords to sprinkle naturally into your paragraphs."
    ],
    seoTips: [
      "LSI keywords are not just synonyms; they are words that frequently co-occur around a specific topic.",
      "Sprinkle LSI terms naturally; never force them in where they disrupt paragraph readability."
    ],
    faq: [
      { question: "Does Google use LSI keywords?", answer: "While Google doesn't use a strict LSI system today, its advanced systems like RankBrain and MUM look for rich semantic context to determine topical authority." }
    ]
  },
  {
    id: "title-generator",
    categoryId: "keyword-content",
    name: "Title Generator",
    description: "Generate high-CTR, click-worthy blog post headlines and content titles.",
    iconName: "Type",
    rating: 4.8,
    usageCount: 22100,
    popular: true,
    howToUse: [
      "Enter your primary topic or target keyword.",
      "Choose a tone: Professional, Catchy, How-To, Question, or Click-Worthy.",
      "Click 'Generate Titles' to output 10 SEO-optimized headlines."
    ],
    seoTips: [
      "Include your primary target keyword at the absolute beginning of your page title if possible.",
      "Keep titles under 60 characters to prevent Google from truncating them on search results pages."
    ],
    faq: [
      { question: "What makes a high CTR title?", answer: "Titles with power words (unbelievable, ultimate, free), numbers (7 tips, 2026 guide), and clear value propositions earn the most clicks." }
    ]
  },
  {
    id: "meta-title-generator",
    categoryId: "keyword-content",
    name: "Meta Title Generator",
    description: "Create search-engine-friendly meta titles that fit pixel width rules and attract clicks.",
    iconName: "CaseSensitive",
    rating: 4.8,
    usageCount: 16400,
    popular: false,
    howToUse: [
      "Input your primary keyword and brand name.",
      "Select a topic type: guides, product pages, localized services, etc.",
      "Click 'Generate Meta Titles' to build optimized meta title options."
    ],
    seoTips: [
      "Use the format: Primary Keyword - Secondary Keyword | Brand Name.",
      "Meta titles should be unique across every page of your website."
    ],
    faq: [
      { question: "What is the pixel limit for meta titles?", answer: "Google truncates titles that exceed 600 pixels, which is roughly equivalent to 50-60 characters." }
    ]
  },
  {
    id: "meta-desc-generator",
    categoryId: "keyword-content",
    name: "Meta Description Generator",
    description: "Draft compelling meta descriptions that summarize content and boost organic CTR.",
    iconName: "PenLine",
    rating: 4.7,
    usageCount: 19500,
    popular: true,
    howToUse: [
      "Enter your target keyword and a brief summary of what the page is about.",
      "Click 'Generate Meta Descriptions' to produce character-optimized options.",
      "Review the dynamic length feedback gauge to verify length safety."
    ],
    seoTips: [
      "Always include a strong, clear call to action (e.g., 'Read our guide now', 'Get a free quote').",
      "Keep meta descriptions between 120 and 155 characters to ensure maximum visibility."
    ],
    faq: [
      { question: "Does Google use meta descriptions as a ranking factor?", answer: "No, meta descriptions don't directly affect search rankings, but they heavily influence CTR, which sends positive engagement signals to Google." }
    ]
  },
  {
    id: "blog-title-generator",
    categoryId: "keyword-content",
    name: "Blog Title Generator",
    description: "Generate creative, engaging, and traffic-pulling titles for your next blog post.",
    iconName: "Sparkles",
    rating: 4.9,
    usageCount: 23100,
    popular: false,
    howToUse: [
      "Type in your target audience and seed keyword.",
      "Click 'Generate Blog Titles' to review creative, question, listicle, and authority titles."
    ],
    seoTips: [
      "A great blog title creates a curiosity gap or promises a fast solution to a specific reader problem."
    ],
    faq: [
      { question: "How long should blog titles be?", answer: "Keep your on-page H1 title as descriptive as needed, but make sure your search snippet tag is concise and optimized for CTR." }
    ]
  },
  {
    id: "ai-content-outline",
    categoryId: "keyword-content",
    name: "AI Content Outline Generator",
    description: "Generate a fully optimized, comprehensive content outline with H2/H3 hierarchies using Gemini AI.",
    iconName: "BrainCircuit",
    rating: 4.9,
    usageCount: 32000,
    popular: true,
    howToUse: [
      "Enter your target article topic or focus keyword (e.g., 'complete guide to on-page SEO').",
      "Define your target audience and secondary keywords to cover.",
      "Click 'Generate AI Outline' to query the Gemini AI model.",
      "Copy or export the nested heading outline complete with focus tips for each section."
    ],
    seoTips: [
      "Structure your outlines using logical semantic levels (H2, H3, H4) to help search crawlers understand topical hierarchy.",
      "Include FAQ sections at the end of outlines to answer long-tail queries and qualify for search features."
    ],
    faq: [
      { question: "Can search engines detect AI-generated outlines?", answer: "No, outlines are structural frameworks. Focusing on structured, highly helpful outlines improves content completeness, which search engines favor." }
    ]
  },
  {
    id: "faq-generator",
    categoryId: "keyword-content",
    name: "FAQ Generator",
    description: "Generate commonly asked questions and expert answers based on your target keyword using Gemini.",
    iconName: "MessageSquareCode",
    rating: 4.8,
    usageCount: 14700,
    popular: false,
    howToUse: [
      "Type in your core focus topic or target query.",
      "Press 'Generate FAQ' to run Gemini API query and generate high-value questions.",
      "Copy the text or easily convert the output to Schema markup."
    ],
    seoTips: [
      "Answer questions concisely (under 40 words) to increase your chances of earning a Google Featured Snippet.",
      "Deploy FAQ schema on your page so questions expand directly in organic SERP search results."
    ],
    faq: [
      { question: "Where should FAQs be placed?", answer: "Place them near the end of your content to wrap up the article and satisfy any remaining user queries." }
    ]
  },
  {
    id: "hashtag-generator",
    categoryId: "keyword-content",
    name: "Hashtag Generator",
    description: "Generate highly engaging, relevant hashtags for social media cross-promotion.",
    iconName: "BadgeHelp",
    rating: 4.5,
    usageCount: 9100,
    popular: false,
    howToUse: [
      "Enter your niche, primary keywords, or topic theme.",
      "Select your social channel target (Instagram, LinkedIn, X, etc.).",
      "Click 'Generate Hashtags' to find popular, medium, and niche tag suggestions."
    ],
    seoTips: [
      "Social media signals indirectly impact SEO by driving direct brand traffic, mentions, and link-building opportunities."
    ],
    faq: [
      { question: "Do hashtags help search rankings?", answer: "They help social platform in-app discovery, but do not directly influence standard Google search engine ranks." }
    ]
  },
  {
    id: "youtube-tags",
    categoryId: "keyword-content",
    name: "YouTube Tags Generator",
    description: "Generate optimized tags, keywords, and description points for ranking your YouTube videos.",
    iconName: "Youtube",
    rating: 4.8,
    usageCount: 17200,
    popular: false,
    howToUse: [
      "Input your primary video topic or keyword.",
      "Click 'Generate YouTube Tags' to output tag strings optimized for YouTube's search algorithms."
    ],
    seoTips: [
      "Include your primary target keyword in the video filename, title, first sentence of your description, and as the first tag."
    ],
    faq: [
      { question: "How important are YouTube tags?", answer: "While YouTube states tags play a minor role, they are crucial for clearing up spelling mistakes and appearing in 'Suggested Videos' rails." }
    ]
  },
  {
    id: "google-snippet",
    categoryId: "keyword-content",
    name: "Google Snippet Preview",
    description: "Visualize how your web page looks on Google's desktop and mobile search engine results.",
    iconName: "MonitorSmartphone",
    rating: 4.9,
    usageCount: 29500,
    popular: true,
    howToUse: [
      "Enter your Meta Title, URL, and Meta Description.",
      "Toggle between the Desktop and Mobile preview buttons.",
      "Adjust inputs to fix truncation or formatting issues indicated by length warning gauges."
    ],
    seoTips: [
      "Include target keywords near the front of both title and description, and utilize breadcrumb URLs to show logical subdirectories."
    ],
    faq: [
      { question: "Will Google always show my meta title?", answer: "No, if Google's algorithms believe they can construct a more helpful title from your page's H1 or content matching the user query, they will swap it." }
    ]
  },

  // Technical SEO Tools
  {
    id: "robots-generator",
    categoryId: "technical-seo",
    name: "Robots.txt Generator",
    description: "Generate a custom robots.txt file to guide search crawlers on what to index and ignore.",
    iconName: "Bot",
    rating: 4.8,
    usageCount: 15300,
    popular: true,
    howToUse: [
      "Select the default crawl directive for bots (Allow or Disallow).",
      "Add path-specific exceptions (e.g., disallow '/admin/' or '/wp-admin/').",
      "Input your sitemap URL path to help bots discover all your pages.",
      "Click 'Generate Robots.txt' to construct and download the raw configuration."
    ],
    seoTips: [
      "Never block important asset paths like CSS, JS, or images in robots.txt, as Googlebot needs to render pages fully to assess UX.",
      "Robots.txt is not a security tool. Disallowed pages can still be indexed if linked elsewhere; use 'noindex' meta tags instead."
    ],
    faq: [
      { question: "Where should my robots.txt file live?", answer: "It must always be placed in the absolute root directory of your website (e.g., https://mysite.com/robots.txt)." }
    ]
  },
  {
    id: "sitemap-generator",
    categoryId: "technical-seo",
    name: "Sitemap Generator",
    description: "Generate a search-engine-ready XML sitemap to help Google discover all your web pages.",
    iconName: "FileSpreadsheet",
    rating: 4.7,
    usageCount: 18400,
    popular: true,
    howToUse: [
      "Input your website URLs (one per line).",
      "Choose the default update frequency (Daily, Weekly, Monthly) and priority ratings.",
      "Click 'Generate XML Sitemap' to compile the standardized XML hierarchy.",
      "Copy or download the file to upload to Google Search Console."
    ],
    seoTips: [
      "Only include canonical, indexable URLs (status code 200) in your sitemap. Exclude redirects, broken links, or noindexed pages.",
      "Sitemaps have a limit of 50,000 URLs or 50MB. If your site is larger, use a sitemap index file to nest multiple sitemaps."
    ],
    faq: [
      { question: "How does Google find my sitemap?", answer: "You should submit it directly in Google Search Console, or reference it at the bottom of your robots.txt file like: Sitemap: https://mysite.com/sitemap.xml" }
    ]
  },
  {
    id: "meta-tag-generator",
    categoryId: "technical-seo",
    name: "Meta Tag Generator",
    description: "Generate indexable, descriptive HTML meta tags for standard web configurations.",
    iconName: "Code",
    rating: 4.6,
    usageCount: 13900,
    popular: false,
    howToUse: [
      "Fill in your Site Title, Description, and Keywords.",
      "Select bot directives: index, follow, noindex, or nofollow.",
      "Click 'Generate Meta Tags' to copy the structured `<head>` block."
    ],
    seoTips: [
      "Do not spend too much time on 'meta keywords'; Google has completely ignored this tag for ranking since 2009."
    ],
    faq: [
      { question: "What is the 'robots' meta tag?", answer: "It tells crawlers exactly how to treat the page, like 'index, follow' (index the page, crawl links) or 'noindex, nofollow'." }
    ]
  },
  {
    id: "canonical-generator",
    categoryId: "technical-seo",
    name: "Canonical Tag Generator",
    description: "Generate canonical link tags to resolve duplicate content issues on your website.",
    iconName: "Layers",
    rating: 4.7,
    usageCount: 10400,
    popular: false,
    howToUse: [
      "Enter your primary authoritative canonical URL.",
      "Click 'Generate Canonical' to copy the ready `<link rel='canonical' ...>` tag.",
      "Paste this element into the `<head>` of your duplicate page headers."
    ],
    seoTips: [
      "Use self-referencing canonical tags on your primary pages; this lets Google know exactly where the original source lies."
    ],
    faq: [
      { question: "What is a canonical tag?", answer: "It is an HTML element that tells search engines which URL is the master/authoritative version of a page, preventing duplicate content penalizations." }
    ]
  },
  {
    id: "open-graph-gen",
    categoryId: "technical-seo",
    name: "Open Graph Generator",
    description: "Generate structured Open Graph tags to control how your web pages display when shared on Facebook and LinkedIn.",
    iconName: "Share2",
    rating: 4.8,
    usageCount: 16100,
    popular: false,
    howToUse: [
      "Enter your page Title, Description, Site Name, Image URL, and Page URL.",
      "Click 'Generate OG Tags' to render the meta code block.",
      "Paste the generated elements directly into your document header."
    ],
    seoTips: [
      "Optimize shared images with eye-catching designs and brief benefit text. Standard social share size is 1200 x 630 pixels."
    ],
    faq: [
      { question: "What is Open Graph?", answer: "It is a protocol introduced by Facebook that lets any web page become a rich object in social graphs." }
    ]
  },
  {
    id: "twitter-card-gen",
    categoryId: "technical-seo",
    name: "Twitter Card Generator",
    description: "Generate metadata to control how your website shares on Twitter/X with card styles.",
    iconName: "Twitter",
    rating: 4.6,
    usageCount: 11500,
    popular: false,
    howToUse: [
      "Fill in your Twitter Handle, Title, Description, and image path.",
      "Select Card Type: Summary or Summary with Large Image.",
      "Press 'Generate Card Tags' to copy the elements."
    ],
    seoTips: [
      "Choose 'Summary with Large Image' as it consumes double the feed real-estate, boosting user click-through rates."
    ],
    faq: [
      { question: "How do I test my Twitter Cards?", answer: "You can paste your URL into Twitter's Card Validator tool to preview and debug cards before posting." }
    ]
  },
  {
    id: "schema-markup",
    categoryId: "technical-seo",
    name: "Schema Markup Generator",
    description: "Generate JSON-LD structured data to earn rich snippets, reviews, and interactive FAQ cards in Google.",
    iconName: "Database",
    rating: 4.9,
    usageCount: 22800,
    popular: true,
    howToUse: [
      "Select your Schema Type (FAQ, Local Business, Article, Product, or Review).",
      "Fill in the contextual fields (Questions, Business Name, Rating, Price, Author).",
      "Click 'Generate Schema JSON' to compile the schema block.",
      "Copy the JSON-LD snippet and paste it into your page head or body."
    ],
    seoTips: [
      "Structured data helps Google understand your content semantically, qualifying you for star ratings, FAQs, and pricing tags in search results.",
      "Always validate generated schema files using Google's official Rich Results Test tool."
    ],
    faq: [
      { question: "What is JSON-LD?", answer: "JSON-LD (JavaScript Object Notation for Linked Data) is Google's preferred format for implementing structured schema data." }
    ]
  },
  {
    id: "redirect-checker",
    categoryId: "technical-seo",
    name: "Redirect Checker",
    description: "Check the HTTP response status code and trace complete redirect chains for safe indexing.",
    iconName: "ArrowUpRight",
    rating: 4.7,
    usageCount: 13500,
    popular: false,
    howToUse: [
      "Input your destination URL path.",
      "Select browser user-agent simulation (Googlebot, Bingbot, Mobile, Desktop).",
      "Press 'Check Redirect' to execute the status-trace query."
    ],
    seoTips: [
      "Avoid redirect chains (Page A -> Page B -> Page C); each redirect leaks ranking authority and increases page load latency."
    ],
    faq: [
      { question: "What is a 301 vs 302 redirect?", answer: "A 301 redirect is a permanent move that passes 99% of link ranking authority, while a 302 is temporary and does not pass authority long-term." }
    ]
  },
  {
    id: "http-header-checker",
    categoryId: "technical-seo",
    name: "HTTP Header Checker",
    description: "Inspect server response headers to verify server security and crawl directives.",
    iconName: "Server",
    rating: 4.5,
    usageCount: 8800,
    popular: false,
    howToUse: [
      "Input your test URL.",
      "Click 'Inspect Headers' to retrieve simulated server responses like Cache-Control, X-Robots-Tag, and security tags."
    ],
    seoTips: [
      "Ensure headers like 'X-Content-Type-Options: nosniff' and CORS are correctly configured to optimize crawler security."
    ],
    faq: [
      { question: "Why inspect HTTP headers?", answer: "It reveals cache statuses, server technologies, compression methods (gzip/brotli), and critical indexing rules sent in HTTP handshakes." }
    ]
  },
  {
    id: "speed-analyzer",
    categoryId: "technical-seo",
    name: "Website Speed Analyzer",
    description: "Analyze web page load times and retrieve actionable suggestions to optimize visual response rates.",
    iconName: "Gauge",
    rating: 4.8,
    usageCount: 26300,
    popular: true,
    howToUse: [
      "Enter any URL or paste a simulated site structure.",
      "Press 'Analyze Performance' to run tests on page sizes, scripts, image payloads, and caching guidelines.",
      "Review the performance score and speed checklists."
    ],
    seoTips: [
      "Compress and serve next-gen image formats (WebP/AVIF) to dramatically reduce total page weight.",
      "Enable browser caching and defer non-critical JS scripts to improve initial site interactivity and lower Core Web Vitals times."
    ],
    faq: [
      { question: "What is a good page load speed?", answer: "Aim for under 2 seconds. Google's research shows that the bounce rate increases by 32% if page load times jump from 1 to 3 seconds." }
    ]
  },
  {
    id: "mobile-friendly",
    categoryId: "technical-seo",
    name: "Mobile Friendly Test",
    description: "Simulate how your page renders on mobile screens to check text sizing and element spacing.",
    iconName: "Smartphone",
    rating: 4.7,
    usageCount: 14100,
    popular: false,
    howToUse: [
      "Type your page configuration parameters or viewport layout.",
      "Click 'Run Mobile Test' to simulate viewport viewport sizing, tap targets, and text scaling checks."
    ],
    seoTips: [
      "Ensure touch targets are at least 48 x 48 pixels to pass Google's Mobile Usability standard audits.",
      "Google has moved entirely to mobile-first indexing, meaning they rank your desktop site solely based on your mobile page markup."
    ],
    faq: [
      { question: "What is Mobile-First Indexing?", answer: "It means Google predominantly crawls and indexes the mobile version of your website content to evaluate and rank pages." }
    ]
  },
  {
    id: "core-web-vitals",
    categoryId: "technical-seo",
    name: "Core Web Vitals Checker",
    description: "Calculate and optimize your LCP, FID/INP, and CLS scores for page-experience rank signals.",
    iconName: "HeartPulse",
    rating: 4.8,
    usageCount: 17400,
    popular: true,
    howToUse: [
      "Input your page metric estimates or URL path.",
      "Click 'Verify Vitals' to evaluate Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift."
    ],
    seoTips: [
      "Ensure all image and iframe tags have explicit width and height attributes to completely avoid Cumulative Layout Shifts.",
      "Optimize your LCP by removing render-blocking CSS/JS files and upgrading to server hosting with fast TTFB times."
    ],
    faq: [
      { question: "What are Google's Core Web Vitals?", answer: "They are a set of three user-experience metrics Google uses as direct page experience ranking signals: LCP (loading), INP (responsiveness), and CLS (visual stability)." }
    ]
  },
  {
    id: "page-size",
    categoryId: "technical-seo",
    name: "Page Size Checker",
    description: "Measure the total page size of your website in kilobytes to keep payloads lightweight.",
    iconName: "FolderOpen",
    rating: 4.6,
    usageCount: 11300,
    popular: false,
    howToUse: [
      "Enter the text contents or HTML elements.",
      "Press 'Calculate Size' to find the total markup payload weight."
    ],
    seoTips: [
      "Keep total initial HTML file sizes under 100KB. Large files are slower to load and consume crawler search budgets."
    ],
    faq: [
      { question: "Does HTML size affect indexing?", answer: "Yes, Googlebot caches and parses the first 15MB of a page, but smaller pages index faster and crawl more frequently." }
    ]
  },
  {
    id: "html-validator",
    categoryId: "technical-seo",
    name: "HTML Validator",
    description: "Analyze HTML source code for structural errors, unclosed tags, and missing accessibility roles.",
    iconName: "CheckSquare",
    rating: 4.5,
    usageCount: 9700,
    popular: false,
    howToUse: [
      "Paste your raw HTML markup code blocks.",
      "Click 'Validate HTML' to run checks on open tags, attributes, and alt placements."
    ],
    seoTips: [
      "While clean HTML isn't a direct ranking factor, broken tags can break your responsive layouts or prevent crawlers from parsing your text."
    ],
    faq: [
      { question: "Does invalid HTML hurt SEO?", answer: "Only if the syntax is broken enough to block search crawlers from reading your body tags or nesting structural content wrongly." }
    ]
  },
  {
    id: "broken-links",
    categoryId: "technical-seo",
    name: "Broken Link Checker",
    description: "Scan your content links to identify broken 404 links that ruin user experience and waste crawl budget.",
    iconName: "Link2Off",
    rating: 4.8,
    usageCount: 21600,
    popular: true,
    howToUse: [
      "Paste your HTML content or list of links.",
      "Press 'Scan Links' to test each link for structural validity and simulated response codes.",
      "Review the dead link report and replace matching links."
    ],
    seoTips: [
      "Replace dead links immediately with active relative resources. Accumulating excessive 404s signals a neglected, stale domain to crawlers.",
      "Configure custom user-friendly 404 pages with navigation links to keep readers on your site when they hit broken paths."
    ],
    faq: [
      { question: "Do broken links hurt domain authority?", answer: "Indirectly, yes. They block crawlers, increase bounce rates, and degrade user engagement, which degrades ranking performance." }
    ]
  },

  // Text Tools
  {
    id: "word-counter",
    categoryId: "text-tools",
    name: "Word Counter",
    description: "Count exact words, characters, sentences, paragraphs, and reading time of your content.",
    iconName: "FileSpreadsheet",
    rating: 4.8,
    usageCount: 22400,
    popular: true,
    howToUse: [
      "Paste your paragraphs into the text area.",
      "Watch the count metrics (Words, Characters, Sentences, Paragraphs) update in real-time."
    ],
    seoTips: [
      "Longer content (1500+ words) generally performs better on search results pages, as it provides comprehensive topic coverage."
    ],
    faq: [
      { question: "Is word count a ranking factor?", answer: "No, Google does not rank content based on word count. Quality and query-satisfaction are what matter, though long guides cover topics in deeper details." }
    ]
  },
  {
    id: "char-counter",
    categoryId: "text-tools",
    name: "Character Counter",
    description: "Track the character length of your text, specifically optimized for meta constraints.",
    iconName: "Type",
    rating: 4.7,
    usageCount: 15100,
    popular: false,
    howToUse: [
      "Paste or type text.",
      "Check total characters with and without space counters."
    ],
    seoTips: [
      "Keep meta titles under 60 characters and descriptions under 155 characters to avoid visual truncation in Google search listings."
    ],
    faq: [
      { question: "Should I include spaces in meta counts?", answer: "Yes, search engines calculate width based on letters, symbols, and spaces combined." }
    ]
  },
  {
    id: "case-converter",
    categoryId: "text-tools",
    name: "Case Converter",
    description: "Quickly convert text casing between UPPERCASE, lowercase, Title Case, and Sentence Case.",
    iconName: "CaseSensitive",
    rating: 4.6,
    usageCount: 12100,
    popular: false,
    howToUse: [
      "Input your text blocks.",
      "Select your target casing (Sentence, Upper, Lower, Title, Capitalized).",
      "Click convert and copy."
    ],
    seoTips: [
      "Use Title Case or Sentence Case for headings to improve visual hierarchy and page layout readability."
    ],
    faq: [
      { question: "Does case sensitivity affect search rankings?", answer: "No, Google searches and parses text identically regardless of uppercase or lowercase characters." }
    ]
  },
  {
    id: "remove-duplicates",
    categoryId: "text-tools",
    name: "Remove Duplicate Lines",
    description: "Clean up raw keyword list inputs and databases by instantly filtering out duplicate lines.",
    iconName: "Trash",
    rating: 4.7,
    usageCount: 14200,
    popular: false,
    howToUse: [
      "Paste your text list containing repetitions.",
      "Click 'Remove Duplicates' to clean up and compile a unique lines list."
    ],
    seoTips: [
      "Clean up keyword research arrays to avoid duplicate target metrics and compile clean seed list targets."
    ],
    faq: [
      { question: "Will duplicate keywords hurt my site?", answer: "Only if you build separate duplicate pages targeting them, which leads to keyword cannibalization." }
    ]
  },
  {
    id: "remove-spaces",
    categoryId: "text-tools",
    name: "Remove Extra Spaces",
    description: "Clean up double spaces, line breaks, and trailing spaces from your copy before publishing.",
    iconName: "Space",
    rating: 4.5,
    usageCount: 10100,
    popular: false,
    howToUse: [
      "Paste spacing-heavy text.",
      "Click 'Clean Spaces' to condense spaces into single widths and trim margin padding."
    ],
    seoTips: [
      "Cleaning spacing ensures code blocks, structured strings, or meta tag attributes render without weird linebreaks."
    ],
    faq: [
      { question: "Can extra spaces break HTML?", answer: "They won't break the HTML but can create weird spacing gaps in browser viewport rendering." }
    ]
  },
  {
    id: "text-sorter",
    categoryId: "text-tools",
    name: "Text Sorter",
    description: "Sort keyword, link, or city lists alphabetically (A-Z, Z-A) or by string length.",
    iconName: "SortAsc",
    rating: 4.6,
    usageCount: 9400,
    popular: false,
    howToUse: [
      "Paste list of items.",
      "Select sorting order (Alphabetical, Alphabetical Reverse, or Length).",
      "Sort and copy results."
    ],
    seoTips: [
      "Organize sitemaps or link directories alphabetically to make manually browsing archives intuitive for users."
    ],
    faq: [
      { question: "What is string length sorting?", answer: "It orders items based on the count of characters per line, starting from shortest to longest or vice versa." }
    ]
  },
  {
    id: "text-reverser",
    categoryId: "text-tools",
    name: "Text Reverser",
    description: "Reverse letters, words, or the entire line order of your text.",
    iconName: "RotateCcw",
    rating: 4.3,
    usageCount: 5200,
    popular: false,
    howToUse: [
      "Enter text and click Reverse to flip words, letters, or lines."
    ],
    seoTips: [
      "Used primarily for code puzzles, obfuscations, or raw text format manipulations."
    ],
    faq: [
      { question: "Is reversed text indexable?", answer: "Yes, Google indexes visible text, but users will bounce if it is illegible, harming rankings." }
    ]
  },
  {
    id: "slug-generator",
    categoryId: "text-tools",
    name: "Slug Generator",
    description: "Convert any blog post title or phrase into an SEO-friendly, clean URL slug.",
    iconName: "Compass",
    rating: 4.8,
    usageCount: 19800,
    popular: true,
    howToUse: [
      "Type in your proposed article or page title.",
      "Toggle lowercase, special character removal, and space replacement rules.",
      "Click 'Generate Slug' to compile clean URLs."
    ],
    seoTips: [
      "Keep slugs short (2-4 words) and make sure they contain your primary target keyword.",
      "Never include dates, years, or numbers in URL slugs if you intend to update and republish content annually."
    ],
    faq: [
      { question: "What is a URL slug?", answer: "A slug is the exact portion of a URL that identifies a specific page on a website in an easy-to-read format." }
    ]
  },
  {
    id: "lorem-ipsum",
    categoryId: "text-tools",
    name: "Lorem Ipsum Generator",
    description: "Generate mock placeholder paragraphs, lists, and headings for testing layouts.",
    iconName: "Feather",
    rating: 4.6,
    usageCount: 16200,
    popular: false,
    howToUse: [
      "Choose counts for paragraphs, words, or lists.",
      "Click 'Generate Lorem Ipsum' to render standard placeholder copy."
    ],
    seoTips: [
      "Replace mock text with real, helpful, optimized copywriting before requesting crawl indexations."
    ],
    faq: [
      { question: "Will Google penalize site layouts containing Lorem Ipsum?", answer: "Only if you publish them live. Empty mock pages can get flagged as thin content, so keep dev pages locked behind staging passwords." }
    ]
  },
  {
    id: "markdown-editor",
    categoryId: "text-tools",
    name: "Markdown Editor",
    description: "Draft your SEO posts in standard Markdown and preview the clean parsed HTML structure instantly.",
    iconName: "Edit3",
    rating: 4.9,
    usageCount: 23400,
    popular: true,
    howToUse: [
      "Type standard Markdown notation in the editor pane.",
      "Check the live-preview side pane to review rendered typography and layouts.",
      "Copy formatted Markdown or parsed HTML strings."
    ],
    seoTips: [
      "Formatting content with clean hierarchies (Headers, Bullet lists, boldings) satisfies both web accessibility guidelines and crawler indexing criteria."
    ],
    faq: [
      { question: "Is Markdown better for SEO?", answer: "Markdown makes creating semantic HTML headers and listings fast, which helps structure your pages beautifully for SEO." }
    ]
  },
  {
    id: "html-encoder",
    categoryId: "text-tools",
    name: "HTML Encoder",
    description: "Encode raw code markup strings to prevent browsers from interpreting HTML tags.",
    iconName: "FileCode",
    rating: 4.5,
    usageCount: 8900,
    popular: false,
    howToUse: [
      "Paste raw HTML (e.g., `<div>hello</div>`).",
      "Click 'Encode' to map tags to their safe entities (`&lt;div&gt;hello&lt;/div&gt;`)."
    ],
    seoTips: [
      "Properly encode code segments in tutorial posts to ensure they display to users correctly without breaking your browser layout."
    ],
    faq: [
      { question: "What is HTML encoding?", answer: "It translates reserve characters like <, >, and & into text characters called character entities." }
    ]
  },
  {
    id: "html-decoder",
    categoryId: "text-tools",
    name: "HTML Decoder",
    description: "Translate character entities back into raw, editable HTML tags.",
    iconName: "Code2",
    rating: 4.5,
    usageCount: 7600,
    popular: false,
    howToUse: [
      "Paste encoded entities and convert to raw tags."
    ],
    seoTips: [
      "Extract and decode raw tags to audit scripts, links, and structured elements."
    ],
    faq: [
      { question: "What does HTML decoding do?", answer: "It reverses HTML character codes back into literal symbols." }
    ]
  },
  {
    id: "text-compare",
    categoryId: "text-tools",
    name: "Text Compare Tool",
    description: "Compare two articles line-by-line to identify text additions, removals, and changes.",
    iconName: "Dna",
    rating: 4.7,
    usageCount: 13100,
    popular: false,
    howToUse: [
      "Paste original text in the left input box.",
      "Paste modified text in the right input box.",
      "Click 'Compare Texts' to review highlighted diff differences."
    ],
    seoTips: [
      "Compare competitor article edits over time to discover exactly what subtopics they added to outrank you."
    ],
    faq: [
      { question: "How does comparison help SEO?", answer: "It helps track changes in content versions, meta changes, or competitor page updates." }
    ]
  },

  // URL Tools
  {
    id: "url-encoder",
    categoryId: "url-tools",
    name: "URL Encoder",
    description: "Encode query string parameters and special characters into safe RFC 3986 format.",
    iconName: "ShieldAlert",
    rating: 4.6,
    usageCount: 11400,
    popular: false,
    howToUse: [
      "Input a standard URL string.",
      "Press 'Encode URL' to escape spaces, slashes, and reserved letters."
    ],
    seoTips: [
      "Ensure query keys and parameters are properly encoded to prevent crawler request failures and 400 Bad Request statuses."
    ],
    faq: [
      { question: "What is URL encoding?", answer: "Also known as percent-encoding, it converts characters into a safe format that can be transmitted over the internet." }
    ]
  },
  {
    id: "url-decoder",
    categoryId: "url-tools",
    name: "URL Decoder",
    description: "Convert encoded query strings back into highly readable standard URLs.",
    iconName: "Unlock",
    rating: 4.5,
    usageCount: 9200,
    popular: false,
    howToUse: [
      "Paste encoded URLs and decode instantly."
    ],
    seoTips: [
      "Audit raw incoming UTM strings or click IDs by decoding encrypted variables."
    ],
    faq: [
      { question: "Can search bots crawl encoded URLs?", answer: "Yes, but keeping clean, unencoded canonical URLs simplifies link navigation and anchor flows." }
    ]
  },
  {
    id: "url-parser",
    categoryId: "url-tools",
    name: "URL Parser",
    description: "Deconstruct any URL into its core components (protocol, host, path, port, queries, hash).",
    iconName: "LayoutTemplate",
    rating: 4.7,
    usageCount: 12500,
    popular: false,
    howToUse: [
      "Type or paste any complex URL link.",
      "Press Parse to review organized component tables."
    ],
    seoTips: [
      "Deconstruct tracking parameters to evaluate campaign sources and clean up link references."
    ],
    faq: [
      { question: "What are the parts of a URL?", answer: "A URL contains the Protocol (HTTP/HTTPS), Host/Domain, Path (directory path), Query Strings (params), and Fragment (hash anchor)." }
    ]
  },
  {
    id: "url-redirect-checker",
    categoryId: "url-tools",
    name: "URL Redirect Checker",
    description: "Trace complete HTTP request redirect paths to identify broken hops or loops.",
    iconName: "GitMerge",
    rating: 4.8,
    usageCount: 15400,
    popular: true,
    howToUse: [
      "Input a target address and click Trace redirects."
    ],
    seoTips: [
      "Audit affiliate links and outbound links to ensure they land securely on HTTPS endpoints without unnecessary intermediate redirect hops."
    ],
    faq: [
      { question: "Why trace redirects?", answer: "Excessive redirect chains slow down page speeds and waste crawl bandwidth." }
    ]
  },
  {
    id: "domain-age",
    categoryId: "url-tools",
    name: "Domain Age Checker",
    description: "Check the exact registration date, lifespan, and estimated authority of a web domain.",
    iconName: "Hourglass",
    rating: 4.7,
    usageCount: 16800,
    popular: true,
    howToUse: [
      "Type the target domain (e.g., google.com).",
      "Click 'Lookup Age' to query domain records and fetch registration metrics."
    ],
    seoTips: [
      "Older domains are generally trusted more, as they have established historical authority and backlink profiles."
    ],
    faq: [
      { question: "Does domain age matter for ranking?", answer: "Directly, it's a minor factor. But older domains benefit from existing backlink authority and trust built over time." }
    ]
  },
  {
    id: "whois-lookup",
    categoryId: "url-tools",
    name: "WHOIS Lookup",
    description: "Retrieve complete domain owner records, contact details, registrar, and expiry logs.",
    iconName: "Search",
    rating: 4.6,
    usageCount: 14200,
    popular: false,
    howToUse: [
      "Enter a domain URL and query WHOIS metadata."
    ],
    seoTips: [
      "Verify that your domain contact details are accurate to avoid ownership disputes or sudden registrar suspensions."
    ],
    faq: [
      { question: "What is WHOIS?", answer: "A public query-response database that stores registration and ownership information for domain names." }
    ]
  },
  {
    id: "dns-lookup",
    categoryId: "url-tools",
    name: "DNS Lookup",
    description: "Query full domain DNS records (A, AAAA, MX, TXT, CNAME, NS) for configuration audits.",
    iconName: "Globe2",
    rating: 4.8,
    usageCount: 18200,
    popular: true,
    howToUse: [
      "Input a domain name and select record query type.",
      "Review nameservers, MX priority tables, and verification TXT records."
    ],
    seoTips: [
      "Ensure SPF, DKIM, and DMARC TXT records are configured correctly to maintain high email deliverability from your domains."
    ],
    faq: [
      { question: "What is an A record?", answer: "It maps a domain name directly to the IPv4 address of the hosting web server." }
    ]
  },
  {
    id: "ip-lookup",
    categoryId: "url-tools",
    name: "IP Lookup",
    description: "Lookup geographical location, ASN organization, ISP, and coordinate maps for any IP address.",
    iconName: "MapPin",
    rating: 4.6,
    usageCount: 12900,
    popular: false,
    howToUse: [
      "Input an IP address (v4 or v6) or domain host.",
      "Check country, region, city, ISP name, and lat/long coordinates."
    ],
    seoTips: [
      "Audit server IP locations; hosting sites closer to your target audience improves response speed metrics."
    ],
    faq: [
      { question: "Does server IP country affect local SEO?", answer: "Yes, hosting on servers located in your target country can slightly improve localized search speeds and geographic relevance." }
    ]
  },
  {
    id: "url-shortener",
    categoryId: "url-tools",
    name: "URL Shortener UI",
    description: "Generate clean, short links to replace complex UTM campaigns and track redirection lists.",
    iconName: "Link",
    rating: 4.8,
    usageCount: 24200,
    popular: true,
    howToUse: [
      "Enter your long destination URL link.",
      "Generate a customized short slug if desired.",
      "Generate shortlink and manage saved shortlinks."
    ],
    seoTips: [
      "Use descriptive shortlinks on social media to keep shares clean, click-worthy, and branded."
    ],
    faq: [
      { question: "Are short URLs safe for SEO?", answer: "Yes, standard 301-redirect shortlinks safely transfer all ranking authority to the destination URL." }
    ]
  },
  {
    id: "utm-builder",
    categoryId: "url-tools",
    name: "UTM Builder",
    description: "Construct custom campaign URLs with standard UTM parameters to track marketing referrals in Analytics.",
    iconName: "Hammer",
    rating: 4.9,
    usageCount: 21300,
    popular: true,
    howToUse: [
      "Input destination URL link.",
      "Fill in Campaign Source (e.g., google), Campaign Medium (e.g., email), and Campaign Name.",
      "Optionally add term and content tags.",
      "Generate and copy the fully appended URL link."
    ],
    seoTips: [
      "Always use lowercase letters for campaign sources and mediums to avoid splitting traffic data inside Google Analytics logs."
    ],
    faq: [
      { question: "What is a UTM parameter?", answer: "A set of five tag parameters (Urchin Tracking Module) added to URLs to track referral sources in tracking suites." }
    ]
  },

  // Image SEO Tools
  {
    id: "image-alt-gen",
    categoryId: "image-seo",
    name: "Image Alt Text Generator",
    description: "Write descriptive, accessible, and keyword-rich image alternative attributes for search crawlers.",
    iconName: "Keyboard",
    rating: 4.7,
    usageCount: 13200,
    popular: false,
    howToUse: [
      "Describe what is happening in the image.",
      "Input optional target focus keywords.",
      "Generate alt tag strings ready for HTML inclusion."
    ],
    seoTips: [
      "Write alt tags that describe images accurately for visually impaired users. Do not stuff keywords, but include one naturally."
    ],
    faq: [
      { question: "What is an alt tag?", answer: "An HTML attribute assigned to `<img>` tags that provides text descriptions of images for crawlers and screen readers." }
    ]
  },
  {
    id: "image-filename",
    categoryId: "image-seo",
    name: "Image Filename Optimizer",
    description: "Clean up random file upload names (e.g., DSC_021.jpg) into clean, SEO-friendly, hyphenated filenames.",
    iconName: "FileSpreadsheet",
    rating: 4.6,
    usageCount: 11100,
    popular: false,
    howToUse: [
      "Enter a dirty filename or target descriptive text.",
      "Generate clean, lowercase, hyphen-separated filenames."
    ],
    seoTips: [
      "Google uses filenames directly to evaluate what an image contains. Always use lowercase hyphens (e.g., green-organic-tea.jpg)."
    ],
    faq: [
      { question: "Why avoid underscores in filenames?", answer: "Google states they treat hyphens as word separators, but do not separate words with underscores, treating them as single combined terms." }
    ]
  },
  {
    id: "image-compressor",
    categoryId: "image-seo",
    name: "Image Compressor",
    description: "Compress heavy PNG, JPG, and WEBP image files directly in your browser without quality loss.",
    iconName: "Minimize",
    rating: 4.9,
    usageCount: 38200,
    popular: true,
    howToUse: [
      "Select or drag-and-drop your image file (PNG/JPG/WEBP).",
      "Adjust the target compression quality slider.",
      "Click Compress to see savings statistics and download the lightweight image."
    ],
    seoTips: [
      "Compressing images is the #1 way to solve slow PageSpeed and high LCP issues. Keep image weights under 150KB."
    ],
    faq: [
      { question: "Is this compression secure?", answer: "Yes, compression runs 100% locally inside your browser's canvas; your images are never uploaded to our servers." }
    ]
  },
  {
    id: "image-resize",
    categoryId: "image-seo",
    name: "Image Resize Tool",
    description: "Resize image dimensions (width/height) to fit web page columns and prevent CLS.",
    iconName: "Expand",
    rating: 4.7,
    usageCount: 19400,
    popular: false,
    howToUse: [
      "Upload your target image file.",
      "Specify desired width/height in pixels and choose aspect ratio locks.",
      "Click Resize to crop/scale and download the resulting file."
    ],
    seoTips: [
      "Serving oversized images is a common Core Web Vitals error. Resize image files to their exact on-screen display coordinates."
    ],
    faq: [
      { question: "What is aspect ratio?", answer: "The ratio of an image's width to its height, preventing squishing or distortion when sizing." }
    ]
  },
  {
    id: "image-crop",
    categoryId: "image-seo",
    name: "Image Crop Tool",
    description: "Crop specific sections of your images to prepare perfect thumbnail shapes.",
    iconName: "Crop",
    rating: 4.6,
    usageCount: 12800,
    popular: false,
    howToUse: [
      "Upload image and drag/scale crop boundaries.",
      "Crop and download selected zones."
    ],
    seoTips: [
      "Crop banner images to standard 16:9 ratios to fit visual preview card rules beautifully on social networks."
    ],
    faq: [
      { question: "What is standard card size?", answer: "A 1.91:1 ratio is standard for open graph shares (e.g., 1200 x 630 pixels)." }
    ]
  },
  {
    id: "image-converter",
    categoryId: "image-seo",
    name: "Convert JPG PNG WEBP",
    description: "Convert heavy JPG/PNG assets into next-gen WEBP format to improve speed metrics.",
    iconName: "FileImage",
    rating: 4.9,
    usageCount: 31500,
    popular: true,
    howToUse: [
      "Upload JPG, PNG, or WEBP file.",
      "Select desired export format (WEBP, PNG, JPG).",
      "Download converted file instantly."
    ],
    seoTips: [
      "WebP images are on average 30% smaller than JPGs of similar quality, making them Google's recommended image format."
    ],
    faq: [
      { question: "Why convert to WebP?", answer: "It supports both lossy and lossless compression, transparency, and animation while keeping file sizes incredibly low." }
    ]
  },
  {
    id: "image-metadata",
    categoryId: "image-seo",
    name: "Image Metadata Viewer",
    description: "Inspect image files to view dimensions, formats, sizes, and nested EXIF tags.",
    iconName: "Eye",
    rating: 4.5,
    usageCount: 8100,
    popular: false,
    howToUse: [
      "Upload your image and view parsed file details."
    ],
    seoTips: [
      "Strip out sensitive EXIF metadata (GPS locations, camera serials) to optimize file weights and protect privacy."
    ],
    faq: [
      { question: "What is EXIF data?", answer: "Exchangeable Image File Format records camera hardware, lenses, shooting times, and GPS coordinates inside image files." }
    ]
  },
  {
    id: "lazy-load-gen",
    categoryId: "image-seo",
    name: "Lazy Load Generator",
    description: "Generate compliant image tags containing native lazy-loading and sizing attributes.",
    iconName: "Layers2",
    rating: 4.7,
    usageCount: 13400,
    popular: false,
    howToUse: [
      "Fill in your image path, width, height, and Alt string.",
      "Select loading strategy (lazy, eager, or auto).",
      "Click 'Generate Tag' to copy the element."
    ],
    seoTips: [
      "Always set `loading='lazy'` on all off-screen images to avoid blocking critical initial page load times."
    ],
    faq: [
      { question: "Should I lazy-load hero images?", answer: "No! Never lazy-load the primary image above-the-fold, as it delays Largest Contentful Paint (LCP) times." }
    ]
  },
  {
    id: "responsive-image-gen",
    categoryId: "image-seo",
    name: "Responsive Image Generator",
    description: "Compile HTML `<picture>` and `srcset` tags to serve customized sizes based on device screen widths.",
    iconName: "Scaling",
    rating: 4.8,
    usageCount: 15100,
    popular: true,
    howToUse: [
      "Input base image path.",
      "Select target responsive widths (320px, 768px, 1024px).",
      "Copy the compiled responsive picture block."
    ],
    seoTips: [
      "Serving responsive images ensures mobile users don't spend mobile bandwidth downloading heavy desktop-sized images."
    ],
    faq: [
      { question: "What is srcset?", answer: "An HTML attribute that lets authors specify multiple alternative image sources matching specific screen widths." }
    ]
  },

  // Content Analysis Tools
  {
    id: "readability-checker",
    categoryId: "content-analysis",
    name: "Readability Checker",
    description: "Evaluate the complexity of your text using Flesch Reading Ease and Coleman-Liau indexes.",
    iconName: "Bookmark",
    rating: 4.8,
    usageCount: 20100,
    popular: true,
    howToUse: [
      "Paste your text into the text box.",
      "Click 'Check Readability' to compute average sentence lengths, syllables, and readability scores.",
      "Review the grading recommendations and improve complex sentences."
    ],
    seoTips: [
      "Google ranks content that is easy to read. Aim for a Flesch-Kincaid score of 60+ (easily understood by 13-15 year olds)."
    ],
    faq: [
      { question: "Does readability affect ranking?", answer: "Yes. Hard-to-read text causes high bounce rates, sending negative engagement signals to ranking algorithms." }
    ]
  },
  {
    id: "seo-content-score",
    categoryId: "content-analysis",
    name: "SEO Content Score",
    description: "Audit your writing against on-page SEO best practices and retrieve a detailed performance score out of 100.",
    iconName: "TrendingUp",
    rating: 4.9,
    usageCount: 29800,
    popular: true,
    howToUse: [
      "Input your primary focus target keyword.",
      "Paste your article body text or raw HTML paragraphs.",
      "Press 'Calculate Score' to review scoring checklists, structural warnings, and optimization recommendations."
    ],
    seoTips: [
      "Aim for a score over 80. Ensure the primary keyword is in your first paragraph, H2 headings, and has a natural density of 1.5%."
    ],
    faq: [
      { question: "How does this scoring system evaluate text?", answer: "It scores based on keyword placements, heading densities, sentence lengths, links, and text formatting tags." }
    ]
  },
  {
    id: "heading-analyzer",
    categoryId: "content-analysis",
    name: "Heading Structure Analyzer",
    description: "Parse and audit your content's heading tag structures (H1-H6) to check layout accessibility.",
    iconName: "FolderHeart",
    rating: 4.7,
    usageCount: 15300,
    popular: false,
    howToUse: [
      "Paste your HTML or rich text contents.",
      "Press Analyze to view the visual heading indent map and nesting warnings."
    ],
    seoTips: [
      "A page should contain exactly one H1 tag. Nested subheadings must follow a clean sequence without skipping levels (e.g., avoid H2 straight to H4)."
    ],
    faq: [
      { question: "Why is heading order important?", answer: "It guides screen readers and search crawlers through the logical outline of your written ideas." }
    ]
  },
  {
    id: "meta-length-checker",
    categoryId: "content-analysis",
    name: "Meta Length Checker",
    description: "Analyze the character counts of your meta fields to fit layout pixels safely.",
    iconName: "Grid",
    rating: 4.6,
    usageCount: 11800,
    popular: false,
    howToUse: [
      "Input proposed SEO title and meta description strings.",
      "Check the character warnings and gauges."
    ],
    seoTips: [
      "Draft titles between 50-60 characters and descriptions between 120-155 characters for high Google results safety."
    ],
    faq: [
      { question: "What happens if my description is too long?", answer: "Google truncates it with trailing ellipses (...), cutting off your value proposition or CTA lines." }
    ]
  },
  {
    id: "internal-link-suggest",
    categoryId: "content-analysis",
    name: "Internal Link Suggestion",
    description: "Scan your text content to automatically find anchor texts and suggest logical internal link paths.",
    iconName: "Shuffle",
    rating: 4.7,
    usageCount: 14900,
    popular: false,
    howToUse: [
      "Paste your text paragraphs.",
      "Specify your site directories or core target keyword URLs.",
      "Review the match suggestions table and copy recommended anchor code blocks."
    ],
    seoTips: [
      "Internal linking is the most underrated SEO tactic. It distributes PageRank authority to subpages and helps bots map your sitemap."
    ],
    faq: [
      { question: "What is anchor text?", answer: "The clickable, visible text inside a hyperlink. Best practices require descriptive, non-generic phrases." }
    ]
  },
  {
    id: "external-link-checker",
    categoryId: "content-analysis",
    name: "External Link Checker",
    description: "Extract and audit all external outbound links to check rel settings and indexing tags.",
    iconName: "ExternalLink",
    rating: 4.6,
    usageCount: 10500,
    popular: false,
    howToUse: [
      "Paste your HTML content and run link extraction checks."
    ],
    seoTips: [
      "Set `rel='nofollow'` on sponsored links or user-generated blog comments to avoid leaking authority points or violating Google spam rules."
    ],
    faq: [
      { question: "What does rel='noopener noreferrer' do?", answer: "These are security tags that prevent cross-origin site hijacking and hide referrers when navigating outbound." }
    ]
  },
  {
    id: "duplicate-content",
    categoryId: "content-analysis",
    name: "Duplicate Content Checker",
    description: "Compare two written pieces to calculate similarity ratios and verify original authorship.",
    iconName: "Copy",
    rating: 4.8,
    usageCount: 23200,
    popular: true,
    howToUse: [
      "Paste original text in the left pane and revised text in the right pane.",
      "Click 'Check Similarity' to run Levenshtein-distance comparison algorithms."
    ],
    seoTips: [
      "Avoid publishing duplicate pages. Google ignores duplicate content, selecting only one version to index and hide the rest."
    ],
    faq: [
      { question: "Will Google ban my site for duplicate content?", answer: "Rarely a direct ban. Instead, Google simple filters out identical results to keep search listings varied and unique." }
    ]
  },
  {
    id: "grammar-suggestion",
    categoryId: "content-analysis",
    name: "Grammar Suggestion",
    description: "Scan your text copy to flag passive voice, repetitive phrases, and readability improvements.",
    iconName: "CheckCircle",
    rating: 4.7,
    usageCount: 18100,
    popular: false,
    howToUse: [
      "Paste content and run audits."
    ],
    seoTips: [
      "Writing active, engaging paragraphs improves user on-page dwell time, which signals high quality to search engine algorithms."
    ],
    faq: [
      { question: "Does grammar impact rankings?", answer: "Yes, poor spelling and unorganized grammar reflect low-quality content, causing bad user signals." }
    ]
  },
  {
    id: "reading-time",
    categoryId: "content-analysis",
    name: "Reading Time Calculator",
    description: "Calculate accurate reading and speaking times based on word complexity averages.",
    iconName: "Clock",
    rating: 4.6,
    usageCount: 12500,
    popular: false,
    howToUse: [
      "Paste target content and review reading and speaking duration estimations."
    ],
    seoTips: [
      "Disclosing estimated reading time at the top of long-form articles prepares users, reducing initial page bounce rates."
    ],
    faq: [
      { question: "What is average adult reading speed?", answer: "An average adult reads approximately 200 to 250 words per minute." }
    ]
  }
];

export const BLOG_POSTS: SEOBlogPost[] = [
  {
    id: "post-1",
    title: "The Ultimate Guide to Google Rank Signals in 2026",
    slug: "google-rank-signals-guide-2026",
    excerpt: "Discover the core ranking algorithms that govern search visibility in 2026. From AI-driven search models to Core Web Vitals, learn how to prepare your site.",
    content: `
# The Ultimate Guide to Google Rank Signals in 2026

Google's search landscape has undergone dramatic shifts over the last few years. Today, ranking #1 is not just about sprinkling keywords or buying backlinks. It's about providing **comprehensive, authoritative, and structurally sound user experiences**.

In this guide, we break down the definitive ranking signals that you must optimize for to dominate organic listings.

---

## 1. Topical Authority and Contextual Completeness

Search engines no longer match exact phrases; they understand topics. With the full deployment of Google’s advanced AI search models, search crawlers focus heavily on the semantic depth of your content.

*   **Topic Clusters:** Group your content around core pillars. Create a comprehensive 'Pillar Page' and link multiple related 'Cluster Posts' back to it.
*   **Semantic Coverage:** Use Latent Semantic Indexing (LSI) terms naturally. If writing about "organic gardening," crawlers expect to find terms like "compost," "soil health," "mulch," and "pests."

## 2. Page Experience and Core Web Vitals

User experience is a major ranking factor. A slow, shifting website will not rank well.

*   **Interaction to Next Paint (INP):** INP measures the user latency of interactive events on your pages. Keep INP under **200 milliseconds** by deferring heavy JavaScript execution.
*   **Largest Contentful Paint (LCP):** Your primary hero elements must load in under **2.5 seconds**. Optimize LCP by serving next-gen images (WebP/AVIF) and using reliable, fast hosting.
*   **Cumulative Layout Shift (CLS):** Fix visual layout shifts by assigning explicit width and height dimensions to all your image assets.

## 3. Helpful, Human-First Content

Google's Helpful Content System penalizes thin, search-engine-first articles.

*   **E-E-A-T Principle:** Demonstrate **Experience, Expertise, Authoritativeness, and Trustworthiness**. Include clear author bios, link to high-authority external sources, and back up assertions with statistics.
*   **Actionable Value:** Answer user intent immediately. Avoid long, fluffy intros. Use bullet points and clear summaries to make your content highly scannable.

---

*Optimize your pages today using SEONest's comprehensive free toolset to verify your metadata, crawl signals, and readability indices.*
    `,
    category: "SEO Strategy",
    author: "Elena Vance",
    date: "June 18, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&q=80&w=800",
    tags: ["SEO", "Google Ranking", "Core Web Vitals", "Helpful Content"],
    seoTitle: "Google Ranking Factors Guide 2026 | SEONest",
    seoDesc: "Discover the definitive Google ranking factors for 2026. Learn how to optimize topical authority, Core Web Vitals, and Helpful Content for search success."
  },
  {
    id: "post-2",
    title: "10 Technical SEO Audit Steps to Drive Huge Organic Growth",
    slug: "10-technical-seo-audit-steps",
    excerpt: "A simple, comprehensive checklist to locate crawl errors, resolve duplicate canonical tags, fix redirect loops, and optimize index budgets.",
    content: `
# 10 Technical SEO Audit Steps to Drive Huge Organic Growth

Even the best-written article will struggle to rank if search engine bots cannot crawl, render, and index your website properly. A periodic technical audit is vital to keep your domain in peak health.

Here is a 10-step checklist to ensure your site is perfectly crawl-ready.

---

## 1. Check Indexing Directives
Search for accidental \`noindex\` tags that tell search engines to ignore your best pages. Open Google Search Console and inspect the "Indexing" tab to verify index statuses.

## 2. Audit robots.txt Rules
Verify your robots.txt file is positioned in your root directory (\`https://yoursite.com/robots.txt\`). Ensure it does not block essential CSS or JS assets that Googlebot needs to render layout elements.

## 3. Verify XML Sitemap Inclusions
A clean sitemap is vital.
*   Exclude redirections, broken links, and non-canonical pages.
*   Keep sitemaps under 50,000 URLs.
*   Submit sitemaps directly inside Google Search Console.

## 4. Resolve Canonical Tag Errors
Ensure every indexable page has a unique self-referencing canonical tag. This prevents duplicate content penalizations caused by URL sorting parameters or tracking codes.

## 5. Trace and Eliminate Redirect Chains
Audit redirect trails. Avoid multi-hop redirections (Page A -> Page B -> Page C). Keep transitions to single permanent 301 redirects to preserve crawl energy and page speeds.

## 6. Fix Broken Outbound Links
Outbound dead links create bad user experiences and signal a stale, unmaintained website. Run **SEONest's Broken Link Checker** to locate 404 targets and replace them.

## 7. Enforce HTTPS Protocols
Security is a non-negotiable search signal. Redirect all HTTP calls to secure HTTPS directories, and audit SSL cert configurations.

---

*Take control of your technical health. Use SEONest's advanced Technical SEO tools to generate perfect Robots.txt files, structured Schema code, and run instant redirect audits.*
    `,
    category: "Technical SEO",
    author: "Marcus Brody",
    date: "June 12, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tags: ["Technical SEO", "Sitemap", "Robots.txt", "Crawling", "Redirects"],
    seoTitle: "10-Step Technical SEO Audit Checklist | SEONest",
    seoDesc: "Perform a technical SEO audit using our 10-step checklist. Resolve crawl errors, canonical duplicates, redirect loops, and boost search crawling budgets."
  },
  {
    id: "post-3",
    title: "Why Image Optimization is the Underrrated Key to Page Speed",
    slug: "image-optimization-for-seo-speed",
    excerpt: "Learn how converting to WebP, setting explicit aspect ratios, and writing descriptive alt attributes can boost both image search rankings and page speeds.",
    content: `
# Why Image Optimization is the Underrated Key to Page Speed

Heavy, unoptimized images are the leading cause of high page loading times and low Core Web Vitals scores. If your page takes longer than 3 seconds to load, over 40% of visitors will bounce before seeing your contents.

By spending just a few minutes optimizing your visual media assets, you can secure double benefits: **blazing-fast page speeds and organic traffic from Google Image Search**.

---

## 1. Serve Next-Generation Formats
Traditional JPEG and PNG files are far too heavy for optimized web layouts.
*   **WebP:** Keeps files up to 30% smaller than JPEGs while retaining high visual fidelity.
*   **AVIF:** Offers even higher compression metrics, ideal for high-resolution graphics.

## 2. Resize Assets to Match Layout Display Columns
Never upload a raw 5000-pixel camera image to display in a small 600-pixel blog container. Sizing images correctly on your local machine before upload saves massive data payloads and lowers LCP times.

## 3. Specify Explicit Aspect Ratio Attributes
Always add \`width\` and \`height\` attributes on your \`<img>\` tags:
\`\`\`html
<img src="happy-team.webp" width="800" height="450" alt="Our team laughing at the office" loading="lazy" />
\`\`\`
This lets the browser reserve precise page dimensions before assets download, preventing annoying Cumulative Layout Shifts.

## 4. Utilize Native Lazy Loading
Add the \`loading="lazy"\` attribute on all images below-the-fold. This tells the browser to only fetch images as users scroll near them, saving valuable initial page load bandwidth.

---

*Start optimizing your image assets instantly. Use SEONest's free Image Compressor, WebP Converter, Alt Tag Writer, and Lazy Load Generators.*
    `,
    category: "Image Optimization",
    author: "Sophie Lin",
    date: "May 29, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=800",
    tags: ["Image SEO", "WebP Converter", "LCP", "Page Speed", "Lazy Loading"],
    seoTitle: "How to Optimize Website Images for Faster Page Speeds | SEONest",
    seoDesc: "Optimize your website images to boost page speeds. Convert files to WebP, define explicit aspect dimensions, and implement native lazy-loading."
  }
];

export const SYSTEM_FAQS: SEOFAQ[] = [
  {
    id: "sys-faq-1",
    question: "Are the SEO tools on SEONest truly free to use?",
    answer: "Yes, 100% of the tools on SEONest are completely free of charge. You don't need a subscription or credit card. Some AI tools leverage server-side Gemini resources and operate with safe hourly limits to keep the platform free for everyone.",
    category: "General"
  },
  {
    id: "sys-faq-2",
    question: "Do I need to create an account or login to use the tools?",
    answer: "No registration is required. You can use any of our 50+ SEO, technical, and text tools directly from your browser instantly. However, registering a free account lets you bookmark favorite tools and track your usage history.",
    category: "General"
  },
  {
    id: "sys-faq-3",
    question: "Is my pasted data safe and private on SEONest?",
    answer: "Absolutely. Privacy is our top concern. Processing for text, URLs, and image compressors happens entirely locally inside your browser via client-side JavaScript. For our AI generators, text snippets are safely piped to the secure Gemini API over HTTPS and are never stored on our servers or sold.",
    category: "Security"
  },
  {
    id: "sys-faq-4",
    question: "How do your sitemap and robots.txt tools help indexing?",
    answer: "They build standard-compliant files (XML and TXT formats) that search engine bots crawl to discover all your website subfolders, and ignore folders you want to hide (like admin panels or dev areas).",
    category: "Technical SEO"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Rohan Sharma",
    role: "Senior SEO Consultant",
    company: "Digitize India Agency",
    comment: "SEONest has become an indispensable utility in our daily workflow. Having fully functional Schema, Sitemap, and Robots checkers in a single slick, ad-free interface is a godsend for agencies.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-2",
    name: "Sarah Jenkins",
    role: "Niche Blog Owner",
    company: "NourishBlend.com",
    comment: "The Keyword Density Checker and Readability tool saved me from getting penalized for keyword stuffing. The AI outline generator creates outlines that actually rank on page one of Google!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-3",
    name: "Vikram Malhotra",
    role: "Digital Marketer",
    company: "GrowthFlow SaaS",
    comment: "I used the Image Compressor and JPG-to-WebP converter on my entire site. My Google Mobile PageSpeed score jumped from 54 to 98! Literally saved us thousands in developer fees.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];
