/**
 * Base handler interface for the Chain of Responsibility pattern
 * All concrete handlers must extend this class
 */
class TranslationHandler {
  constructor() {
    this.nextHandler = null;
  }

  /**
   * Set the next handler in the chain
   * @param {TranslationHandler} handler - The next handler
   * @returns {TranslationHandler} The next handler (for chaining)
   */
  setNext(handler) {
    this.nextHandler = handler;
    return handler;
  }

  /**
   * Handle the request or pass it to the next handler
   * @param {Object} request - The request object containing translation data
   * @returns {Promise<Object>} The response with translation results
   */
  async handle(request) {
    // Process the request
    const result = await this.process(request);
    
    // If this handler completed the request (found a common phrase), return result
    if (result.completed) {
      return result;
    }
    
    // Otherwise, pass to next handler if it exists
    if (this.nextHandler) {
      return this.nextHandler.handle(result);
    }
    
    // End of chain - return whatever we have
    return result;
  }

  /**
   * Process method to be implemented by concrete handlers
   * @param {Object} request - The request object
   * @returns {Promise<Object>} The processed request
   */
  async process(request) {
    throw new Error('process() method must be implemented by concrete handlers');
  }
}

export default TranslationHandler;