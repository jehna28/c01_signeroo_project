import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import LoadingDialog from "../components/LoadingDialog";
import StatusDialog from "../components/StatusDialog";
import { saveMsg } from "../api/translation";
import { getTranslation } from "../services/translation.service";

function TextInput({ token, generatedMsg }) {
  const [text, setText] = useState(generatedMsg || "");
  const [emotion, setEmotion] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (generatedMsg) {
      setText(generatedMsg);
    }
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
      // Get translation with video URL
      const translatedRes = await getTranslation(text, emotion);
      const gloss = translatedRes.gloss;
      const videoUrl = translatedRes.videoUrl;  // Extract video URL from response
      
      // Save message with video URL
      const savedRes = await saveMsg(text, gloss, emotion, videoUrl, token);
      
      // Clear text and navigate to translation page
      setText("");

      navigate("/translation", {
        state: { videoUrl: translatedRes.videoUrl, text: text },
      });
    } catch (err) {
      setStatus("Your message was unable to be translated.");
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-radial from-[#7ab9ea] to-[#cee2f2] py-10">
      <div className="flex flex-col justify-center items-center">
        <PageHeader
          title="Signeroo"
          subtitle="Type a message and convert it into sign language!"
          isLoggedIn={true}
        />
        <div className="flex flex-col md:flex-row gap-10 w-full px-4">
          <div className="max-w-xl">
            <form onSubmit={handleSubmit}>
              <label
                htmlFor="message"
                className="block italic font-medium text-[#083a66] mb-2 text-2xl"
              >
                Review and edit your message:
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={8}
                className="w-full bg-white rounded-xl p-3 md:mb-4 shadow-md/30 shadow-gray"
                placeholder="Type your message..."
                required
              />
              {/* button layout for desktop */}
              <div className="hidden md:flex gap-4">
                <button
                  type="submit"
                  className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-2 px-4"
                >
                  Confirm Message and Convert to Sign Language!
                </button>
                <button
                  onClick={() => {
                    navigate(-1);
                  }}
                  type="button"
                  className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-2 px-4"
                >
                  Cancel and Discard Message
                </button>
              </div>
            </form>
          </div>
          <div>
            <label className="block italic font-medium text-[#083a66] mb-2 text-2xl">
              Choose your emotion (optional):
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
                  className={`cursor-pointer p-4 min-h-24 rounded-xl bg-[#0e4f80] text-white font-medium flex flex-col items-center justify-center gap-4 ${emotion === e.value && "ring-3"}`}
                >
                  <span className="text-6xl">{e.emoji}</span>
                  <span>{e.value}</span>
                </button>
              ))}
            </div>
          </div>
          {/* button layout for mobile */}
          <div className="flex md:hidden flex-col gap-4 w-full px-4">
            <button
              type="submit"
              onClick={handleSubmit}
              className="w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-3 px-4"
            >
              Confirm Message and Convert to Sign Language!
            </button>

            <button
              onClick={() => navigate(-1)}
              type="button"
              className="w-full rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-3 px-4"
            >
              Cancel and Discard Message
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