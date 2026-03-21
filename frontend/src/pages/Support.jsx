import { Link } from "react-router-dom";
import Accordion from "../components/Accordion";

function Support() {
  return (
    <div className="flex flex-col items-center bg-radial from-baby-blue to-pale-blue p-10 gap-8">
      <h1 className="text-center w-fit text-5xl bg-gradient-to-r from-navy-blue to-dark-purple bg-clip-text font-semibold text-transparent mt-10 mb-10">
        Support & Help Center
      </h1>
      <h2 className="w-fit text-2xl text-night-blue font-semibold mt-4">
        Frequently Asked Questions
      </h2>
      <div className="w-full flex flex-col gap-4 items-center">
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
      <div className="w-full flex flex-col gap-4 items-center mt-4">
        <h2 className="w-fit text-2xl text-night-blue font-semibold">
          More questions?
        </h2>
        <Link
          to="/contact"
          className="underline text-xl text-sky-700 hover:text-sky-500"
        >
          Feel free to reach out to us here! →
        </Link>
      </div>
    </div>
  );
}

export default Support;
