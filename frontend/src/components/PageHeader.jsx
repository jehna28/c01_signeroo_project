import audioWaveImage from "../assets/audiowave.png";
import defaultProfile from "../assets/default-profile.svg";
import femaleProfileLight from '../assets/female-profile.svg';
import femaleProfileDark from '../assets/female-profile-dark.svg';
import maleProfileLight from '../assets/male-profile.svg';
import maleProfileDark from '../assets/male-profile-dark.svg';
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProfData } from "../api/profile-data";
import { useLocation } from "react-router-dom";

const profile_pic_map = {
  "defaultProfile": defaultProfile,
  "femaleProfileLight": femaleProfileLight,
  "femaleProfileDark": femaleProfileDark,
  "maleProfileLight": maleProfileLight,
  "maleProfileDark": maleProfileDark,
};

function PageHeader({ title, subtitle, isLoggedIn = false, profileAvatar, username }) {
  const [userIcon, setUserIcon] = useState(defaultProfile);
  const [userName, setUserName] = useState("");
  const token = localStorage.getItem("token");
  const location = useLocation();
  const selectedAvatar = profileAvatar || userIcon;
  const userNameToDisplay = username || userName;

  async function fetchProfileInfo() {
    try {
      const data = await getProfData(token);
      setUserName(data.username);
      if (!profileAvatar) {
        setUserIcon(profile_pic_map[data.profile_pic] || defaultProfile);
      }
    } catch (err) {
      console.error("Error fetching profile info:", err);
    }
  }
  const handleProfileCardText = () => {
    if (location.pathname === '/profile') {
      return (
        <p className="text-gray-500 text-xs">Your Profile</p>
      );
    } else {
      return (
        <Link to="/profile" className="text-[#538dbf] text-xs underline">Your Profile</Link>
      );
    }
  }

  useEffect(() => {
    if (token && !profileAvatar) {
      fetchProfileInfo();
    }
  }, [token, profileAvatar]);

  return (
    <div className="relative w-full max-w-6xl mx-auto px-4 md:px-8 mb-9">
      <div className="text-center">
        <h1 className="font-bold text-5xl md:text-5xl bg-gradient-to-r from-[#1666af] to-[#532789] bg-clip-text text-transparent leading-tight">
          {title}
        </h1>
        <h2 className="text-sm md:text-base text-[#083a66] mt-2">
          {subtitle}
        </h2>
      </div>
      {isLoggedIn && (
        <div className="md:absolute md:left-8 md:top-0 flex justify-center mt-3 md:mt-0">
          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 shadow-sm">
            <img src={selectedAvatar} alt="User" className="h-12 w-12 rounded-full object-cover flex-shrink-0" />
            <div className="flex flex-col leading-tight pr-2">
              <p className="text-[#1e3a5f] text-sm font-semibold">{userNameToDisplay}</p>
              {handleProfileCardText()}
            </div>
          </div>
        </div>
      )}
      <div className="md:absolute md:right-8 md:top-0 flex justify-center mt-3 md:mt-0">
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 shadow-sm">
          <span style={{ fontSize: 20 }}>💬</span>
          <Link to="/support" className="text-[#1e3a5f] text-sm font-semibold whitespace-nowrap">Get Help</Link>
        </div>
      </div>
    </div>
  );
}

export default PageHeader;
