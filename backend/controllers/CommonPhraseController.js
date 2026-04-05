import { ExistsError } from "../errors/AppErrors.js";

class CommonPhraseController {
  
  constructor(commonPhraseService) {
    this.commonPhraseService = commonPhraseService;
  }

  // Add new common phrase category
  async addCategory(req, res) {
    try {
      const { category } = req.body;

      if (!category)
        return res.status(400).json({ error: "Category name is required" });

      await this.commonPhraseService.addCategory(category);
      res.status(201).json({
        message: `Category '${category}' added successfully`
      });
    }
    catch (error) {
      if (error instanceof ExistsError)
        return res.status(409).json({ error: error.message });
      console.log(error)
      res.status(500).json({ error: "Internal server error" });
    }
  }
  
  // Add new common phrase
  async addPhrase(req, res) {
    try {
      const { phrase, category, videoFile } = req.body;

      if (!phrase || !category)
        return res.status(400)
                  .json({ error: "Phrase and category are required" });

      const commonPhrase = await this.commonPhraseService
                             .addPhrase(phrase, category, videoFile);
      res.status(201).json({
        message: `Phrase '${phrase}' added successfully`,
        phrase: commonPhrase
      });
    }
    catch (error) {
      if (error instanceof ExistsError)
        return res.status(409).json({ error: error.message });
      res.status(500).json({ error: "Internal server error" });
    } 
  }

  // Get all common phrase categories
  async getCategories(req, res) {
    try {
      const categories = await this.commonPhraseService.getAllCategories();
      res.status(200).json({ categories });
    }
    catch (error) {
      console.log(error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Get common phrases in category
  async getPhrasesInCategory(req, res) {
    try {
      const { category } = req.params;
      const phrases = await this.commonPhraseService
                                .getPhrasesByCategory(category);
      res.status(200).json({ phrases });
    }
    catch (error) {
      console.log(error);
      res.status(500).json({ error: "Internal server error" });
    } 
  }
}

export default CommonPhraseController;
