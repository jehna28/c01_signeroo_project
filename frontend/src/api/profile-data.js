const API_BASE_URL = "http://localhost:3000";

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

export const requestPasswordReset = async (token) => {
  const response = await fetch(`${API_BASE_URL}/profile/request-password-reset`, { 
    method: "POST",
    headers: { "Authorization": `Bearer ${token}` }
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || `Failed to send reset email`);
  } 
  return response.json();
}

export const confirmPasswordReset = async (token, newPassword) => {
  const response = await fetch(`${API_BASE_URL}/profile/confirm-password-reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, newPassword }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || `Failed to reset password`);
  }
  return response.json();
}