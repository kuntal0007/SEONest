import express, { Request, Response } from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Lazy initialization for GoogleGenAI SDK to prevent app crashing on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required for AI features. Please configure it in your Secrets Panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Middleware to parse JSON payloads safely
app.use(express.json({ limit: "5mb" }));

// API endpoints go here FIRST
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "healthy", time: new Date().toISOString() });
});

// AI Generation Proxy endpoint using Gemini 3.5 Flash (for standard text tasks)
app.post("/api/ai/generate", async (req: Request, res: Response) => {
  try {
    const { toolId, prompt, context } = req.body;

    if (!toolId || !prompt) {
      res.status(400).json({ error: "Missing required toolId or prompt fields." });
      return;
    }

    // Check key existence before trigger
    if (!process.env.GEMINI_API_KEY) {
      res.status(403).json({
        error: "GEMINI_API_KEY is not configured. Please add your Gemini API Key in the Settings > Secrets panel of Google AI Studio.",
      });
      return;
    }

    const ai = getAiClient();
    let systemInstruction = "You are a senior professional SEO and digital copywriting assistant. Always format your output cleanly using markdown headings, lists, and tables. Highlight primary keywords in bold. Be concise, actionable, and extremely practical.";
    let userMessage = "";

    if (toolId === "ai-content-outline") {
      systemInstruction += " You specialize in designing comprehensive, high-ranking, and logically structured content briefs and article outlines.";
      userMessage = `Generate an advanced SEO Content Outline for the topic: "${prompt}".
Target Audience: ${context?.audience || "General Readers"}.
Secondary Keywords to Include: ${context?.keywords || "LSI semantic keywords"}.

Please structure the response as follows:
1. Meta Title Suggestions (3 options, under 60 chars)
2. Meta Description Suggestions (3 options, under 155 chars)
3. Structured Outline mapping H2, H3, and H4 tags. For each main heading, write a brief bullet point on 'What to cover' and 'Primary Search Intent'.
4. Recommended Word Count, Heading Count, and Internal Linking Suggestions.
5. Actionable FAQ questions to add.`;
    } else if (toolId === "faq-generator") {
      systemInstruction += " You specialize in generating high-conversion FAQ questions and concise answers that satisfy Google's 'People Also Ask' (PAA) and Featured Snippet parameters.";
      userMessage = `Generate an SEO FAQ List for the topic/keyword: "${prompt}".
Total Questions needed: ${context?.count || 5}.
Tone of Voice: ${context?.tone || "Professional and Helpful"}.

Format the response cleanly with:
- The question as an H3 header (e.g. "### Q1: What is...")
- A concise answer under 40-50 words (great for snippets!)
- Brief explanation of WHY this question matters for SEO and what Schema tag to attach to it.`;
    } else if (toolId === "keyword-suggestion") {
      systemInstruction += " You are an expert keyword research planner.";
      userMessage = `For the seed keyword: "${prompt}", generate a list of 15 highly profitable keyword suggestions.
For each suggestion, provide:
1. The exact keyword phrase
2. Search Volume estimate (High/Medium/Low)
3. Estimated Keyword Difficulty (on a 0-100 scale)
4. Primary Search Intent (Informational, Navigational, Commercial, or Transactional)
5. Suggested H2/H3 header contextual placement.

Format this as a clean markdown table.`;
    } else {
      // Generic text/content optimization request
      userMessage = `Analyze and optimize the following SEO copywriting request:
Topic/Content: "${prompt}"
Context parameters: ${JSON.stringify(context || {})}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text;
    res.json({ result: text });
  } catch (error: any) {
    console.error("Gemini API server error:", error);
    res.status(500).json({ error: error.message || "An error occurred while generating AI content." });
  }
});

export default app;
