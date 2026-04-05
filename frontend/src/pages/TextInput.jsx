import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import LoadingDialog from "../components/LoadingDialog";
import StatusDialog from "../components/StatusDialog";
import { saveMsg } from "../api/translation";
import { getTranslation } from "../services/translation.service";
import BackButton from '../components/BackButton';

function TextInput({ token, generatedMsg }) {
  const [text, setText] = useState(generatedMsg || "");
  const [emotion, setEmotion] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchGeneratedMsg() {
      if (generatedMsg) {
        setText(generatedMsg);
      }
    }
    fetchGeneratedMsg();
  }, [generatedMsg]);

  const emotions = [
    { value: "Happy", emoji: "😀" },
    { value: "Sad", emoji: "😢" },
    { value: "Angry", emoji: "😠" },
    { value: "Shock", emoji: "😮" },
    { value: "Love", emoji: "😍" },
    { value: "Confused", emoji: "😕" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const translatedRes = await getTranslation(text, emotion);
      const gloss = translatedRes.gloss;
      const videoUrl = translatedRes.videoUrl;
      // eslint-disable-next-line no-unused-vars
      const savedRes = await saveMsg(text, gloss, emotion, videoUrl, token);
      setText("");
      navigate("/translation", {
        state: { videoUrl: translatedRes.videoUrl, text: text },
      });
    } catch (err) {
      console.error("Error translating message:", err);
      setStatus("Your message was unable to be translated.");
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  return (
    <div className="flex items-start justify-center min-h-screen bg-[#c8e5ff] py-10">
      <BackButton fallbackPath="/translate" />
      <div className="flex flex-col justify-center items-center w-full px-4">
        <PageHeader
          title="Signeroo"
          subtitle="Type a short message and we'll turn it into sign language!"
          isLoggedIn={true}
        />
        <div className="flex flex-col md:flex-row gap-10 w-full max-w-5xl mx-auto px-4 py-5">
          <div className="w-full max-w-xl">
            <form onSubmit={handleSubmit}>
              <label
                htmlFor="message"
                className="block font-medium text-[#1e3a5f] mb-2 text-lg"
              >
                Review and edit your message:
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={8}
                className="text-gray-600 w-full bg-white rounded-lg p-3 md:mb-4 shadow-md/30 shadow-gray"
                placeholder="Type your message..."
                required
              />
              <div className="hidden md:flex gap-4">
                <button
                  type="submit"
                  className="cursor-pointer flex-1 px-6 py-4 rounded-lg border border-gray-200 shadow-sm bg-gradient-to-r from-[#1666af] to-[#532789] text-white text-lg font-bold transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                >
                  Convert to Sign Language
                </button>
                <button
                  onClick={() => {
                    navigate(-1);
                  }}
                  type="button"
                  className="cursor-pointer flex-1 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 text-[#1e3a5f] text-lg font-bold"
                >
                  Discard Message
                </button>
              </div>
            </form>
          </div>
          <div>
            <label className="block font-medium text-[#1e3a5f] mb-2 text-lg">
              Choose your emotion
              <span className="italic text-gray-700"> (optional):</span>
            </label>
            <div className="grid grid-cols-3 gap-4">
              {emotions.map((e, i) => (
                <button
                  type="button"
                  value={e.value}
                  key={i}
                  onClick={() =>
                    e.value === emotion ? setEmotion("") : setEmotion(e.value)
                  }
                  className={`cursor-pointer p-4 min-h-24 rounded-lg bg-[#5b8cc9] shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 backdrop-blur-sm hover:bg-[#32619c] text-white font-medium flex flex-col items-center justify-center gap-4 ${emotion === e.value && "ring-3 bg-[#32619c]"}`}
                >
                  <span className="text-6xl">{e.emoji}</span>
                  <span>{e.value}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex md:hidden flex-col gap-4 w-full px-4">
            <button
              type="submit"
              onClick={handleSubmit}
              className="cursor-pointer flex-1 px-6 py-4 rounded-lg border border-gray-200 shadow-sm bg-gradient-to-r from-[#1666af] to-[#532789] text-white text-lg font-bold transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
            >
              Convert to Sign Language
            </button>

            <button
              onClick={() => navigate(-1)}
              type="button"
              className="cursor-pointer flex-1 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 text-[#1e3a5f] text-lg font-bold"
            >
              Discard Message
            </button>
          </div>
        </div>
      </div>
      {loading && <LoadingDialog />}
      <StatusDialog message={status} onClose={() => setStatus("")} />
    </div>
  );
}

export default TextInput;