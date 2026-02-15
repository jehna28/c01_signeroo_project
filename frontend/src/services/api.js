const API_BASE_URL = "http://localhost:3000";

// Call API to register user
export const registerUser = async (username, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `error status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("error registering user:", error);
    throw error;
  }
};

// Call API to login user
export const loginUser = async (username, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `error status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("error logging in:", error);
    throw error;
  }
};

export const loginWithGoogle = async (tokenId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tokenId }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `error status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Google login error:", error);
    throw error;
  }
};

// Call API to translate message
export const translateMsg = async (text, emotion) => {
  try {
    const response = await fetch(`${API_BASE_URL}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, emotion }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `error status: ${response.status}`);
    }
    return data;
  } catch (error) {
    console.error("message translation error:", error);
    throw error;
  }
};

// Call API to save translated message
export const saveMsg = async (
  original_text,
  gloss_sequence,
  emotion,
  token,
) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ original_text, gloss_sequence, emotion }),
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

export const getProfData = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: "GET",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `error status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Profile fetch error:", error);
    throw error;
  }
};

export const updateProfData = async (token, updatedData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: "PATCH",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(updatedData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `error status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("error while storing updated profile info", error);
    throw error;
  }
};
