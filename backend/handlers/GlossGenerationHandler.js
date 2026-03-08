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
      // In production, uncomment the real LLM call
      // const llmResponse = await this.openRouterService.sendPrompt(request.text);
      // const glossSequence = llmResponse.split(/\s+/);
      
      // For now, use mock response as in your current code
      const glossSequence = ['HELLO', 'WORLD']; // Replace with actual LLM call when ready
      
      console.log('Generated gloss sequence:', glossSequence);
      
      return {
        ...request,
        glossSequence,
        // Not completed - more handlers need to process
      };
    } catch (error) {
      console.error('Gloss generation failed:', error);
      // In chain of responsibility, you could either:
      // 1. Throw error (breaks chain)
      // 2. Return with error flag (lets next handler decide)
      // 3. Return with default/empty gloss
      return {
        ...request,
        error: 'Failed to generate gloss',
        completed: true // Stop chain on error
      };
    }
  }
}

export default GlossGenerationHandler;