import supabase from "../supabase.js";
import CommonPhrase from "../models/CommonPhrase.js";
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
    const { data, error } = await supabase
      .from('common_phrases')
      .insert({ phrase: phrase, category: category, video_file: videoFile })
      .select()
      .single();

    if (error)
      throw new DatabaseError("Failed to add common phrase");
    
    return new CommonPhrase(data.phrase, data.category, data.video_file);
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

    return data.map(row => new CommonPhrase(row.phrase, row.category,
                                            row.video_file));
  }

  // Fetch url of signing from storage
  getVideoUrl(videoFileName, language = 'SASL') {
    if (!videoFileName)
      throw new NotFoundError("Phrase does not have a signing video");

    const { data } = supabase
      .storage
      .from(`${language.toLowerCase()}-signs`)
      .getPublicUrl(videoFileName);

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
    return !!data;
  }

  // Returns CommonPhrase object if common phrase, null otherwise
  async getCommonPhrase(phrase) {
    const { data } = await supabase
      .from('common_phrases')
      .select()
      .ilike('phrase', phrase.trim())
      .single();
    
    if (!data) return null;
    
    return new CommonPhrase(data.phrase, data.category, data.video_file);
  }
}

export default CommonPhraseRepository;
