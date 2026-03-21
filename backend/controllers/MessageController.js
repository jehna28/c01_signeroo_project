import supabase from "../supabase.js";

class MessageController {
  // Save a translated message
  static async saveMessage(req, res) {
    try {
      const { original_text, gloss_sequence, emotion, video_url } = req.body;
      const userId = req.user.id; // from JWT middleware

      if (!original_text || !gloss_sequence) {
        return res.status(400).json({ error: "Missing fields" });
      }

      const { data, error } = await supabase
        .schema("coredevs")
        .from("messages")
        .insert([
          {
            user_id: userId,
            original_text,
            gloss_sequence,
            emotion: emotion ?? "",
            video_url: video_url ?? null,  // Store the video URL
          },
        ])
        .select()
        .single();

      if (error) throw error;

      res.status(201).json(data);
    } catch (err) {
      console.error("Save message error:", err);
      res.status(500).json({ error: "Failed to save message" });
    }
  }

  // Get user's saved messages
  static async getMessages(req, res) {
    try {
      const userId = req.user.id;

      const { data, error } = await supabase
        .schema("coredevs")
        .from("messages")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      res.json(data);
    } catch (err) {
      console.error("Fetch messages error:", err);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  }
}

export default MessageController;