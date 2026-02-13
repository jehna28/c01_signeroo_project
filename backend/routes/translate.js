import express from "express";
import TranslateController from "../controllers/TranslateController.js";

const router = express.Router();

router.post("/", TranslateController.translate);

export default router;
