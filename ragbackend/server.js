import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRouter.js";

dotenv.config();
console.log("Gemini API Key loaded:", !!process.env.GEMINI_API_KEY);
const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

// PDF chatbot APIs
app.use("/api/documents", documentRoutes);
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on ${PORT}`);
    });

});