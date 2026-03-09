import TranslationHandler from './TranslationHandler.js';

/**
 * CHAIN OF RESPONSIBILITY - Concrete Handler
 * 
 * Role: Final handler in the chain. Stitches multiple video segments
 * into a single video using FFmpeg and uploads the result.
 * 
 * Why this order:
 * Only executes when multiple gloss videos need to be combined into one.
 * It is the last step after all videos have been fetched and is responsible 
 * for producing the final output.
 * 
 * Extensibility:
 * The stitching logic is encapsulated here, making it easy to:
 * - Replace FFmpeg with another video processing library
 * - Add transitions between videos
 */
class VideoStitchHandler extends TranslationHandler {
  constructor(stitchVideoService, glossVideoService) {
    super();
    this.stitchVideoService = stitchVideoService;
    this.glossVideoService = glossVideoService;
  }

  async process(request) {
    console.log('Stitching multiple videos together...');
    
    if (!request.videoSegments || request.videoSegments.length < 2) {
      console.log('Not enough segments to stitch');
      return {
        ...request,
        error: 'Need at least 2 video segments to stitch',
        completed: true
      };
    }
    
    try {
      const [fileName, videoBuffer] = await this.stitchVideoService.merge(
        request.videoSegments
      );
      
      const videoUrl = await this.glossVideoService.uploadTranslationVideo(
        fileName, 
        videoBuffer
      );
      
      console.log('Videos stitched and uploaded successfully');
      
      return {
        ...request,
        videoUrl,
        completed: true,
        handledBy: 'VideoStitchHandler'
      };
    } catch (error) {
      console.error('Video stitching failed:', error);
      return {
        ...request,
        error: 'Failed to stitch videos',
        completed: true
      };
    }
  }
}

export default VideoStitchHandler;