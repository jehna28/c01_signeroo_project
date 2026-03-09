import PageHeader from "../components/PageHeader";
import CommonPhrases from "../components/CommonPhrases";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  // TODO:modify styling to be consistent with landing page
  return (
    <div className="flex items-center justify-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2] py-10">
      <div className="flex flex-col justify-center items-center">
        <PageHeader
          title="Signeroo"
          subtitle="Record or type a short message and convert it into sign language!"
          isLoggedIn={true}
        />
        <div className="grid grid-cols-3 w-full max-w-4xl gap-x-9">
          <h1 className=" font-medium italic text-[#083a66] text-4xl text-center max-w-xl">
            Click the Microphone to Start Recording
          </h1>
          <div className="flex justify-center">
            <Link
              to="/record"
              className="cursor-pointer w-32 h-32 bg-[#c8e5ff] rounded-full flex items-center justify-center hover:scale-105 "
            >
              <span className="text-6xl">🎤</span>
              {/*TODO: find better microphone icon to replace this emoji..*/}
            </Link>
          </div>
          <div className="flex flex-col justify-center items-center gap-5 w-70">
            <Link
              to="/input-text"
              className="cursor-pointer w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-center text-white text-2xl font-bold py-2 px-4"
            >
              Type Instead of Recording
            </Link>
            <button
              onClick={() => navigate("/saved-translations")}
              type="button"
              className="cursor-pointer w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-2xl font-bold py-2 px-4"
            >
              Replay a <br />
              Saved Translation
            </button>
          </div>
        </div>
        <div className="mt-15 w-full max-w-4xl mx-auto flex items-center justify-center">
          <CommonPhrases />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
