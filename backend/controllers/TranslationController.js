import { NotFoundError } from "../errors/AppErrors.js";

class TranslationController {

  constructor(translationService) {
    this.translationService = translationService;
  }

  async translate(req, res) {
    try {
      const { text, emotion, language } = req.body;
      
      if (!text)
        return res.status(400).json({ error: "Text input is required" });
      
      const result = await this
        .translationService
        .translatePhrase(text, emotion, language == null ? 'SASL' : language);
      
      res.status(200).json({ result });
    }
    catch (error) {
      if (error instanceof NotFoundError)
        return res.status(404).json({ error: error.message });
      res.status(500).json({ error: "Internal server error" });
      console.log(error);
    }
  }
}

export default TranslationController;
