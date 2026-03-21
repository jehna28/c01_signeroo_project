import express from "express";
import ProfileController from "../controllers/ProfileController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.patch("/", authMiddleware, ProfileController.updateProfileInfo);
router.get("/", authMiddleware, ProfileController.getProfileData);

router.post("/request-password-reset", authMiddleware, ProfileController.requestPasswordReset);
router.post("/confirm-password-reset", ProfileController.confirmPasswordReset);

export default router;