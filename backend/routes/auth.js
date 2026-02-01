import express from "express";
import AuthController from "../controllers/AuthController.js";

const router = express.Router();

// Register user
router.post("/register", AuthController.register);

// User login
router.post("/login", AuthController.login);

export default router;
