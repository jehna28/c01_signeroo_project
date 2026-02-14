import { ExistsError } from "../errors/AppErrors.js";

class CommonPhraseService {

  constructor(commonPhraseRepository) {
    this.commonPhraseRepository = commonPhraseRepository;
  }

  // Add new common phrase category
  async addCategory(categoryName) {
    if (await this.commonPhraseRepository.isCategoryExists(categoryName.trim()))
      throw new ExistsError("Category already exists");

    return await this.commonPhraseRepository
                     .addCommonPhraseCategory(categoryName.trim());
  }

  // Add new common phrase
  async addPhrase(phrase, category, videoUrl = null) {
    if (await this.commonPhraseRepository.getCommonPhrase(phrase.trim()))
      throw new ExistsError("Phrase already exists");
    
    return await this.commonPhraseRepository
                     .addCommonPhrase(phrase, category, videoUrl);
  }

  // Retrieve all common phrase categories
  async getAllCategories() {
    return await this.commonPhraseRepository.fetchCommonPhraseCategories();
  }

  // Retrieve common phrases in category
  async getPhrasesByCategory(category) {
    return await this.commonPhraseRepository
                     .fetchCommonPhrasesByCategory(category);
  }

  // Retrieve video URL of the signing of common phrase
  async getPhraseVideoUrl(commonPhrase) {
    return await this.commonPhraseRepository
                     .fetchCommonPhraseUrl(commonPhrase);
  }
}

export default CommonPhraseService;
