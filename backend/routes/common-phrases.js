import express from "express";
import CommonPhraseController from "../controllers/CommonPhraseController.js";
import CommonPhraseService from "../services/CommonPhraseService.js";
import CommonPhraseRepository from "../repositories/CommonPhraseRepository.js";

const router = express.Router();

const commonPhraseRepository = new CommonPhraseRepository();
const commonPhraseService = new CommonPhraseService(commonPhraseRepository);
const commonPhraseController = new CommonPhraseController(commonPhraseService);

// Get all common phrase categories
router.get("/categories", commonPhraseController.getCategories
                                                .bind(commonPhraseController));

// Add new common phrase category
// router.post("/categories", commonPhraseController.addCategory
//                                                  .bind(commonPhraseController));

// Get common phrases in category
router.get("/categories/:category/phrases", 
           commonPhraseController.getPhrasesInCategory
                                 .bind(commonPhraseController));

// Add new common phrase
// router.post("/phrases", commonPhraseController.addPhrase
//                                               .bind(commonPhraseController));

export default router;