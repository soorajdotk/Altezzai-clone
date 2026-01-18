import React, { useState } from "react";

type ServiceVariant = "dark" | "blue" | "light";

interface ServiceCardProps {
  title: string;
  image: string;
  variant: ServiceVariant;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  image,
  variant,
  description,
}) => {
  const [showInfo, setShowInfo] = useState<boolean>(false);

  const baseStyle =
    "relative rounded-3xl p-6 flex flex-col justify-between min-h-[320px] overflow-hidden";

  const variants: Record<ServiceVariant, string> = {
    dark: "bg-gray-900 text-white",
    blue: "bg-[#2f9db3] text-white",
    light: "bg-white border border-gray-200 text-gray-900",
  };

  return (
    <div className={`${baseStyle} ${variants[variant]}`}>

      {/* FLOATING INFO BOX (tooltip) */}
      {showInfo && (
        <div className="absolute top-6 left-6 z-30 max-w-sm rounded-xl bg-white p-5 text-gray-900 shadow-lg">
          <p className="text-sm leading-relaxed">
            {description}
          </p>
        </div>
      )}

      {/* Title */}
      <div>
        <span className="mb-6 inline-block rounded-lg bg-white px-4 py-2 font-semibold text-black">
          {title}
        </span>
      </div>

      {/* Image */}
      <div className="flex justify-end">
        <img
          src={image}
          alt={title}
          className="max-w-[220px]"
        />
      </div>

      {/* Learn More */}
      <div className="relative z-20 flex items-center gap-4 font-medium">

        {/* Arrow button */}
        <div
          role="button"
          aria-label="Learn more"
          className="
            w-11 h-11
            cursor-pointer
            rounded-full bg-white
            flex items-center justify-center
            transition-transform duration-300
            hover:scale-125
          "
          onMouseEnter={() => setShowInfo(true)}
          onMouseLeave={() => setShowInfo(false)}
        >
          <img
            src="/images/team/arrow.svg"
            alt="Arrow"
            className="w-5 h-5"
          />
        </div>

        <span>Learn More</span>
      </div>

    </div>
  );
};

export default ServiceCard;
