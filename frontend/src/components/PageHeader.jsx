import audioWaveImage from "../assets/audiowave.png";
import defaultProfile from "../assets/default-profile.svg";
import femaleProfile from "../assets/profile-photo.svg";
import maleProfile from "../assets/male.PNG";
import { useState, useEffect } from "react";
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
            <img src={userIcon} alt="User" className="h-12 w-12 rounded-full object-cover flex-shrink-0" />
            <div className="flex flex-col leading-tight pr-2">
              <p className="text-[#1e3a5f] text-sm font-semibold">{userName}</p>
              <Link to="/profile" className="text-[#538dbf] text-xs underline">View Profile</Link>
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
