import express from "express";
import TranslationController from "../controllers/TranslationController.js";
import GlossVideoRepository from "../repositories/GlossVideoRepository.js";
import CommonPhraseRepository from "../repositories/CommonPhraseRepository.js";
import OpenRouterService from "../services/OpenRouterService.js";
import TranslationService from "../services/TranslationService.js";
import GlossVideoService from "../services/GlossVideoService.js";
import StitchVideoService from "../services/StitchVideoService.js";
import VideoAssetService from "../services/VideoAssetService.js";
import TranslationChainFactory from "../factories/TranslationChainFactory.js";

const router = express.Router();

// Repositories
const glossVideoRepository = new GlossVideoRepository();
const commonPhraseRepository = new CommonPhraseRepository();

// Services
const openRouterService = new OpenRouterService();
const videoAssetService = new VideoAssetService();
const glossVideoService = new GlossVideoService(glossVideoRepository);
const stitchVideoService = new StitchVideoService(glossVideoRepository, videoAssetService);

// Create the handler chain using the factory
const translationChain = TranslationChainFactory.createChain(
  commonPhraseRepository,
  openRouterService,
  glossVideoService,
  stitchVideoService
);

const translationService = new TranslationService(translationChain);
const translationController = new TranslationController(translationService);

router.post("/", translationController.translate.bind(translationController));

export default router;