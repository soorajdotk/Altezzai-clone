import React from "react";

interface WorkCardProps {
  title: string;
  description: string;
  mainImage: string;
  hoverImage: string;
}

const WorkCard: React.FC<WorkCardProps> = ({
  title,
  description,
  mainImage,
  hoverImage,
}) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm transition hover:shadow-md">
      
      {/* IMAGE CONTAINER */}
      <div className="relative h-[400px] overflow-hidden rounded-xl bg-gray-100">
        
        {/* MAIN IMAGE */}
        <img
          src={mainImage}
          alt={title}
          className="
            absolute inset-0 m-auto
            w-[60%] h-[70%]
            object-cover rounded-lg
            z-20
            transition-transform duration-500 ease-out
            hover:scale-105
          "
        />

        {/* HOVER IMAGE (behind & offset) */}
        <img
          src={hoverImage}
          alt={`${title} preview`}
          className="
            absolute inset-0 m-auto
            w-[60%] h-[70%]
            object-cover rounded-lg
            translate-x-10 translate-y-10
            z-10
            transition-all duration-500 ease-out
            hover:z-30 hover:scale-105
          "
        />
      </div>

      {/* TEXT */}
      <h3 className="mt-8 text-xl font-semibold">
        {title}
      </h3>
      <p className="mt-3 leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
};

export default WorkCard;
