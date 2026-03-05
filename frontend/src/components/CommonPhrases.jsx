import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CommonPhraseContext } from '../context/CommonPhraseContext.jsx';
import Spinner from './Spinner.jsx';
import { getTranslation } from '../services/translation.service.js';
import '../styles/common-phrases.css';

function CommonPhrases() {
  const navigate = useNavigate();
  const { categories, commonPhrases } = useContext(CommonPhraseContext);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');


  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].category);
    }
  }, [categories]);

  const currentPhrases = commonPhrases[selectedCategory] || [];

  const handlePhraseClick = async (phrase) => {
    setLoading(true);
    setStatus('');

    try {
      const translatedRes = await getTranslation(phrase.phrase);
      navigate('/translation', {
        state: { videoUrl: translatedRes.videoUrl, text: phrase.phrase }
      });
    } catch (err) {
      setStatus('Your message was unable to be translated.');
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-full">
      <div className="flex flex-col min-h-full w-full max-w-6xl rounded-2xl overflow-hidden">
        <div className="bg-sky-600 text-white px-6 py-4">
        <h1 className="text-xl font-bold">Select a Common Phrase for Quick Translation</h1>
      </div>
      <div className="flex flex-1 overflow-hidden bg-white/75">
        <div className="flex flex-col w-48">
          <div className="p-4">
            <h2 className="text-lg font-bold text-gray-800">Categories</h2>
          </div>
          <div className="flex-1 max-h-40 px-4 pb-4 overflow-y-auto scrollbar">
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.category}
                  onClick={() => setSelectedCategory(category.category)}
                  className={`w-full text-left px-3 py-2 rounded-lg font-semibold text-sm ${
                    selectedCategory === category.category
                      ? 'bg-cyan-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.category}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-h-50 overflow-y-auto scrollbar">
            {currentPhrases.map((phrase) => (
              <button
                key={phrase.phrase}
                onClick={() => handlePhraseClick(phrase)}
                className="border-2 border-sky-600 rounded-lg p-3 bg-white hover:border-cyan-400 cursor-pointer group"
              >
                <p className="font-semibold text-blue-950 text-base group-hover:text-cyan-400">
                  {phrase.phrase}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>
      {loading && (
        <div className="fixed inset-0 bg-gray-200/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-4">
            <Spinner size="large" />
            <p className="text-lg font-semibold text-gray-700">
              Translating...
            </p>
          </div>
        </div>
      )}
      {status && (
        <div className="fixed inset-0 bg-gray-200/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-4 max-w-md w-full mx-4">
            <p className="text-lg font-semibold text-gray-700 text-center">
              {status}
            </p>
            <button
              type="button"
              onClick={() => setStatus('')}
              className="rounded-xl bg-blue-950 text-white text-base py-2 px-4 hover:opacity-90 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CommonPhrases;
