import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CommonPhraseContext } from '../context/CommonPhraseContext.jsx';
import LoadingDialog from './LoadingDialog.jsx';
import StatusDialog from './StatusDialog.jsx';
import { getTranslation } from '../services/translation.service.js';
import '../styles/common-phrases.css';

function CommonPhrases() {
  const navigate = useNavigate();
  const { categories, commonPhrases } = useContext(CommonPhraseContext);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const phraseContainerRef = useRef(null);


  useEffect(() => {
    async function fetchCategories() {
      if (categories.length > 0 && !selectedCategory) {
        setSelectedCategory(categories[0].category);
      }
    }
    fetchCategories();
  }, [categories, selectedCategory]);

  useEffect(() => {
    if (phraseContainerRef.current) {
      phraseContainerRef.current.scrollTop = 0;
    }
  }, [selectedCategory]);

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
      console.error('Error translating phrase:', err);
      setStatus('Your message was unable to be translated.');
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full min-h-full items-center justify-center">
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white/90 backdrop-blur-md shadow-lg">
        <div className="px-5 pt-5 pb-3 bg-gradient-to-r to-[#1666af] from-[#532789] border-b border-[#1666af]/30">
          <h2 className="text-base sm:text-lg font-semibold text-white">
            Quick Phrases
          </h2>
          <p className="text-sm text-blue-100">
            Tap a phrase to instantly translate
          </p>
        </div>
      <div className="flex flex-1 flex-col overflow-hidden bg-white/75 md:flex-row">
        <div className="flex w-full flex-col border-b border-sky-100 md:w-48 md:border-b-0 md:border-r">
          <div className="p-3 sm:p-4">
            <span className="text-[#1e3a5f] text-lg font-bold">Categories</span>
          </div>
          <div className="flex-1 overflow-y-auto px-3 pb-3 scrollbar sm:px-4 sm:pb-4">
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.category}
                  onClick={() => setSelectedCategory(category.category)}
                  className={`cursor-pointer w-full text-left px-3 py-2 rounded-lg font-semibold text-sm ${
                    selectedCategory === category.category  
                      ? 'bg-[#5B8CC9] text-white'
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
          <div ref={phraseContainerRef} className="grid h-full grid-cols-1 gap-3 overflow-y-auto pr-2 scrollbar sm:grid-cols-2 sm:gap-4 sm:pr-3 lg:grid-cols-4 content-start">
            {currentPhrases.map((phrase) => (
              <button
                key={phrase.phrase}
                onClick={() => handlePhraseClick(phrase)}
                className="group w-full min-w-0 cursor-pointer rounded-xl border border-gray-200 bg-white/90 p-4 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200"
              >
                <p className="text-[#1e3a5f] font-semibold group-hover:text-[#1666af]">
                  {phrase.phrase}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>
      {loading && <LoadingDialog />}
      <StatusDialog message={status} onClose={() => setStatus('')} />
    </div>
  );
}

export default CommonPhrases;
