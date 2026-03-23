const API_BASE_URL = "http://localhost:3000";

export const translateMsg = async (phrase) => {
  try {
    const response = await fetch(`${API_BASE_URL}/translate/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: phrase }),
    });
    if (!response.ok) throw new Error("Failed to translate phrase");
    const data = await response.json();
    return data.result || [];
  } catch (error) {
    console.error("Error translating phrase:", error);
    throw error;
  }
};

// Call API to save translated message
export const saveMsg = async (
  original_text,
  gloss_sequence,
  emotion,
  video_url,  // Add video_url parameter
  token,
) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        original_text,
        gloss_sequence,
        emotion: emotion ?? "",
        video_url: video_url ?? null,  // Include video_url in request body
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `error status: ${response.status}`);
    }
    return data;
  } catch (error) {
    console.error("message saving error:", error);
    throw error;
  }
};