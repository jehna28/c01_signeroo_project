import { useState } from "react";
import Bookmark from "../assets/Bookmark.svg";
import filledBookmark from "../assets/bookmark_filled.svg";
import Play from "../assets/Play.svg";
import hoverPlay from "../assets/hoverPlay.svg"
import { useNavigate } from "react-router-dom";

function SavedTranslationContainer({ translation, handleSave, handleDelete }) {
  const navigate = useNavigate();
  const [playIcon, setPlayIcon] = useState(Play);
  const handleSavedSrc = () => {
    if (translation.is_saved === false) {
      return Bookmark;
    } else {
      return filledBookmark;
    }
  };

  const handleSaveClick = () => {
    if (translation.is_saved === false) {
      handleSave(translation.id);
    } else {
      handleDelete(translation.id);
    }
  };

  const handlePlayClick = () => {
    navigate("/translation", {
      state: {
        videoUrl: translation.video_url,
        text: translation.original_text,
        from_saved: true,
      },
    });
  };

  const formatCreatedAt = (createdAt) => {
    const date = new Date(createdAt);
    const now = new Date();
    let options = {
      year: "numeric",
      month: "short",
      day: "numeric"
    }
    const formattedDate = date.toLocaleDateString("en-CA", options);
    let timeElapsed = '';

    const timeDiff = now - date;
    const minutesDiff = Math.floor(timeDiff / (1000 * 60));
    const hourDiff = Math.floor(minutesDiff / 60);
    const daysDiff = Math.floor(hourDiff / 24);

    if (minutesDiff < 1) {
      timeElapsed = "(now)";
    } else if (minutesDiff < 60 ) {
      timeElapsed = `(${minutesDiff}m ago)`;
    } else if (hourDiff < 24) {
      timeElapsed = `(${hourDiff}h ago)`;
    } else {
      timeElapsed = `(${daysDiff}d ago)`;
    }
    return { formattedDate, timeElapsed }
  };

  return (
    <div className="flex flex-col bg-white border border-gray-200 rounded-lg shadow-md py-3 px-7">
      <div className="flex md:flex-row flex-col gap-4 md:gap-0 justify-center md:justify-between items-center">
        <p className="text-[16px] text-gray-700">
          {formatCreatedAt(translation.created_at).formattedDate}
          <span className="italic text-gray-500"> {formatCreatedAt(translation.created_at).timeElapsed}</span>
        </p>
        <p
          title={translation.original_text}
          className="text-[18px] font-semibold text-center text-gray-700 line-clamp-2 md:line-clamp-1 max-w-[95%] md:max-w-[55%] hover:cursor-pointer"
        >
          {translation.original_text}
        </p>
        <div className="flex gap-4">
          <img
            onClick={() => handleSaveClick()}
            src={handleSavedSrc()}
            alt="Bookmark icon"
            className="m-auto w-8 h-8 cursor-pointer"
          />
          <img
            onClick={() => handlePlayClick()}
            onMouseEnter={() => {
              setPlayIcon(hoverPlay);
            }}
            onMouseLeave={() => {
              setPlayIcon(Play);
            }}
            src={playIcon}
            alt="Play icon"
            className="w-10 h-10 cursor-pointer hover:scale-130 transition-transform"
          />
        </div>
      </div>
    </div>
  );
}
export default SavedTranslationContainer;
