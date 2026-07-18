import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const google = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

async function main() {
  const response = await google.models.generateContent({
    model: "gemini-3.5-flash",
    contents: "Say hello",
  });

  console.log(response.text);
}

main().catch(console.error);