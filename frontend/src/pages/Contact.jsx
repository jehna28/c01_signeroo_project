import { useState } from "react";
import { sendEmail } from "../api/contact";
import StatusDialog from "../components/StatusDialog";

function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }
    try {
      const fullName = `${firstName} ${lastName}`;
      await sendEmail(fullName, email, message);
      setStatus("Your message has been sent successfully!");
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("Your message could not be sent. Please try again later.");
    }
  };

  const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  return (
    <div className="flex flex-col items-center gap-6 bg-radial from-baby-blue to-pale-blue px-5 py-6 sm:gap-8 sm:px-6 md:px-10 md:py-10">
      <h1 className="mb-4 mt-4 w-fit bg-gradient-to-r from-navy-blue to-dark-purple bg-clip-text text-center text-3xl font-semibold text-transparent sm:mb-8 sm:mt-6 sm:text-4xl md:mb-10 md:mt-10 md:text-5xl">
        Contact Us
      </h1>
      <div className="max-w-6xl mx-auto mt-2 mb-10 grid md:grid-cols-2 gap-10 px-6">
        <div className="space-y-6">
          <h2 className="mb-4 mt-4 w-fit bg-gradient-to-r from-navy-blue to-dark-purple bg-clip-text text-center text-2xl font-semibold text-transparent sm:mb-8 sm:mt-6 sm:text-3xl md:mb-10 md:mt-10 md:text-4xl">
            Let’s Get in Touch!
          </h2>
          <p className="font-semibold text-night-blue ">
            Have questions, comments, or any suggestions?
          </p>
          <p className="font-semibold text-night-blue">
            Fill out this form and someone will reach out to you within
            <span className="text-dark-purple"> 24 hrs!</span>
          </p>

          <div className="space-y-4 text-gray-700">
            <div>📍 placeholder address </div>
            <div>📞 123-456-789</div>
            <div>✉️ placeholder@gmail.com</div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-md">
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                value={firstName}
                required
                placeholder="First Name"
                onChange={(e) => setFirstName(e.target.value)}
                className="p-3 rounded-lg border border-dark-purple focus:outline-none focus:ring-2 focus:ring-dark-purple bg-transparent"
              />
              <input
                type="text"
                value={lastName}
                required
                placeholder="Last Name"
                onChange={(e) => setLastName(e.target.value)}
                className="p-3 rounded-lg border border-dark-purple focus:outline-none focus:ring-2 focus:ring-dark-purple bg-transparent"
              />
            </div>

            <input
              type="email"
              value={email}
              required
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg border border-dark-purple focus:outline-none focus:ring-2 focus:ring-dark-purple bg-transparent"
            />

            <textarea
              rows="5"
              value={message}
              required
              placeholder="Message"
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 rounded-lg border border-dark-purple focus:outline-none focus:ring-2 focus:ring-dark-purple bg-transparent resize-none"
            />

            <div className="flex justify-center">
              <button
                type="submit"
                required
                className="cursor-pointer px-6 py-2 bg-gradient-to-r from-navy-blue to-dark-purple text-white rounded-full"
                onClick={handleSubmit}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
      <StatusDialog message={status} onClose={() => setStatus("")} />
    </div>
  );
}

export default Contact;
