import { useState } from "react";
import TranslateHeader from "../components/TranslateHeader";
import { Link } from "react-router-dom";

function Dashboard() {
  // TODO:modify styling to be consistent with landing page
  return (
    <div className="flex items-center justify-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2] py-10">
      <div className="flex flex-col justify-center items-center">
        <TranslateHeader />
        <div className="grid grid-cols-3 w-full max-w-4xl gap-x-9">
          <h1 className=" font-medium italic text-[#083a66] text-4xl text-center max-w-xl">
            Press and Hold The Audio Icon to Start Recording
          </h1>
          <div className="flex justify-center">
            <button
              type="button"
              className="cursor-pointer w-32 h-32 bg-[#c8e5ff] rounded-full "
            >
              <span className="text-6xl">🎤</span>
              {/*TODO: find better microphone icon to replace this emoji..*/}
            </button>
          </div>
          <div className="flex flex-col justify-center items-center gap-5 w-70">
            <Link
              to="/input-text"
              className="cursor-pointer w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-center text-white text-2xl font-bold py-2 px-4"
            >
              Type Instead of Recording
            </Link>
            <button
              type="button"
              className="cursor-pointer w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-2xl font-bold py-2 px-4"
            >
              Replay a <br />
              Saved Translation
            </button>
          </div>
        </div>
        {/* TODO: once the component for the common phrases is implemented, we can replace the div below with it*/}
        <div className="mt-12 w-full h-40 rounded-xl bg-white/40 flex items-center justify-center  italic">
          Place common phrases component here.
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
