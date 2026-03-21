import supabase from "../supabase.js";

class SavedTransController {
  // Save a translated message
  static async markSavedTranslation(req, res) {
    try {
      const userId = req.user.id; // from JWT middleware
      const messageId = req.body.message_id;

      if (!messageId) {
        return res.status(400).json({ error: "Missing messageId" });
      }
      const { data, error } = await supabase
        .schema("coredevs")
        .from("messages")
        .update({ is_saved: true })
        .eq("user_id", userId)
        .eq("id", messageId)
        .select()
        .single();

      if (error) throw error;

      res.status(200).json(data);
    } catch (err) {
      console.error("Save translation error:", err);
      res.status(500).json({ error: "Failed to save translation in database" });
    }
  }

  // Get user's saved messages
  static async getSavedMessages(req, res) {
    try {
      const userId = req.user.id;

      const { data, error } = await supabase
        .schema("coredevs")
        .from("messages")
        .select("*")
        .eq("user_id", userId)
        .eq("is_saved", true)
        .order("created_at", { ascending: false });

      if (error) throw error;

      res.status(200).json(data);
    } catch (err) {
      console.error("Fetch saved messages error:", err);
      res.status(500).json({ error: "Failed to fetch saved messages" });
    }
  }

  static async getRecentMessages(req, res) {
    try {
      const userId = req.user.id;

      const { data, error } = await supabase
        .schema("coredevs")
        .from("messages")
        .select("*")
        .eq("user_id", userId)
        .gte("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
        .order("created_at", { ascending: false });

      if (error) throw error;

      res.status(200).json(data);
    } catch (err) {
      console.error("Fetch recent messages error:", err);
      res.status(500).json({ error: "Failed to fetch recent messages" });
    }
  }

  static async deleteSavedMessage(req, res) {
    try {
      const userId = req.user.id;
      const messageId = req.params.id;

      if (!messageId) {
        return res.status(400).json({ error: "Missing messageId" });
      }
      const { data, error } = await supabase
        .schema("coredevs")
        .from("messages")
        .update({ is_saved: false })
        .eq("user_id", userId)
        .eq("id", messageId)
        .select()
        .single();

      if (error) throw error;
      res.status(200).json(data);
    } catch (err) {
      console.error("Delete saved message error:", err);
      res.status(500).json({ error: "Failed to delete saved message" });
    }
  }
}

export default SavedTransController;
