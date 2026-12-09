import express from "express";
import { askGemini } from "../controller/aiController.js";
//import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();
// only logged-in users can ask Gemini
// router.post("/ask", authMiddleware, askGemini);
// AI Assistant route
router.post("/ask", askGemini);

export default router;