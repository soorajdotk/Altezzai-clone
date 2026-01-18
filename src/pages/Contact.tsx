import React from "react";
import ContactSection from "../components/Contact/contactsection";

const Contact: React.FC = () => {
  return (
    <main className="bg-[#f6f6f6]">
      
      {/* Page heading (like original site) */}
      <section className="pt-4 pb-10 text-center">
        <h1 className="mb-4 text-5xl font-bold">
          Contact Us
        </h1>
      </section>

      <ContactSection />
    </main>
  );
};

export default Contact;
