import React from "react";
import TeamCard from "../components/Team/TeamCard";
import teamData, { type TeamMember } from "../Data/TeamData";

const Team: React.FC = () => {
  // split data
  const firstMembers: TeamMember[] = teamData.slice(0, teamData.length - 2);
  const lastMembers: TeamMember[] = teamData.slice(-2);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      
      {/* Heading */}
      <h1 className="mb-12 text-4xl font-bold">
        Our Team
      </h1>

      {/* Main grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {firstMembers.map((member: TeamMember, index: number) => (
          <TeamCard key={index} {...member} />
        ))}
      </div>

      {/* Last row – perfectly centered */}
      <div className="mt-12 flex flex-wrap justify-center gap-10">
        {lastMembers.map((member: TeamMember, index: number) => (
          <TeamCard key={index} {...member} />
        ))}
      </div>
    </div>
  );
};

export default Team;
