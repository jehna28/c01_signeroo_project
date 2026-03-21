import express from "express";
import SavedTransController from "../controllers/SavedTransController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.patch("/save", authMiddleware, SavedTransController.markSavedTranslation);
router.get("/saved", authMiddleware, SavedTransController.getSavedMessages);
router.get("/recent", authMiddleware, SavedTransController.getRecentMessages);
router.delete("/delete/:id", authMiddleware, SavedTransController.deleteSavedMessage);

export default router;