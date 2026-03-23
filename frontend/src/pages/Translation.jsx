import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import PageHeader from "../components/PageHeader.jsx";

function Translation({ isLoggedIn = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [signing, setSigning] = useState(null);
  const [text, setText] = useState(null);
  const [error, setError] = useState(false);
  const fromSaved = location.state?.from_saved;

  useEffect(() => {
    if (location.state?.videoUrl) {
      setSigning(location.state.videoUrl);
      setText(location.state.text);
    } else setError(true);
  }, [location]);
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
              className="w-72 rounded-xl bg-blue-950 text-white text-lg py-3 px-4 hover:opacity-90 cursor-pointer"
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
