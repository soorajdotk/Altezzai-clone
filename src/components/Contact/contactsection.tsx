import React from "react";

const Contact: React.FC = () => {
  return (
    /* Page background (light gray like original) */
    <section className="w-full bg-gray-100 pt-12 pb-24">
      
      {/* WHITE CONTACT CONTAINER */}
      <div className="max-w-7xl mx-auto bg-white rounded-none md:rounded-3xl px-2 py-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div className="relative">
            <img
              src="/images/contact/contact.png"
              alt="Contact illustration"
              className="max-w-md"
            />

            {/* Floating Email Badge */}
            <div className="
              absolute bottom-40 right-20
              bg-[#0b2230] text-white
              px-6 py-3
              rounded-xl
              shadow-lg
              flex items-center gap-2
            ">
              <img
                src="/images/footer/mail.svg"
                alt="Mail icon"
                className="w-4 h-4"
              />
              <span>enquiry@altezzai.com</span>
            </div>
          </div>

          {/* RIGHT SIDE – FORM */}
          <div className="bg-white rounded-3xl p-6 shadow-sm">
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
      </div>
    </section>
  );
};

export default Contact;
