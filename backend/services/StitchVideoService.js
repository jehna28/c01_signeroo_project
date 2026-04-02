import ffmpeg from 'fluent-ffmpeg';
import fs from 'fs/promises';
import path from 'path';

class StitchVideoService {

  constructor(glossVideoRepository, videoAssetService) {
    this.glossVideoRepository = glossVideoRepository;
    this.videoAssetService = videoAssetService;
    this.tempDir = path.join(process.cwd(), 'tmp');
  }

  // Merges video segments into a single video
  // Returns file name and buffer of merged video
  async merge(videoSegments) {
    if (!videoSegments || videoSegments.length < 2)
      throw new Error("At least 2 video segments are required for merging");

    // Ensure temp directory exists
    await fs.mkdir(this.tempDir, { recursive: true });

    const downloadedFiles = [];
    const timestamp = Date.now();
    const supabaseFileName = `merged_${timestamp}`;
    const fileListPath = path.join(this.tempDir, `filelist_${timestamp}.txt`);
    const mergedOutputPath = path.join(this.tempDir, `${supabaseFileName}.mp4`);

    try {
      // Download all video segments
      for (let i = 0; i < videoSegments.length; i++) {
        const localPath = path.join(this.tempDir, `segment_${timestamp}_${i}.mp4`);
        await this.videoAssetService.downloadVideo(videoSegments[i], localPath);
        downloadedFiles.push(localPath);
      }

      // Create file list for ffmpeg concat
      const fileListContent = downloadedFiles
        .map(file => `file '${file}'`)
        .join('\n');
      await fs.writeFile(fileListPath, fileListContent);

      // Merge videos using ffmpeg into a temp file
      await new Promise((resolve, reject) => {
        ffmpeg()
          .input(fileListPath)
          .inputOptions(['-f concat', '-safe 0'])
          .outputOptions([
            '-c:v libx264',        // Re-encode video with H.264
            '-c:a aac',            // Re-encode audio with AAC
            '-preset fast',        // Fast encoding preset
            '-pix_fmt yuv420p',    // Ensure compatible pixel format
            '-movflags +faststart' // Enable streaming/progressive download
          ])
          .output(mergedOutputPath)
          .on('end', () => { resolve(); })
          .on('error', (error) => reject(
            new Error(`Failed to create translation video: ${error.message}`)
          ))
          .run();
      });

      const videoBuffer = await fs.readFile(mergedOutputPath);

      return [supabaseFileName, videoBuffer];
      // eslint-disable-next-line no-useless-catch
    } catch (error) {
      throw error;
    } finally {
      // Clean up temporary files
      for (const file of downloadedFiles)
        // eslint-disable-next-line no-empty
        try { await fs.unlink(file); } catch {}
      /* eslint-disable no-empty */
      try { await fs.unlink(mergedOutputPath); } catch {}
      try { await fs.unlink(fileListPath); } catch {}
      /* eslint-enable no-empty */
    }
  }
}

export default StitchVideoService;