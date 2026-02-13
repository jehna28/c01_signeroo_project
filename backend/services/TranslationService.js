class TranslationService {
  
  constructor(commonPhraseRepository, openRouterService) {
    this.commonPhraseRepository = commonPhraseRepository;
    this.openRouterService = openRouterService;
  }

  async translatePhrase(text) {
    
      // If text is common phrase, return video URL of its signing if any
      const commonPhrase = await this.commonPhraseRepository
                                     .getCommonPhrase(text);
      if (commonPhrase) {
        const videoUrl = this.commonPhraseRepository
                             .getVideoUrl(commonPhrase.videoUrl);
        return { videoUrl: videoUrl };
      }

      // else translate to gloss
      const gloss = await this.openRouterService.sendPrompt(text);

      // TODO: convert gloss to image or video of signing
      return { gloss: gloss };
  }
}

export default TranslationService;