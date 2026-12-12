import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing from .env");
}

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    vertexai: false
});

// Convert text into embedding
export const createEmbedding = async (text, taskType) => {
    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,
        config: {
            taskType
        }
    });

    return response.embeddings[0].values;
};

// Generate answer using Gemini
export const generateAnswer = async (question, context) => {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `
            Answer using only the following document information.

            Document:
            ${context}

            Question:
            ${question}

            If the answer is not available,
            say "Answer not found in the uploaded document."
        `
    });

    return response.text;
};