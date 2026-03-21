import PageHeader from "../components/PageHeader";
import CommonPhrases from "../components/CommonPhrases";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2] py-10">
      <div className="flex flex-col justify-center items-center w-full px-4">
        <PageHeader
          title="Signeroo"
          subtitle="Record or type a short message and convert it into sign language!"
          isLoggedIn={true}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 w-full max-w-4xl gap-6 md:gap-x-9 items-center mt-8">
          <h1 className="font-medium italic text-[#083a66] text-3xl md:text-4xl text-center md:text-left max-w-full md:max-w-xl mb-4 md:mb-0">
            Click the Microphone to Start Recording
          </h1>
          <div className="flex justify-center">
            <Link
              to="/record"
              className="cursor-pointer w-40 h-40 md:w-32 md:h-32 bg-[#c8e5ff] rounded-full flex items-center justify-center hover:scale-105"
            >
              <span className="text-6xl">🎤</span>
            </Link>
          </div>
          <div className="flex flex-col justify-center items-center gap-4 md:gap-5 w-full md:w-70">
            <Link
              to="/input-text"
              className="cursor-pointer w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-center text-white text-2xl font-bold py-3 px-4"
            >
              Type Instead of Recording
            </Link>
            <button
              onClick={() => navigate("/saved-translations")}
              type="button"
              className="cursor-pointer w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-2xl font-bold py-3 px-4"
            >
              Replay a <br />
              Saved Translation
            </button>
          </div>
        </div>
        <div className="mt-10 w-full max-w-4xl mx-auto flex items-center justify-center px-4 md:px-0">
          <CommonPhrases />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
