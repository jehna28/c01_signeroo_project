import React from "react";
import { useState } from "react";
import Bookmark from "../assets/Bookmark.svg";
import filledBookmark from "../assets/bookmark_filled.svg";
import Play from "../assets/Play circle.svg";
import { useNavigate } from "react-router-dom";

function SavedTranslationContainer({ translation, handleSave, handleDelete }) {
  const navigate = useNavigate();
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

  return (
    <div className="flex flex-col bg-white border border-gray-200 rounded-lg shadow-md py-3 px-7">
      <div className="flex md:flex-row flex-col gap-4 md:gap-0 justify-center md:justify-between items-center">
        <p className="text-[16px] text-gray-700">
          {translation.created_at.split("T")[0]}
        </p>
        <p
          title={translation.original_text}
          className="text-[16px] text-center text-gray-700 line-clamp-2 md:line-clamp-1 max-w-[95%] md:max-w-[55%] hover:cursor-pointer"
        >
          {translation.original_text}
        </p>
        <div className="flex gap-4">
          <img
            onClick={() => handleSaveClick()}
            src={handleSavedSrc()}
            alt="Bookmark icon"
            className="w-6 h-6 cursor-pointer"
          />
          <img
            onClick={() => handlePlayClick()}
            src={Play}
            alt="Play icon"
            className="w-6 h-6 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
export default SavedTranslationContainer;
