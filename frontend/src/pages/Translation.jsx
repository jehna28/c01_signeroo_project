import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { translatePhrase } from '../api/translation.js';
import Spinner from '../components/Spinner.jsx';

function Translation() {
  const { phrase } = useParams();

  const [signing, setSigning] = useState(null);
  const [gloss, setGloss] = useState(null);
  const [loading, setLoading] = useState(true);

  // Call api to translate the phrase and get the video URL for the signing of the phrase
  useEffect(() => {
    const getTranslation = async () => {
      try {
        setLoading(true);
        const data = await translatePhrase(phrase);
        if (data.videoUrl)
          setSigning(data.videoUrl);
        else if (data.gloss)
          setGloss(data.gloss);
      }
      catch (err) {
        console.error("Error fetching translation:", err);
      } finally {
        setLoading(false);
      }
    }

    getTranslation();
  }, []);
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2]">
        <Spinner/>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2]">
      <div className="max-w-2xl w-full">
        {signing && <video src={signing} controls autoPlay playsInline muted className="w-full rounded-lg" />}
        {gloss && <p className="mt-4 text-center text-lg font-semibold">Gloss: {gloss}</p>}
      </div>
    </div>
  );
}

export default Translation;