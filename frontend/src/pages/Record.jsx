import PageHeader from "../components/PageHeader";
import AudioCard from "../components/AudioCard";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { convertToText } from "../api/speech";

function Record() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedURL, setRecordedURL] = useState("");
  const [audioBlob, setAudioBlob] = useState(null);
  const max_duration = 10000; // 10 seconds (in milliseconds)
  const timeoutRef = useRef(null);

  // references needed for recording audio
  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);

  const navigate = useNavigate();

  const startRecording = async () => {
    try {
      // request mic permission and return mediastream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsRecording(true);
      mediaStreamRef.current = stream;
      // create mediarecorder object
      mediaRecorderRef.current = new MediaRecorder(stream);
      // push audio chunks into array
      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        // combine all chunks into one playable blob
        const recordedBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        // save audio blob
        setAudioBlob(recordedBlob);
        // create url that points to blob so browser can play it
        const url = URL.createObjectURL(recordedBlob);
        if (recordedURL) {
          // clear old URLs from memory
          URL.revokeObjectURL(recordedURL);
        }
        setRecordedURL(url);
        // clear chunks so next recording starts fresh
        audioChunksRef.current = [];
      };
      mediaRecorderRef.current.start();
      timeoutRef.current = setTimeout(() => {
        stopRecording();
      }, max_duration);
    } catch (error) {
      console.log(error);
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      // stop all tracks/stop microphone fully
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const cancelRecording = () => {
    stopRecording(); // reuse existing safe cleanup logic
    setRecordedURL("");
    navigate("/translate");
  };

  const handleConvert = async () => {
    if (!audioBlob) return;
    // TODO FOR SPEECH-TO-TEXT: you can pass this blob to where you need it,
    // i made a placeholder speech.js file you can take a look at
    const transcript = await convertToText(audioBlob);
    navigate("/input-text", { state: { transcript } });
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
      <div className="grid grid-cols-2 gap-6 w-full max-w-3xl">
        <button
          onClick={toggleRecording}
          className={`cursor-pointer flex-1 rounded-xl text-white text-lg font-bold py-5 px-4 transition-all duration-300 ${
            isRecording
              ? "bg-[#c7554d] animate-bounce"
              : "bg-linear-to-r from-[#6e41b6] to-[#1a6db3]"
          }`}
        >
          {isRecording ? "Stop" : "Start"} Recording
        </button>
        <button
          onClick={cancelRecording}
          className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-5 px-4"
        >
          Cancel Recording
        </button>
      </div>
      {recordedURL && !isRecording && (
        <div className="flex flex-col  w-full max-w-3xl py-10">
          <label className="block italic font-medium text-[#083a66] mb-2 text-2xl">
            Your audio is recorded!
          </label>
          <AudioCard recordedURL={recordedURL} />{" "}
          <button
            onClick={handleConvert}
            className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold mt-5 py-5 px-4"
          >
            Convert to Editable Text!
          </button>
        </div>
      )}
    </div>
  );
}

export default Record;
