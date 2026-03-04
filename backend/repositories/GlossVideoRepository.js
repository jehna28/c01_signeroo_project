import supabase from "../supabase.js";
import { DatabaseError, NotFoundError } from "../errors/AppErrors.js";

class GlossVideoRepository {

  // Returns public URL of signing video for a given gloss and language
  async fetchGlossVideoByLanguage(gloss, language) {
    // const bucketName = `${language.toLowerCase()}-signs`;
    const bucketName = "test"; // Mock bucket for testing
    const fileName = `${gloss.toLowerCase()}.webm`;
    
    // Check if file exists
    const { data: exists } = await supabase.storage.from(bucketName).exists(fileName);
    if (!exists)
      throw new NotFoundError(`Video not found for gloss: ${gloss}`);

    const { data, error } = supabase.storage.from(bucketName).getPublicUrl(fileName);
    if (error)
      throw new DatabaseError(`Failed to fetch gloss video: ${error.message}`);

    return !data ? null : data.publicUrl;
  }

  // Returns public URL of video by file name
  async fetchGlossVideoByFileName(fileName) {
    // Check if file exists
    const { data: exists } = await supabase.storage.from("translations").exists(fileName);
    if (!exists)
      throw new NotFoundError(`Video not found for file: ${fileName}`);
    
    const { data, error } = supabase
      .storage
      .from(`translations`)
      .getPublicUrl(fileName);

    if (error)
      throw new DatabaseError(`Failed to fetch video: ${error.message}`);

    return !data ? null : data.publicUrl;
  }

  // Add translation video (.mp4) to storage
  // Returns public URL of uploaded video
  async addTranslationVideo(fileName, video) {
    const filePath = `${fileName}.mp4`;

    const { error } = await supabase
      .storage
      .from(`translations`)
      .upload(filePath, video, {
        cacheControl: '3600',
        extension: 'mp4',
        contentType: 'video/mp4',
        upsert: true
      });
    
    if (error)
      throw new DatabaseError(`Failed to upload gloss video: ${error.message}`);

    return this.fetchGlossVideoByFileName(filePath);
  }

  // Remove gloss video from translations storage by file name
  async removeGlossVideo(fileName) {
    const { error } = await supabase
      .storage
      .from(`translations`)
      .remove([fileName]);

    if (error)
      throw new DatabaseError(`Failed to remove gloss video: ${error.message}`);
  }
}

export default GlossVideoRepository;