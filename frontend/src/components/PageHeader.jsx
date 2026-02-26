import audioWaveImage from "../assets/audiowave.png";
import userIcon from "../assets/user-icon.png";
import helpIcon from "../assets/help-icon.png";
import { Link } from "react-router-dom";

function PageHeader({ title, subtitle, isLoggedIn = false }) {
  return (
    <>
      <div className="flex w-full items-center justify-between px-8 max-w-6xl mx-auto gap-x-16">
        {isLoggedIn && (
          <div className="flex flex-col items-center flex-none w-32">
            <img src={userIcon} alt="User" className="w-20 h-20" />
            {/* TODO: display user's name here */}
            <Link
              to="/profile"
              className="text-[#538dbf] text-lg font-bold underline mt-2"
            >
              View Profile
            </Link>
          </div>
        )}
        {!isLoggedIn && <div className="flex-none w-32"></div>}
        <div className="flex flex-col items-center flex-1 mx-8">
          <h1 className="leading-normal font-bold text-6xl bg-gradient-to-r from-[#1666af] to-[#532789] bg-clip-text text-transparent text-center">
            {title}
          </h1>
          <h2 className="italic font-medium text-[#083a66] mt-5 text-2xl text-center">
            {subtitle}
          </h2>
        </div>
        <div className="flex flex-col items-center flex-none w-32">
          <img src={helpIcon} alt="Help" className="w-19 h-16" />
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
