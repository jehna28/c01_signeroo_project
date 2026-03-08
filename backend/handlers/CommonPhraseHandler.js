import TranslationHandler from './TranslationHandler.js';

class CommonPhraseHandler extends TranslationHandler {
  constructor(commonPhraseRepository) {
    super();
    this.repository = commonPhraseRepository;
  }

  async process(request) {
    console.log('Checking if common phrase:', request.text);
    
    const commonPhrase = await this.repository.getCommonPhrase(request.text);
    
    if (commonPhrase) {
      console.log('Found common phrase! Returning video directly.');
      // This handler can process the request completely
      return {
        ...request,
        videoUrl: this.repository.getVideoUrl(commonPhrase.videoUrl),
        completed: true, // Signal that chain should stop here
        handledBy: 'CommonPhraseHandler'
      };
    }
    
    console.log('Not a common phrase, passing to next handler...');
    // Pass through unchanged, chain continues
    return request;
  }
}

export default CommonPhraseHandler;