const API_BASE_URL = "http://localhost:3000";

// REGISTER USER
export const registerUser = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `error status: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    console.error("registration error:", error);
    throw error;
  }
};

// LOGIN USER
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

    return await response.json();

  } catch (error) {
    console.error("login error:", error);
    throw error;
  }
};

// GOOGLE LOGIN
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
