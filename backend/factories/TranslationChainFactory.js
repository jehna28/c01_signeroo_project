// backend/factories/TranslationChainFactory.js
import CommonPhraseHandler from '../handlers/CommonPhraseHandler.js';
import GlossGenerationHandler from '../handlers/GlossGenerationHandler.js';
import VideoFetchHandler from '../handlers/VideoFetchHandler.js';
import VideoStitchHandler from '../handlers/VideoStitchHandler.js';

/**
 * Factory class to build and configure the translation handler chain
 */
class TranslationChainFactory {
  static createChain(
    commonPhraseRepository,
    openRouterService,
    glossVideoService,
    stitchVideoService
  ) {
    // Create handlers
    const commonPhraseHandler = new CommonPhraseHandler(commonPhraseRepository);
    const glossGenerationHandler = new GlossGenerationHandler(openRouterService);
    const videoFetchHandler = new VideoFetchHandler(glossVideoService);
    const videoStitchHandler = new VideoStitchHandler(stitchVideoService, glossVideoService);
    
    // Build the chain
    commonPhraseHandler.setNext(glossGenerationHandler);
    glossGenerationHandler.setNext(videoFetchHandler);
    videoFetchHandler.setNext(videoStitchHandler);
    
    // Return the first handler in the chain
    return commonPhraseHandler;
  }
}

export default TranslationChainFactory;