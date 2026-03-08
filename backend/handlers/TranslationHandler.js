/**
 * CHAIN OF RESPONSIBILITY DESIGN PATTERN
 * 
 * Purpose:
 * Translating a message requires a sequence of steps.
 * First the system checks if it is a common phrase, then it may need to generate gloss,
 * fetch videos, and possibly stitch them together.
 * Each step is independent but they must occur in order. 
 * This pattern enables these steps to be chained together cleanly.
 * 
 * Problem solved:
 * Prior to this refactor, TranslationService contained complex conditional logic
 * and needed awareness of every processing step. Adding functionality like caching
 * or modifying the operation order required direct changes to the service. 
 * Now each step is isolated in its own handler, improving code readability 
 * and maintainability.
 * 
 * Extensibility benefits:
 * - New handlers (e.g., for caching) can be added without modifying existing ones
 * - Handler order can be reconfigured by simply rearranging the chain
 * - Individual handlers can be unit tested independently
 * - Early termination occurs when a handler completes processing (e.g., common phrase match)
 */
class TranslationHandler {
  constructor() {
    this.nextHandler = null;
  }

  /**
   * Set the next handler in the chain
   * @param {TranslationHandler} handler - The next handler
   * @returns {TranslationHandler} The next handler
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
    
    // End of chain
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