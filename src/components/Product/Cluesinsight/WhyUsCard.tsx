import React from "react";
import { type WhyUsItem } from "../../../Data/cluesinsightData";

type WhyUsCardType = "small" | "long-right" | "long-left";

interface WhyUsCardProps {
  data: WhyUsItem;
  type: WhyUsCardType;
}

const WhyUsCard: React.FC<WhyUsCardProps> = ({ data, type }) => {
  /* SMALL CARD */
  if (type === "small") {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="mb-4 text-2xl font-semibold text-[#0b2230]">
            {data.title}
          </h3>
        </div>

        {/* ICON / IMAGE */}
        <img
          src={data.image}
          alt={data.title}
          className="h-20 w-20 object-contain opacity-90"
        />

        {/* DESCRIPTION */}
        <p className="mt-6 text-gray-600">
          {data.description}
        </p>
      </div>
    );
  }

  /* LONG CARD – IMAGE ON RIGHT */
  if (type === "long-right") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-sm">
        {/* TEXT */}
        <div className="flex flex-col justify-center p-10">
          <h3 className="mb-4 text-2xl font-semibold text-[#0b2230]">
            {data.title}
          </h3>
          <p className="max-w-md text-gray-600">
            {data.description}
          </p>
        </div>

        {/* IMAGE */}
        <div className="h-full">
          <img
            src={data.image}
            alt={data.title}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    );
  }

  /* LONG CARD – IMAGE ON LEFT */
  if (type === "long-left") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-sm">
        {/* IMAGE */}
        <div className="h-full">
          <img
            src={data.image}
            alt={data.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* TEXT */}
        <div className="flex flex-col justify-center p-10">
          <h3 className="mb-4 text-2xl font-semibold text-[#0b2230]">
            {data.title}
          </h3>
          <p className="max-w-md text-gray-600">
            {data.description}
          </p>
        </div>
      </div>
    );
  }

  return null;
};

export default WhyUsCard;
