import { useState } from 'react';
import { COMMON_PHRASES } from '../constants/common-phrases.js';
import '../styles/common-phrases.css';

function CommonPhrases() {
  const [selectedCategory, setSelectedCategory] = useState('Greetings');

  const categories = Object.keys(COMMON_PHRASES);
  const currentPhrases = COMMON_PHRASES[selectedCategory];

  const handlePhraseClick = (phrase) => {
    // Placeholder for future implementation
    console.log('Phrase selected:', phrase);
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
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`w-full text-left px-3 py-2 rounded-lg font-semibold text-sm ${
                    selectedCategory === category
                      ? 'bg-cyan-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-h-50 overflow-y-auto scrollbar">
            {currentPhrases.map((phrase, index) => (
              <button
                key={index}
                onClick={() => handlePhraseClick(phrase)}
                className="border-2 border-sky-600 rounded-lg p-3 bg-white hover:border-cyan-400 cursor-pointer group"
              >
                <p className="font-semibold text-blue-950 text-base group-hover:text-cyan-400">
                  {phrase}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default CommonPhrases;
