// backend/factories/TranslationChainFactory.js
import CommonPhraseHandler from '../handlers/CommonPhraseHandler.js';
import GlossGenerationHandler from '../handlers/GlossGenerationHandler.js';
import VideoFetchHandler from '../handlers/VideoFetchHandler.js';
import VideoStitchHandler from '../handlers/VideoStitchHandler.js';

/**
 * FACTORY PATTERN
 * 
 * Purpose:
 * Constructing the handler chain requires instantiating multiple objects and linking them
 * in a specific sequence. The factory centralizes this creation logic, keeping
 * route files focused on request handling rather than object composition.
 * 
 * Problem solved:
 * Without this factory, any file that needs a translation chain would have to create
 * and link all the handlers itself. That means duplicating the same setup code everywhere.
 * If the chain setup ever changes, every one of those files would need updates.
 * 
 * Extensibility benefits:
 * - Chain setup is in one place, so future changes only require updating this file
 * - New handlers can be added to the chain without changing other parts of the codebase
 * - Testing can use the factory to create chains with different configurations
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