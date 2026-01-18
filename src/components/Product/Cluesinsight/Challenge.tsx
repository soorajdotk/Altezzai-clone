import React from "react";
import challengeImg from "../../../assets/products/cluesinsight/challenge/challenge.png";
import { challengeData } from "../../../Data/cluesinsightData";

interface ChallengeData {
  title: string;
  description: string;
  points?: string[];
}

const Challenge: React.FC = () => {
  const data = challengeData as ChallengeData;

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      {/* CARD */}
      <div className="bg-white rounded-3xl shadow-2xl p-12 lg:p-16 flex flex-col lg:flex-row gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="flex-1">
          <span className="text-sm font-semibold tracking-wide text-teal-600">
            The Challenge
          </span>

          <h2 className="mt-4 mb-6 text-4xl font-bold text-[#0b2230]">
            {data.title}
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-teal-600">
            {data.description}
          </p>

          {/* Bullet points */}
          {data.points && (
            <ul className="mt-6 space-y-4">
              {data.points.map((point: string, index: number) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-xl text-teal-600">✓</span>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1">
          <img
            src={challengeImg}
            alt="Challenge"
            className="mx-auto w-[80%] rounded-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Challenge;
