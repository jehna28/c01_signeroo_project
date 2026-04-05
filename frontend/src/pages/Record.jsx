import PageHeader from "../components/PageHeader";
import AudioCard from "../components/AudioCard";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { convertToText } from "../api/speech";
import BackButton from '../components/BackButton';

function Record() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedURL, setRecordedURL] = useState("");
  const [audioBlob, setAudioBlob] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [recordingTime, setRecordingTime] = useState(0);
  const maxDuration = 10000; // 10 seconds (in milliseconds)
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);

  // references needed for recording audio
  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);

  const navigate = useNavigate();

  const formatTime = (duration) => {
    // format seconds into mm:ss form
    if (!duration || isNaN(duration)) return "00:00";

    const minutes = Math.floor(duration / 60);
    const seconds = Math.floor(duration % 60);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const startRecording = async () => {
    try {
      // request mic permission and return mediastream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setErrorMessage("");
      setIsRecording(true);
      setRecordingTime(0);
      intervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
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
      }, maxDuration);
    } catch (error) {
      console.log(error);
      // display error message if mic cant be accessed
      if (error.name === "NotAllowedError") {
        setErrorMessage(
          "Microphone permission was not granted. Please allow microphone access to record.",
        );
      } else if (error.name === "NotFoundError") {
        setErrorMessage("No microphone was found on this device.");
      } else {
        setErrorMessage(
          "An error occurred while trying to access your microphone.",
        );
      }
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
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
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
    stopRecording();
    setRecordedURL("");
    navigate("/translate");
  };

  const handleConvert = async () => {
    if (!audioBlob) return;
    const transcript = await convertToText(audioBlob);

    if (!transcript || transcript.trim() === "") {
      setErrorMessage(
        "Translation to text failed. Please try recording again with clearer audio.",
      );
      return;
    }
    navigate("/input-text", { state: { transcript } });
  };

  return (
    <div className="flex items-start justify-center min-h-screen bg-[#c8e5ff] py-10">
      <BackButton fallbackPath="/translate" />
      <div className="flex flex-col justify-center items-center w-full px-4">
        <PageHeader
          title="Signeroo"
          subtitle="Record a short message. We'll convert it into sign language!"
          isLoggedIn={true} // recording feature is only for registered users
        />
      <div className="w-full max-w-3xl mt-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-sm px-8 py-10 flex flex-col items-center">

      {!isRecording && !recordedURL && (
        <>
          <span className="text-[#1e3a5f] text-lg font-bold">
            Tap Start Recording to begin
          </span>
          <span className="text-[#538dbf] text-sm mt-2 italic">
            Maximum 10 seconds
          </span>
        </>
      )}

      <div className="flex gap-4 w-full mt-8">
        <button
          onClick={toggleRecording}
          className={`cursor-pointer flex-1 px-6 py-4 rounded-lg border border-gray-200 shadow-sm transition-all duration-200 text-white text-lg font-bold ${
            isRecording
              ? "bg-[#c7554d] animate-pulse hover:scale-[1.02]"
              : "bg-gradient-to-r from-[#1666af] to-[#532789] hover:shadow-md hover:scale-[1.02]"
          }`}
        >
          {isRecording ? "Stop" : recordedURL ? "Redo" : "Start"} Recording
        </button>
        <button
          onClick={cancelRecording}
          className="flex-1 cursor-pointer bg-white/80 backdrop-blur-sm px-6 py-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 text-[#1e3a5f] text-lg font-bold"
        >
          Cancel Recording
        </button>
      </div>
      {recordedURL && !isRecording && (
        <div className="flex flex-col  w-full max-w-3xl py-10 px-4">
          <span className="text-[#1e3a5f] text-lg font-bold mb-2">Your audio is recorded!</span>
          <AudioCard recordedURL={recordedURL} />{" "}
          <button
            onClick={handleConvert}
            className="cursor-pointer flex-1 px-6 py-4 rounded-lg border border-gray-200 shadow-sm bg-gradient-to-r from-[#1666af] to-[#532789] text-white text-lg font-bold mt-5 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
          >
            Convert to Editable Text!
          </button>
        </div>
      )}
      {errorMessage && (
        <p
          className={`text-white text-center font-medium bg-[#c04848] rounded-lg p-2 max-w-80 ${recordedURL && !isRecording ? "" : "mt-10"}`}
        >
          {errorMessage}
        </p>
      )}
      {isRecording && (
        <>
          <p className="font-semibold text-[#083a66] text-xl p-2 max-w-80 mt-10">
            Currently recording...
          </p>
          <p
            className={`font-semibold text-4xl p-2 max-w-80 ${recordingTime <= 6 ? "text-[#083a66]" : "text-[#db291d]"}`}
          >
            {formatTime(recordingTime)}
          </p>
          <p className="italic text-[#083a66] text-md p-2 max-w-80">
            Up to 10 seconds
          </p>
        </>
      )}
        </div>
      </div>
    </div>
  );
}

export default Record;