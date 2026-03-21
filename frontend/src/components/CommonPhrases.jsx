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
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].category);
    }
  }, [categories]);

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
      setStatus('Your message was unable to be translated.');
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full min-h-full items-center justify-center px-3 py-3 sm:px-4">
      <div className="flex h-[30rem] w-full max-w-4xl flex-col overflow-hidden rounded-2xl sm:h-[27rem] lg:h-[16rem]">
        <div className="bg-sky-600 px-4 py-3 text-white sm:px-6 sm:py-4">
        <h1 className="text-lg font-bold sm:text-xl">Select a Common Phrase for Quick Translation</h1>
      </div>
      <div className="flex flex-1 flex-col overflow-hidden bg-white/75 md:flex-row">
        <div className="flex w-full flex-col border-b border-sky-100 md:w-48 md:border-b-0 md:border-r">
          <div className="p-3 sm:p-4">
            <h2 className="text-lg font-bold text-gray-800">Categories</h2>
          </div>
          <div className="flex-1 overflow-y-auto px-3 pb-3 scrollbar sm:px-4 sm:pb-4">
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
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-5">
          <div ref={phraseContainerRef} className="grid h-full grid-cols-1 gap-3 overflow-y-auto pr-2 scrollbar sm:grid-cols-2 sm:gap-4 sm:pr-3 lg:grid-cols-4 content-start">
            {currentPhrases.map((phrase) => (
              <button
                key={phrase.phrase}
                onClick={() => handlePhraseClick(phrase)}
                className="group w-full min-w-0 cursor-pointer rounded-lg border-2 border-sky-600 bg-white p-3 hover:border-cyan-400"
              >
                <p className="break-words text-base font-semibold text-blue-950 group-hover:text-cyan-400">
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
