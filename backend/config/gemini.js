import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { GoogleGenAI } from "@google/genai";

const envPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.env");
config({ path: envPath });

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in backend/.env");
}

const ai = new GoogleGenAI({ apiKey });

export default ai;