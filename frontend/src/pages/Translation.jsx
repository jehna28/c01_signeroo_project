import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import PageHeader from "../components/PageHeader.jsx";
import BackButton from '../components/BackButton';

function Translation({ isLoggedIn = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [signing, setSigning] = useState(null);
  const [text, setText] = useState(null);
  const [error, setError] = useState(false);
  const fromSaved = location.state?.from_saved;

  useEffect(() => {
    async function fetchTranslationData() {
      if (location.state?.videoUrl) {
        setSigning(location.state.videoUrl);
        setText(location.state.text);
      } else setError(true);
    }
    fetchTranslationData();
  }, [location]);
  
  return (
    <div className="flex flex-col items-center min-h-screen bg-[#c8e5ff] py-10">
        <BackButton fallbackPath="/translate" />
        <PageHeader
          title="Signeroo"
          subtitle="Generate Sign Language Output!"
          isLoggedIn={isLoggedIn}
        />
      <div className="flex flex-col items-center gap-10">
        {error ? (
          <div className="flex flex-col items-center mt-3">
            <p className="text-center text-lg w-4/5">
              You must submit text to generate a translation.
            </p>
          </div>
        ) : (
          <>
            <p className="text-xl font-semibold text-gray-700 max-w-4xl break-words text-center">
              Message:
              <span className="text-sky-700"> {text} </span>
            </p>
            <div className="max-w-2xl w-full px-4">
              {signing && (
                <video
                  src={signing}
                  controls
                  autoPlay
                  playsInline
                  muted
                  className="w-full rounded-lg"
                />
              )}
            </div>
            <button
              onClick={() => navigate(-1)}
            className="cursor-pointer px-6 py-4 rounded-lg border border-gray-200 shadow-sm 
                bg-gradient-to-r from-[#1666af] to-[#532789] 
                text-white text-lg font-bold 
                transition-all duration-200 
                hover:shadow-md hover:scale-[1.02]"
            >
              {fromSaved ? "View More Saved Translations" : "Translate Another Message →" }
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Translation;