import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Spinner from "../components/Spinner";
import { saveMsg } from "../api/translation";
import { getTranslation } from "../services/translation.service";

function TextInput({ token }) {
  const [text, setText] = useState("");
  const [emotion, setEmotion] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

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
      const savedRes = await saveMsg(text, gloss, emotion, token);

      navigate("/translation", {
        state: { videoUrl: translatedRes.videoUrl, text: text }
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
        <div className="flex gap-10">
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
                className="w-full bg-white rounded-xl p-3 mb-4 shadow-md/30 shadow-gray"
                placeholder="Type your message..."
                required
              />
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-2 px-4"
                >
                  Confirm Message and Convert to Sign Language!
                </button>
                <button
                  onClick={() => {
                    navigate("/record");
                  }}
                  type="button"
                  className="cursor-pointer flex-1 rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-2 px-4"
                >
                  Discard and Record Again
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
        </div>
      </div>
      {loading && (
        <div className="fixed inset-0 bg-gray-200/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-4">
            <Spinner size="large" />
            <p className="text-lg font-semibold text-gray-700">
              Translating...
            </p>
          </div>
        </div>
      )}
      {status && (
        <div className="fixed inset-0 bg-gray-200/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-4 max-w-md w-full mx-4">
            <p className="text-lg font-semibold text-gray-700 text-center">
              {status}
            </p>
            <button
              type="button"
              onClick={() => setStatus("")}
              className="rounded-xl bg-blue-950 text-white text-base py-2 px-4 hover:opacity-90 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TextInput;
