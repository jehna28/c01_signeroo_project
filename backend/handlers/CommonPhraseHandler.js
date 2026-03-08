import TranslationHandler from './TranslationHandler.js';

/**
 * CHAIN OF RESPONSIBILITY - Concrete Handler
 * 
 * Role: First handler in the chain. Checks if the input text matches any
 * pre-defined common phrases that have direct video translations.
 * 
 * Why this order:
 * Common phrases are the fastest to process and should be handled first
 * for optimization and avoiding unnecessary LLM calls.
 * 
 * If this handler can process the request (common phrase found), it stops
 * the chain by returning completed: true. Otherwise, it passes the request
 * to the next handler (GlossGenerationHandler).
 */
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
        completed: true,
        handledBy: 'CommonPhraseHandler'
      };
    }
    
    console.log('Not a common phrase, passing to next handler...');
    // Chain continues
    return request;
  }
}

export default CommonPhraseHandler;