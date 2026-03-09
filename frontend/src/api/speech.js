const API_BASE_URL = "http://localhost:3000";

// Call API to convert audio blob to text
export const convertToText = async (audioBlob) => {
  try {    
    const response = await fetch(`${API_BASE_URL}/speech`, {
      method: "POST",
      headers: {
        "Content-Type": "audio/webm",
      },
      body: audioBlob,
    });

    if (!response.ok) {
      throw new Error("Audio transcription failed.");
    }
    
    const data = await response.json();
    return data.transcript;

  } catch (error) {
    console.error("speech to text error:", error);
    throw error;
  }
};
