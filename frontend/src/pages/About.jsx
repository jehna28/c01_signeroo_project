function About() {

    const processSteps = [
        {
            step: 1,
            title: "User Input",
            description: "A user is prompted to record their speech or type their message to begin the translation process."
        },
        {
            step: 2,
            title: "Text Generation",
            description: "The speech-to-text model converts the audio into text, allowing the user to review and make any corrections."
        },
        {
            step: 3,
            title: "Sign Language Translation",
            description: "The translated text is then converted into Sign Language, which is displayed to the user."
        },
        {
            step: 4,
            title: "Save & Replay Translations",
            description: "The user can save their recent translations for future reference and replay them as needed."
        }
    ];

  return (
    <div className="flex flex-col items-center bg-radial from-[#b4deff] to-[#f7fbff] min-h-screen gap-1">
        <h1 className="font-semibold md:text-[50px]/15 text-[45px]/14 text-center bg-gradient-to-r from-[#1469b1] to-[#532789] bg-clip-text text-transparent mx-auto max-w-170 h-auto pt-15 pb-3">
            About Signeroo
        </h1>
        <p className="italic text-center text-indigo-950 text-[20px] mb-10">
            A platform that speaks your Language!
        </p>
        <div className="flex-w-full max-w-6xl my-10 mx-auto px-4 gap-6 flex-col items-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-[30px] text-night-blue font-semibold text-center">Our Mission</h2>
                <p className="text-indigo-950 p-4 text-center">
                    At Signeroo, our mission is to bridge the communication gap between the hearing and deaf communities by providing an accessible and user-friendly platform for translating text or speech into Sign Language. Our App is designed to support South African Sign Language (SASL) due to the significant need for resources in this area, but we aspire to expand our support to include more sign languages in the future.
                </p>
            </div>
            <h2 className="text-[30px] text-night-blue font-semibold text-center pb-10">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-15">
                {processSteps.map((step) => (
                    <div key={step.step} className="flex flex-col items-start gap-4 bg-white/40 backdrop-blur-sm rounded-lg shadow-md p-6 border border-gray-300">
                        <div className="rounded-full bg-gradient-to-r to-[#1666af] from-[#532789] flex flex-col items-center gap-4 w-14 h-14">
                            <h3 className="text-[22px] text-white font-semibold m-auto justify-center items-center">{step.step}</h3>
                        </div>
                        <h4 className="text-night-blue font-medium text-start text-[18px]">{step.title}</h4>
                        <p className="text-indigo-950 text-[16px]">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}

export default About;
