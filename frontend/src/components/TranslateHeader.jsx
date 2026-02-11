import { useState } from "react";
import audioWaveImage from "../assets/audiowave.png";

function TranslateHeader() {
  return (
    <div className="flex w-full flex-col justify-center items-center">
      <h1 className="leading-normal font-bold text-6xl bg-linear-to-r from-[#1666af] to-[#532789] bg-clip-text text-transparent">
        Signeroo
      </h1>
      <h2 className="block italic font-medium text-[#083a66] mt-5 text-2xl">
        Record or type a short message and convert it into sign language!
      </h2>
      <div
        className="w-full h-20 mt-6 mb-6 bg-contain bg-repeat-x"
        style={{ backgroundImage: `url(${audioWaveImage})` }}
      ></div>
    </div>
  );
}

export default TranslateHeader;
