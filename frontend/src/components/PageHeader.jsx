import audioWaveImage from "../assets/audiowave.png";
import defaultProfile from "../assets/default-profile.svg";
import femaleProfile from "../assets/profile-photo.svg";
import maleProfile from "../assets/male.PNG";
import { useState, useEffect } from "react";
import helpIcon from "../assets/help-icon.png";
import { Link } from "react-router-dom";
import { getProfData } from "../api/profile-data";

const profile_pic_map = {
  defaultProfile: defaultProfile,
  femaleProfile: femaleProfile,
  maleProfile: maleProfile,
};

function PageHeader({ title, subtitle, isLoggedIn = false }) {
  const [userIcon, setUserIcon] = useState(defaultProfile);
  const [userName, setUserName] = useState("");
  const token = localStorage.getItem("token");

  async function fetchProfileInfo() {
    try {
      const data = await getProfData(token);
      setUserName(data.username);
      setUserIcon(profile_pic_map[data.profile_pic] || defaultProfile);
    } catch (err) {
      console.error("Error fetching profile info:", err);
    }
  }

  useEffect(() => {
    if (token) {
      fetchProfileInfo();
    }
  }, [token]);

  return (
    <>
      <div className="flex flex-row w-full items-center justify-between px-8 md:px-4 max-w-6xl mx-auto gap-4">
        {isLoggedIn && (
          <div className="flex flex-col items-center w-1/4">
            <img
              src={userIcon}
              alt="User"
              className="w-10 h-10 md:w-16 md:h-16 rounded-full"
            />
            <p className="hidden text-[#083a66] md:block font-bold text-lg truncate">
              {userName}
            </p>
            <Link
              to="/profile"
              className="whitespace-nowrap text-[#538dbf] text-center text-xs md:text-lg font-bold underline"
            >
              View Profile
            </Link>
          </div>
        )}
        {!isLoggedIn && <div className="w-1/4"></div>}
        <div className="flex-1 text-center">
          <h1 className="font-bold text-2xl md:text-6xl bg-gradient-to-r from-[#1666af] to-[#532789] bg-clip-text text-transparent leading-tight">
            {title}
          </h1>
          <h2 className="hidden md:block italic font-medium text-[#083a66] mt-2 text-2xl">
            {subtitle}
          </h2>
        </div>
        <div className="flex flex-col items-center w-1/4">
          <img
            src={helpIcon}
            alt="Help"
            className="w-11 h-9 md:w-19 md:h-16 rounded-full"
          />
          <Link
            to="/support"
            className="text-[#538dbf] text-xs md:text-lg font-bold mt-1 underline"
          >
            Get Help
          </Link>
        </div>
      </div>
      <h2 className="md:hidden text-center italic font-medium text-[#083a66] mx-2 mt-4 px-4">
        {subtitle}
      </h2>
      <div
        className="w-full h-10 md:h-20 mt-2 mb-3 md:mt-6 md:mb-6 bg-contain bg-repeat-x"
        style={{ backgroundImage: `url(${audioWaveImage})` }}
      ></div>
    </>
  );
}

export default PageHeader;
