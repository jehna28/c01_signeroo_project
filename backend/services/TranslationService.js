class TranslationService {

  constructor(translationChain) {
    this.translationChain = translationChain;
  }

  async translatePhrase(text, emotion, language = 'SASL') {
    console.log('Starting translation request for:', text);
    
    // Create request object that will pass through the chain
    const request = {
      text,
      emotion,
      language,
      completed: false,
      timestamp: new Date().toISOString()
    };
    
    try {
      // Start the chain with the first handler
      const result = await this.translationChain.handle(request);
      
      // Format the response
      const response = {
        gloss: result.glossSequence || [],
        ...(result.videoUrl && { videoUrl: result.videoUrl }),
        ...(result.handledBy && { handledBy: result.handledBy })
      };
      
      // If there was an error in the chain, include it
      if (result.error) {
        response.error = result.error;
        console.error('Translation error:', result.error);
      } else {
        console.log('Translation completed successfully');
      }
      
      return response;
      
    } catch (error) {
      console.error('Translation chain failed:', error);
      throw error;
    }
  }
}

export default TranslationService;