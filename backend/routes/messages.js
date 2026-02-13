import express from "express";
import MessageController from "../controllers/MessageController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, MessageController.saveMessage);
router.get("/", authMiddleware, MessageController.getMessages);

export default router;
