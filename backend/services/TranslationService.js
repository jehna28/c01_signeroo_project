class TranslationService {
  
  constructor(commonPhraseRepository, openRouterService) {
    this.commonPhraseRepository = commonPhraseRepository;
    this.openRouterService = openRouterService;
  }

  async translatePhrase(text) {
      // Return video URL of signing for common phrases
      if (await this.commonPhraseRepository.isCommonPhrase(text)) {
        const videoUrl = await this.commonPhraseRepository
                                   .fetchCommonPhraseUrl(text);
        return { videoUrl: videoUrl };
      }

      // else translate to gloss
      const gloss = await this.openRouterService.sendPrompt(text);

      // TODO: convert gloss to image or video of signing
      return { gloss: gloss };
  }
}

export default TranslationService;