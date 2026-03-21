import { Link } from "react-router-dom";
import Accordion from "../components/Accordion";

function Support() {
  return (
    <div className="flex flex-col items-center gap-6 bg-radial from-baby-blue to-pale-blue px-5 py-6 sm:gap-8 sm:px-6 md:px-10 md:py-10">
      <h1 className="mb-6 mt-4 w-fit bg-gradient-to-r from-navy-blue to-dark-purple bg-clip-text text-center text-3xl font-semibold text-transparent sm:mb-8 sm:mt-6 sm:text-4xl md:mb-10 md:mt-10 md:text-5xl">
        Support & Help Center
      </h1>
      <h2 className="mt-1 w-fit text-center text-xl font-semibold text-night-blue sm:mt-2 sm:text-2xl">
        Frequently Asked Questions
      </h2>
      <div className="flex w-full max-w-5xl flex-col items-center gap-3 sm:gap-4">
        <Accordion
          title="How do I translate text to sign language?"
          content="To access the translator, you must have an account. After
          you've logged in and entered the Dashboard, you can either click the
          button to record your message or simply type in your message. Then,
          click submit and wait for your message to be translated into a video of the signing!"
        />
        <Accordion
          title="What sign languages are supported?"
          content="Currently, we only support South African Sign Language (SASL)."
        />
        <Accordion
          title="How does our sign language translator work?"
          content="Our sign language translator uses a Large Language Model to translate text into gloss, which is then converted into a video of the sign language."
        />
      </div>
      <div className="mt-3 flex w-full flex-col items-center gap-3 sm:mt-4 sm:gap-4">
        <h2 className="w-fit text-center text-xl font-semibold text-night-blue sm:text-2xl">
          More questions?
        </h2>
        <Link to="/contact" className="text-center text-lg text-sky-700 underline hover:text-sky-500 sm:text-xl">
          Feel free to reach out to us here! →
        </Link>
      </div>
    </div>
  );
}

export default Support;
