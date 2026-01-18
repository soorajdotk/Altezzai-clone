import React from "react";

const WhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/917510394083"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed bottom-6 right-6
        z-50
        w-14 h-14
        bg-white
        rounded-2xl
        flex items-center justify-center
        shadow-lg
        transition-transform duration-300
        hover:scale-110
      "
    >
      <img
        src="/images/whats/whatsapp.svg"
        alt="WhatsApp"
        className="w-8 h-8"
      />
    </a>
  );
};

export default WhatsAppButton;
