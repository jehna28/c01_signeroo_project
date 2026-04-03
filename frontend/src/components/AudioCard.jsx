import playIcon from "../assets/play-icon.png";
import pauseIcon from "../assets/pause-icon.png";
import { useState, useRef, useEffect } from "react";
import WaveSurfer from "wavesurfer.js";

function AudioCard({ recordedURL }) {
  const [duration, setDuration] = useState("00:00");
  const [isPlaying, setIsPlaying] = useState(false);
  const waveSurferRef = useRef(null);
  const waveformRef = useRef(null);

  const formatTime = (duration) => {
    // format seconds into mm:ss form
    if (!duration || isNaN(duration)) return "00:00";

    const minutes = Math.floor(duration / 60);
    const seconds = Math.floor(duration % 60);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  useEffect(() => {
    // upon mounting, set up wavesurfer
    if (!recordedURL) return;

    waveSurferRef.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: "#dbeafe",
      progressColor: "#ffffff",
      barWidth: 2,
      height: 100,
      responsive: true,
      url: recordedURL,
      interact: false,
    });
    // when ready, get duration
    waveSurferRef.current.on("ready", () => {
      const seconds = waveSurferRef.current.getDuration();
      setDuration(formatTime(seconds));
    });
    // when audio finishes playing, set to false
    waveSurferRef.current.on("finish", () => {
      setIsPlaying(false);
    });

    // clean up wavesurfer when done
    return () => {
      waveSurferRef.current?.destroy();
    };
  }, [recordedURL]);

  const togglePlay = () => {
    if (!waveSurferRef.current) return;
    if (waveSurferRef.current.isPlaying()) {
      waveSurferRef.current.pause();
      setIsPlaying(false);
    } else {
      waveSurferRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <div className="w-full bg-[#5B8CC9] rounded-xl grid grid-cols-[auto_1fr] items-center gap-2 px-10 py-4 ">
        {/* play button */}
        <button
          className="flex items-center justify-center pr-4 hover:scale-105"
          onClick={togglePlay}
        >
          <div className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center">
            <img
              src={isPlaying ? pauseIcon : playIcon}
              alt="Play Control"
              className="w-12 h-12 object-contain ml-1"
            />
          </div>
        </button>
        {/* dynamic audio waveform + audio player (wavesurfer.js)*/}
        <div ref={waveformRef} className="w-full mt-4 mb-4" />
        {/* audio timestamp */}
        <div className="text-3xl italic text-white pb-2">{duration}</div>
      </div>
    </>
  );
}

export default AudioCard;
