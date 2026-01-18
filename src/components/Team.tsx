import React from "react";
import { Link } from "react-router-dom";
import TeamCard from "./Team/TeamCard";
import teamData from "../Data/HomeData";

interface TeamMember {
  image: string;
  name: string;
  role: string;
  linkedin: string;
}

const Team: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      
      {/* Heading */}
      <h1 className="mb-12 text-4xl font-bold">
        Our Team
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Team Members */}
        {(teamData as TeamMember[]).map((member, index: number) => (
          <TeamCard key={index} {...member} />
        ))}

        {/* View All Team Card */}
        <Link
          to="/team"
          className="
            w-[260px] sm:w-[280px]
            bg-[#0f172a]
            rounded-3xl
            flex items-center justify-center
          "
        >
          <div className="flex items-center gap-4 font-medium text-white">
            
            {/* White circular arrow */}
            <div
              className="
                w-11 h-11
                bg-white
                rounded-full
                flex items-center justify-center
                transition-transform duration-1000
                hover:scale-125
              "
            >
              <img
                src="/images/team/arrow.svg"
                alt="Arrow"
                className="w-10 h-10"
              />
            </div>

            <span>View all Team</span>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default Team;
