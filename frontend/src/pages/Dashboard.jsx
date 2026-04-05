import PageHeader from "../components/PageHeader";
import CommonPhrases from "../components/CommonPhrases";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex items-start justify-center min-h-screen bg-[#c8e5ff] py-10">
      <div className="flex flex-col justify-center items-center w-full px-4">
        <PageHeader
          title="Signeroo"
          subtitle="Record or type a short message. We'll convert it to sign language!"
          isLoggedIn={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-5 w-full max-w-4xl gap-6 md:gap-x-9 items-stretch">
          <div className="md:col-span-3 py-10 px-10 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm px-6 py-6 rounded-2xl border border-gray-200 shadow-sm">
            <Link
              to="/record"
              className="cursor-pointer w-40 h-40 md:w-32 md:h-32 bg-gradient-to-r from-[#1666af] to-[#532789] rounded-full flex items-center justify-center hover:scale-105 ring-4 ring-[#1666af] ring-offset-3"
            >
              <span className="text-6xl">🎙️</span>
            </Link>
            <></>
            <span className="text-[#1e3a5f] text-lg font-bold mt-8">Tap the Microphone to Start Recording! </span>
            <span className="text-[#538dbf] text-sm mt-2">Your speech will be converted into editable text, then sign language.</span>
          </div>

          <div className="md:col-span-2 flex flex-col justify-center items-center gap-4 md:gap-5 w-full h-full">
            <Link
              to="/input-text"
              className="flex items-center gap-4 bg-white/80 backdrop-blur-sm px-6 py-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 w-full flex-1"
            >
              <span className="text-4xl">⌨️</span>
              <div className="flex flex-col">
                <span className="text-[#1e3a5f] text-lg font-bold">Type Instead of Recording</span>
                <span className="text-[#538dbf] text-sm">Use text input directly</span>
              </div>
            </Link>

            <button
              onClick={() => navigate("/saved-translations")}
              type="button"
              className="flex items-center cursor-pointer gap-4 bg-white/80 backdrop-blur-sm px-6 py-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 w-full flex-1"
            >
              <span className="text-4xl">▶️</span>
              <div className="flex flex-col text-left">
                <span className="text-[#1e3a5f] text-lg font-bold">Replay Saved Translation</span>
                <span className="text-[#538dbf] text-sm">Watch previous translations again</span>
              </div>
            </button>
          </div>
        </div>

        <div className="mt-10 w-full max-w-4xl mx-auto flex items-center justify-center">
          <CommonPhrases />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;