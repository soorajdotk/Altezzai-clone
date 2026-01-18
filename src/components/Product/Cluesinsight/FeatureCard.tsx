import React from "react";

interface FeatureCardProps {
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
}) => {
  return (
    <div className="bg-[#06354a] rounded-2xl px-10 py-14 flex flex-col items-center justify-center text-center">
      <h3 className="mb-4 text-2xl font-semibold text-white">
        {title}
      </h3>
      <p className="max-w-md text-base text-gray-200">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
