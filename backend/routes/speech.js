import express from "express";
import SpeechController from "../controllers/SpeechController.js";
import SpeechService from "../services/SpeechService.js";

const router = express.Router();

const speechService = new SpeechService(process.env.DEEPGRAM_API_KEY);
const speechController = new SpeechController(speechService);

router.post(
    "/", 
    express.raw({ type: "audio/*", limit: "10mb" }),
    speechController.transcribe.bind(speechController)
);

export default router;