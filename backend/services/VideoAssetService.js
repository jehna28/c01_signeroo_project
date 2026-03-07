import fetch from 'node-fetch';
import { createWriteStream } from 'fs';
import { pipeline } from 'stream/promises';

class VideoAssetService {

  // Downloads video from URL to outputPath
  async downloadVideo(url, outputPath) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Failed to download video from ${url}: ${response.statusText}`
      );
    }
    await pipeline(response.body, createWriteStream(outputPath));
  }
}

export default VideoAssetService;
