import React from "react";

interface TeamCardProps {
  image: string;
  name: string;
  role: string;
  linkedin: string;
}

const TeamCard: React.FC<TeamCardProps> = ({
  image,
  name,
  role,
  linkedin,
}) => {
  return (
    <div className="w-[260px] sm:w-[280px] bg-white rounded-3xl shadow-sm overflow-hidden">
      
      <div className="h-[320px] overflow-hidden rounded-t-3xl group">
        <img
          src={image}
          alt={name}
          className="
            w-full h-full
            object-cover
            transition-transform duration-1000 ease-in-out
            group-hover:scale-110
          "
        />
      </div>

      <div className="relative p-4">
        <div className="bg-white rounded-2xl px-4 py-3 shadow-md flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm">
              {name}
            </h3>
            <p className="text-xs text-gray-600">
              {role}
            </p>
          </div>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn profile of ${name}`}
            className="bg-black text-white p-2 rounded-full"
          >
            in
          </a>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
