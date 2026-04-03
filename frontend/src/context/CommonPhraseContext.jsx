import { createContext, useEffect, useState } from 'react';
import { fetchCategories, fetchPhrasesByCategory } from '../api/common-phrases.js';
// eslint-disable-next-line react-refresh/only-export-components
export const CommonPhraseContext = createContext();

export function CommonPhraseProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [commonPhrases, setCommonPhrases] = useState({});

  useEffect(() => {
    const loadAllData = async () => {
      try {
        // Load categories
        const categories = await fetchCategories();
        setCategories(categories);

        // Load all phrases for each category
        const phrasesMap = {};
        for (const category of categories) {
          phrasesMap[category.category] = await fetchPhrasesByCategory(category.category);
        }
        setCommonPhrases(phrasesMap);
      } catch (err) {
        console.error("Error loading common phrases data:", err);
      }
    };

    loadAllData();
  }, []);

  return (
    <CommonPhraseContext.Provider value={{ categories, commonPhrases }}>
      {children}
    </CommonPhraseContext.Provider>
  );
}