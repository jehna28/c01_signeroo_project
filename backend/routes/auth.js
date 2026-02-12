import express from "express";
import AuthController from "../controllers/AuthController.js";

const router = express.Router();

// Local auth
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

// Google auth
router.post("/google", AuthController.googleLogin);

export default router;
