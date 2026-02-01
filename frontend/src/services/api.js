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
