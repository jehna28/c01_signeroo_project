class TranslationService {

  constructor(commonPhraseRepository, openRouterService, glossVideoService,
              stitchVideoService) {
    this.commonPhraseRepository = commonPhraseRepository;
    this.openRouterService = openRouterService;
    this.glossVideoService = glossVideoService;
    this.stitchVideoService = stitchVideoService;
  }

  // Translate text to sign language video
  async translatePhrase(text, emotion, language) {
    // if common phrase, fetch video directly without LLM
    const commonPhrase = await this.commonPhraseRepository.getCommonPhrase(text);
    if (commonPhrase)
      return { videoUrl: this.commonPhraseRepository.getVideoUrl(commonPhrase.videoUrl) };

    //const llmResponse = await this.openRouterService.sendPrompt(text);
    const llmResponse = "A B" // Mock response

    const glossSequence = llmResponse.split(/\s+/);

    let url = null;

    if (glossSequence.length === 1)
      url = await this.glossVideoService.fetchGlossVideo(glossSequence[0], language);
    else {
      const videoSegments = await this.glossVideoService.fetchGlossVideos(glossSequence, language);
      const [fileName, videoBuffer] = await this.stitchVideoService.merge(videoSegments);
      url = await this.glossVideoService.uploadTranslationVideo(fileName, videoBuffer);
    }

    return { gloss: glossSequence, videoUrl: url };
  }
}

export default TranslationService;