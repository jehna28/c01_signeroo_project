import TranslationHandler from './TranslationHandler.js';
import { NotFoundError } from '../errors/AppErrors.js';

/**
 * CHAIN OF RESPONSIBILITY - Concrete Handler
 * 
 * Role: Third handler in the chain. Fetches video URLs for each gloss
 * from Supabase storage.
 * 
 * Two paths:
 * 1. Single gloss: Fetches video and completes the chain immediately
 * 2. Multiple glosses: Fetches all videos and passes to next handler for stitching
 * 
 * Error handling:
 * If any gloss video is missing, throws appropriate error to inform the user
 * which specific signs are not yet available.
 */
class VideoFetchHandler extends TranslationHandler {
  constructor(glossVideoService) {
    super();
    this.glossVideoService = glossVideoService;
  }

  async process(request) {
    console.log('Fetching videos for glosses:', request.glossSequence);
    
    if (!request.glossSequence || request.glossSequence.length === 0) {
      console.log('No gloss sequence to fetch videos for');
      return {
        ...request,
        error: 'No gloss sequence available',
        completed: true
      };
    }
    
    try {
      if (request.glossSequence.length === 1) {
        // Single gloss - fetch and return directly
        const videoUrl = await this.glossVideoService.fetchGlossVideo(
          request.glossSequence[0], 
          request.language || 'SASL'
        );
        
        console.log('Single video fetched, completing chain');
        return {
          ...request,
          videoUrl,
          completed: true,
          handledBy: 'VideoFetchHandler'
        };
      } else {
        // Multiple glosses - need stitching
        const videoSegments = await this.glossVideoService.fetchGlossVideos(
          request.glossSequence,
          request.language || 'SASL'
        );
        
        console.log('Multiple videos fetched, passing to stitch handler');
        return {
          ...request,
          videoSegments
          // Not completed - next handler will stitch
        };
      }
    } catch (error) {
      if (error instanceof NotFoundError) {
        console.log('Some gloss videos not found:', error.message);
        return {
          ...request,
          error: error.message,
          completed: true
        };
      }
      throw error;
    }
  }
}

export default VideoFetchHandler;