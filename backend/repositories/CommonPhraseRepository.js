import supabase from "../supabase.js";
import { NotFoundError, DatabaseError } from "../errors/AppErrors.js";

class CommonPhraseRepository {

  // Add new category for common phrase
  async addCommonPhraseCategory(categoryName) {
    const { error } = await supabase
      .from('common_phrase_categories')
      .insert({ category: categoryName })
      .select();

    if (error)
      throw new DatabaseError("Failed to add category");
  }

  // Add new common phrase
  async addCommonPhrase(phrase, category, videoFile = null) {
    const { error } = await supabase
      .from('common_phrases')
      .insert({ phrase: phrase, category: category, video_file: videoFile })
      .select();

    if (error)
      throw new DatabaseError("Failed to add common phrase");
  }

  // Fetch common phrase categories
  async fetchCommonPhraseCategories() {
    const { data } = await supabase
      .from('common_phrase_categories')
      .select();

      return data;
  }

  // Fetch common phrases by category
  async fetchCommonPhrasesByCategory(category) {
    const { data } = await supabase
      .from('common_phrases')
      .select()
      .eq('category', category);

    return data;
  }

  // Fetches video URL of the signing of common phrase
  async fetchCommonPhraseUrl(commonPhrase) {
    // get common phrase record to get video file name
    const { data: phraseData } = await supabase
      .from('common_phrases')
      .select()
      .eq('phrase', commonPhrase.trim())
      .single();

    if (phraseData.video_file == null)
      throw new NotFoundError("Phrase does not have a signing video");

    const { data } = supabase
      .storage
      .from('common-phrases')
      .getPublicUrl(phraseData.video_file);

    if (!data || !data.publicUrl)
      throw new NotFoundError("Signing video not found");
    
    return data.publicUrl;
  }

  // Returns true if the category exists
  async isCategoryExists(categoryName) {
    const { data } = await supabase
      .from('common_phrase_categories')
      .select()
      .eq('category', categoryName)
      .single();
      console.log(data)
    return !!data;
  }

  // Returns true if the phrase is a common phrase
  async isCommonPhrase(phrase) {
    const { data } = await supabase
      .from('common_phrases')
      .select()
      .eq('phrase', phrase)
      .single();
    return !!data;
  }
}

export default CommonPhraseRepository;
