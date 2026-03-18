import audioWaveImage from "../assets/audiowave.png";
import defaultProfile from '../assets/default-profile.svg';
import femaleProfile from '../assets/profile-photo.svg';
import maleProfile from '../assets/male.PNG';
import { useState, useEffect } from "react";
import helpIcon from "../assets/help-icon.png";
import { Link } from "react-router-dom";
import { getProfData } from "../api/profile-data";

function PageHeader({ title, subtitle, isLoggedIn = false }) {
  const [userIcon, setUserIcon] = useState(defaultProfile);
  const [userName, setUserName] = useState(""); 
  const token = localStorage.getItem("token");

  async function fetchProfileInfo() {
    try {
      const data = await getProfData(token);
      setUserName(data.username);
      if (data.profile_pic === "defaultProfile" || !data.profile_pic) {
        setUserIcon(defaultProfile);
      } else if (data.profile_pic === "femaleProfile") {
        setUserIcon(femaleProfile);
      } else if (data.profile_pic === "maleProfile") {
        setUserIcon(maleProfile);
      }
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
      <div className="flex flex-col md:flex-row w-full items-center justify-between px-8 max-w-6xl mx-auto md:gap-x-16 gap-y-6">
        {isLoggedIn && (
          <div className="flex flex-col items-center flex-none w-32">
            <img src={userIcon} alt="User" className="w-20 h-20" />
            <p className="font-bold text-[#083a66] text-lg">{userName}</p>
            <Link
              to="/profile"
              className="text-[#538dbf] text-lg font-bold underline"
            >
              View Profile
            </Link>
          </div>
        )}
        {!isLoggedIn && <div className="flex-none w-32"></div>}
        <div className="flex flex-col items-center flex-1 mx-8">
          <h1 className="leading-normal font-bold md:text-6xl text-4xl bg-gradient-to-r from-[#1666af] to-[#532789] bg-clip-text text-transparent text-center">
            {title}
          </h1>
          <h2 className="italic font-medium text-[#083a66] mt-5 md:text-2xl text-center">
            {subtitle}
          </h2>
        </div>
        <div className="flex flex-col items-center flex-none w-32">
          <img src={helpIcon} alt="Help" className="md:w-19 md:h-16 w-15 h-13" />
          <Link to="/support" className="text-[#538dbf] text-lg font-bold mt-2">
            Get Help
          </Link>
        </div>
      </div>
      <div
        className="w-full h-20 mt-6 mb-6 bg-contain bg-repeat-x"
        style={{ backgroundImage: `url(${audioWaveImage})` }}
      ></div>
    </>
  );
}

export default PageHeader;
