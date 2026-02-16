const API_BASE_URL = "http://localhost:3000";

export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/common-phrases/categories`);
    if (!response.ok) throw new Error("Failed to fetch categories");
    const data = await response.json();
    return data.categories || [];
  }
  catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export const fetchPhrasesByCategory = async (category) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/common-phrases/categories/${category}/phrases`
    );
    if (!response.ok) throw new Error("Failed to fetch phrases");
    const data = await response.json();
    return data.phrases || [];
  }
  catch (error) {
    console.error("Error fetching phrases:", error);
    throw error;
  }
};
