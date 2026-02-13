import express from "express";
import TranslationController from "../controllers/TranslationController.js";
import CommonPhraseRepository from "../repositories/CommonPhraseRepository.js";
import OpenRouterService from "../services/OpenRouterService.js";
import TranslationService from "../services/TranslationService.js";

const router = express.Router();

const commonPhraseRepository = new CommonPhraseRepository();
const openRouterService = new OpenRouterService();
const translationService = new TranslationService(commonPhraseRepository, openRouterService);
const translationController = new TranslationController(translationService);

router.post("/", translationController.translate.bind(translationController));

export default router;
