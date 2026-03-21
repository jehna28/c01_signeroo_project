const API_BASE_URL = "http://localhost:3000";


// Call API to save translated message
export const markSaved = async (
  messageId,
  token,
) => {
  try {
    const response = await fetch(`${API_BASE_URL}/saved-translation/save`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        message_id: messageId,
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

export const getSavedTranslations = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/saved-translation/saved`, {
      method: "GET",
      headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `error status: ${response.status}`);
    }
    return data;
  } catch (error) {
    console.error("saved translations fetch error:", error);
    throw error;
  }
};

export const getRecentTranslations = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/saved-translation/recent`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `error status: ${response.status}`);
    }
    return data;
  } catch (error) {
    console.error("recent translations fetch error:", error);
    throw error;
  }
};

export const deleteSavedTranslation = async (messageId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/saved-translation/delete/${messageId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `error status: ${response.status}`);
    }
    return data;
  } catch (error) {
    console.error("delete saved translation error:", error);
    throw error;
  } 
};