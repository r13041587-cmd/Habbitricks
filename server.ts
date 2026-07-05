import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK server-side (using recommended User-Agent and key checks)
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is not configured.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// 1. API ROUTES (Must declare BEFORE Vite Middleware)
app.post("/api/ai/coach", async (req, res) => {
  try {
    const { prompt, routines, logs } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(503).json({ 
        error: "Gemini client offline. Please configure GEMINI_API_KEY inside AI Studio UI secrets." 
      });
    }

    // Compose a rich, contextual system prompt
    const systemPrompt = `You are the ultimate futuristic, game-styled AI Oracle Coach in Habitverse.
Your objective is to help the user "Level Up Their Real Life".
Analyze the user's daily routines and logged consistency metrics with absolute surgical precision.
Routines: ${JSON.stringify(routines || [])}
Recent Daily Logs: ${JSON.stringify(logs || {})}

Keep your tone: futuristic, encouraging, game-mechanic styled, and extremely actionable.
Refer to game levels, streaks, XP multiplier potentials, travel bottlenecks, and active recall.
Format with clean markdown bullets, short bold text segments, and clear advice.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt || "Analyze my schedule overview",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const text = response.text || "Oracle transmission stream faded. Re-routing telemetry...";
    res.json({ response: text });
  } catch (error: any) {
    console.error("Gemini server error:", error);
    res.status(500).json({ error: error?.message || "Failed to query Gemini model." });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "HABITVERSE_CORE" });
});

// 2. VITE DEV SERVER OR STATIC PRODUCTION FLOW
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    console.log("Mounting Vite Development Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving Production Static Assets...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Habitverse Server online on http://0.0.0.0:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to bootstrap Habitverse server:", err);
});
