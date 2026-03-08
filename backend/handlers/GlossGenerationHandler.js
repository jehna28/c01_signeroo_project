import TranslationHandler from './TranslationHandler.js';

/**
 * CHAIN OF RESPONSIBILITY - Concrete Handler
 * 
 * Role: Second handler in the chain. For non-common phrases, this handler
 * calls the OpenRouter LLM service to convert English text into SASL gloss.
 * 
 * Why this order:
 * Only executes if CommonPhraseHandler couldn't handle the request.
 * The gloss sequence produced here will be used by subsequent handlers
 * to fetch and stitch videos.
 * 
 * Error handling:
 * If LLM call fails, the handler sets an error and stops the chain
 * to prevent other future handlers from failing.
 */
class GlossGenerationHandler extends TranslationHandler {
  constructor(openRouterService) {
    super();
    this.openRouterService = openRouterService;
  }

  async process(request) {
    console.log('Generating gloss from text...');
    
    // Skip if we already have gloss
    if (request.glossSequence) {
      console.log('Gloss already exists, skipping generation');
      return request;
    }
    
    try {
      const llmResponse = await this.openRouterService.sendPrompt(request.text);
      const glossSequence = llmResponse.split(/\s+/);
      
      console.log('Generated gloss sequence:', glossSequence);
      
      return {
        ...request,
        glossSequence,
        // Not completed - more handlers need to process
      };
    } catch (error) {
      console.error('Gloss generation failed:', error);
      return {
        ...request,
        error: 'Failed to generate gloss',
        completed: true
      };
    }
  }
}

export default GlossGenerationHandler;