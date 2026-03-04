import { NotFoundError } from "../errors/AppErrors.js";

class GlossVideoService {
  
  constructor(glossVideoRepository) {
    this.glossVideoRepository = glossVideoRepository;
  }

  // Fetch the signing video URL for a given gloss and language
  async fetchGlossVideo(gloss, language = 'SASL') {
    return await this.glossVideoRepository
                     .fetchGlossVideoByLanguage(gloss, language);
  }

  // Fetch signing videos for multiple glosses
  async fetchGlossVideos(glosses, language = 'SASL') {
    const results = await Promise.allSettled(
      glosses.map(gloss => this.fetchGlossVideo(gloss, language))
    );

    // Check for any failed results (missing videos)
    const failedGlosses = results
      .map((result, index) => result.status === 'rejected' ? glosses[index] : null)
      .filter(gloss => gloss !== null);
    
    if (failedGlosses.length > 0) {
      const glossList = failedGlosses.join(', ');
      throw new NotFoundError(
        `No translation found for the following gloss(es): ${glossList}`
      );
    }

    return results.map(result => result.value);
  }

  // upload translation video to DB and return public URL
  async uploadTranslationVideo(fileName, video) {
    if (!fileName || !video)
      return;

    return await this.glossVideoRepository.addTranslationVideo(fileName, video);
  }

  // Remove translation video by file name
  async removeTranslationVideo(fileName) {
    if (!fileName)
      return;

    await this.glossVideoRepository.removeGlossVideo(fileName);
  }
}

export default GlossVideoService;