const API_BASE_URL = "http://localhost:8000";

export const callApi = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) {
      throw new Error(`error status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("error calling API:", error);
    throw error;
  }
};
