// src/lib/google.ts
import { GoogleGenAI } from "@google/genai";

export const google = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export const GEMINI_MODELS = {
  FAST: "gemini-3.1-flash-lite",
  FALLBACK: "gemini-flash-lite-latest",
  BEST: "gemini-3.5-flash",
} as const;