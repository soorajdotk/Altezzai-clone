import React from "react";
import { Link } from "react-router-dom";

const Contact: React.FC = () => {
  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div className="relative">
          <h2 className="text-5xl ml-12 mb-28 font-bold text-gray-900">
            Contact Us
          </h2>

          {/* Illustration Image */}
          <img
            src="/images/contact/contact.png"
            alt="Contact illustration"
            className="max-w-md"
          />

          {/* Floating Email Badge */}
          <Link
            to="/contact"
            className="
              absolute bottom-40 right-20
              bg-gray-900 text-white
              px-6 py-3
              rounded-xl
              shadow-lg
              transition-transform duration-500 ease-out
              hover:scale-110
            "
          >
            enquiry@altezzai.com
          </Link>
        </div>

        {/* RIGHT SIDE – FORM */}
        <div className="bg-white rounded-3xl p-10 shadow-sm">
          <h3 className="font-semibold mb-6">
            Fill the form below:
          </h3>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-4 rounded-xl bg-gray-100 outline-none"
            />

            <input
              type="text"
              placeholder="Phone number"
              className="w-full p-4 rounded-xl bg-gray-100 outline-none"
            />

            <input
              type="email"
              placeholder="E-mail address"
              className="w-full p-4 rounded-xl bg-gray-100 outline-none"
            />

            <textarea
              placeholder="Message"
              rows={4}
              className="w-full p-4 rounded-xl bg-gray-100 outline-none resize-none"
            />

            <button
              type="button"
              className="
                w-full bg-primary text-white
                py-4 rounded-xl
                transition-transform duration-300 ease-out
                hover:scale-105
              "
            >
              Send Message
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
