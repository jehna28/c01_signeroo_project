const API_BASE_URL = "http://localhost:3000";

export const translatePhrase = async (phrase) => {
  try {
    const response = await fetch(`${API_BASE_URL}/translate/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: phrase })
      }
    );
    if (!response.ok) throw new Error("Failed to translate phrase");
    const data = await response.json();
    return data.result || [];
  }
  catch (error) {
    console.error("Error translating phrase:", error);
    throw error;
  }
};