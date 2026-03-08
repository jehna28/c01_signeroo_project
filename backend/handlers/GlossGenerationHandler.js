import TranslationHandler from './TranslationHandler.js';

class GlossGenerationHandler extends TranslationHandler {
  constructor(openRouterService) {
    super();
    this.openRouterService = openRouterService;
  }

  async process(request) {
    console.log('Generating gloss from text...');
    
    // Skip if we already have gloss (maybe from cache later)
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
        completed: true // Stop chain on error
      };
    }
  }
}

export default GlossGenerationHandler;