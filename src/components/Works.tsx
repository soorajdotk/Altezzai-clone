import React from "react";
import { Link } from "react-router-dom";
import WorkCard from "./WorkCard";

/* === IMPORT IMAGES === */
// Era Creatio
import eraMain from "../assets/works/era-creatio/main.jpg";
import eraHover from "../assets/works/era-creatio/hover.jpg";

// Sree Narayana College
import sreeMain from "../assets/works/sree-narayana-college/main.jpg";
import sreeHover from "../assets/works/sree-narayana-college/hover.jpg";

/* === TYPES === */
interface WorkItem {
  title: string;
  description: string;
  mainImage: string;
  hoverImage: string;
}

/* === DATA === */
const worksData: WorkItem[] = [
  {
    title: "Era Creatio Developers",
    description:
      "An innovative and user-friendly website developed for a dynamic construction company.",
    mainImage: eraMain,
    hoverImage: eraHover,
  },
  {
    title: "Sree Narayana College",
    description:
      "A comprehensive website developed for Sree Narayana College, Vatakara, featuring institutional information, academic programs, news updates, and administrative details.",
    mainImage: sreeMain,
    hoverImage: sreeHover,
  },
];

/* === COMPONENT === */
const Works: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="mb-12 text-4xl font-bold">Our Works</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {worksData.map((work: WorkItem, index: number) => (
          <WorkCard
            key={index}
            title={work.title}
            description={work.description}
            mainImage={work.mainImage}
            hoverImage={work.hoverImage}
          />
        ))}
      </div>

      {/* View More Button */}
      <div className="mt-12 flex justify-center">
        <Link
          to="/works"
          className="
            bg-black text-white
            px-8 py-3 rounded-full
            transition-transform duration-300 ease-out
            hover:scale-105 hover:bg-gray-800
          "
        >
          View More ↗
        </Link>
      </div>
    </section>
  );
};

export default Works;
