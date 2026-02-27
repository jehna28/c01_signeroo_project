import PageHeader from "../components/PageHeader";
import { useNavigate } from "react-router-dom";
import playIcon from "../assets/play-icon.png";
import whiteAudioWave from "../assets/audiowave-white.png";

function PreviewRecording() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2] py-10">
      <div className="w-full mt-6">
        <PageHeader
          title="Signeroo"
          subtitle="Record or type a short message and convert it into sign language!"
          isLoggedIn={true} // recording feature is only for registered users
        />
      </div>
      <div className="flex flex-col gap-6">
        <div>
          <label className="block italic font-medium text-[#083a66] mb-2 text-2xl">
            Your audio is recorded!
          </label>

          <div className="w-full bg-[#5990bf] rounded-xl grid grid-cols-[auto_1fr] gap-2 px-10 py-4">
            {/* play button */}
            <div className="row-span-2 flex items-center justify-center pr-4">
              <div className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center">
                <img
                  src={playIcon}
                  alt="Play Icon"
                  className="w-12 h-12 object-contain ml-1"
                />
              </div>
            </div>
            {/* placeholder for dynamic audio waveform */}
            <div>
              <div
                className="w-full h-20 mt-6 mb-6 bg-contain bg-repeat-x"
                style={{ backgroundImage: `url(${whiteAudioWave})` }}
              ></div>
            </div>
            {/* placeholder for audio timestamp */}
            <div className="text-3xl italic text-white pb-2">00:00</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <button className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-5 px-4">
            Convert to Editable Text!
          </button>
          <button
            onClick={() => {
              navigate("/record");
            }}
            className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-5 px-4"
          >
            Discard and Record Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default PreviewRecording;
