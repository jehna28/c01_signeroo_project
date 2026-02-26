import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { translateMsg } from '../api/translation.js';
import Spinner from '../components/Spinner.jsx';
import PageHeader from '../components/PageHeader.jsx';

function Translation({ isLoggedIn = false }) {
  const { phrase } = useParams();
  const navigate = useNavigate();

  const [signing, setSigning] = useState(null);
  const [gloss, setGloss] = useState(null);
  const [loading, setLoading] = useState(true);

  // Call api to translate the phrase and get the video URL for the signing of the phrase
  useEffect(() => {
    const getTranslation = async () => {
      try {
        setLoading(true);
        const data = await translateMsg(phrase);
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
  return (
    <div className="flex flex-col items-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2] py-10">
      <div className="w-full mt-6">
        <PageHeader
          title="Signeroo"
          subtitle="Generate Sign Language Output!"
          isLoggedIn={isLoggedIn}
        />
      </div>
      <div className="flex flex-col items-center gap-10">
        <p className="text-xl font-semibold text-gray-700 max-w-4xl break-words text-center">
          Message:
          <span className="text-sky-700"> {phrase} </span></p>
        <div className="max-w-2xl w-full">
          {loading && (
            <div className="flex justify-center items-center w-full aspect-video">
              <Spinner />
            </div>
          )}
          {signing && <video src={signing} controls autoPlay playsInline muted className="w-full rounded-lg" />}
        </div>
          {!loading && (
            <button
              onClick={() => navigate(-1)}
              className="w-72 rounded-xl bg-blue-950 text-white text-lg py-3 px-4 hover:opacity-90 cursor-pointer"
            >
              Translate Another Message →
            </button>
          )}
      </div>
    </div>
  );
}

export default Translation;