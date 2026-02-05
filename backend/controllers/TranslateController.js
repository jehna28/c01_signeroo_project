import supabase from "../supabase.js";

class TranslateController {

  static async translate(req, res) {
    try {
      const { text, emotion } = req.body;

      if (!text || !emotion) {
        return res.status(400).json({ error: "Missing text or emotion" });
      }

      // 1. Check cache
      const { data: cached } = await supabase
        .schema('coredevs')
        .from('gloss_cache')
        .select('*')
        .eq('original_text', text)
        .single();

      if (cached) {
        return res.json({
          gloss_sequence: cached.gloss_sequence,
          emotion
        });
      }

      // 2. Call LLM (later)
      const gloss_sequence = ["UNKNOWN"]; // placeholder

      // 3. Save to cache
      await supabase
        .schema('coredevs')
        .from('gloss_cache')
        .insert([{ original_text: text, gloss_sequence }]);

      res.json({ gloss_sequence, emotion });

    } catch (err) {
      console.error("Translate error:", err);
      res.status(500).json({ error: "Translation failed" });
    }
  }
}

export default TranslateController;
