import { useState } from "react";
import TranslateHeader from "../components/TranslateHeader";
import CommonPhrases from "../components/CommonPhrases";

function Dashboard() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2]">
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
              {/*placeholder for microphone icon*/}
            </button>
          </div>
          <div className="flex flex-col justify-center items-center gap-5 w-70">
            <button
              type="button"
              className="cursor-pointer w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-2xl font-bold py-2 px-4"
            >
              Type Instead <br /> of Recording
            </button>
            <button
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
