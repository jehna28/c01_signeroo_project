import PageHeader from "../components/PageHeader";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Record() {
  const [isRecording, setIsRecording] = useState(false);

  const navigate = useNavigate();

  const toggleRecording = () => {
    // TODO
    isRecording ? setIsRecording(false) : setIsRecording(true);
  };

  const previewRecording = () => {
    // TODO
    navigate("/preview-recording");
  };

  const cancelRecording = () => {
    // TODO
    navigate("/translate");
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2] py-10">
      <div className="w-full mt-6">
        <PageHeader
          title="Signeroo"
          subtitle="Record or type a short message and convert it into sign language!"
          isLoggedIn={true} // recording feature is only for registered users
        />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <button
          onClick={toggleRecording}
          className={`cursor-pointer flex-1 rounded-xl text-white text-lg font-bold py-5 px-4 ${isRecording ? "bg-[#c7554d]" : "bg-linear-to-r from-[#6e41b6] to-[#1a6db3]"}`}
        >
          {isRecording ? "Stop" : "Start"} Recording
        </button>
        <button
          onClick={previewRecording}
          className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-5 px-4"
        >
          Preview Recording
        </button>
        <button
          onClick={cancelRecording}
          className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-5 px-4"
        >
          Cancel Recording
        </button>
      </div>
    </div>
  );
}

export default Record;
