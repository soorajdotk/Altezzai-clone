import React from "react";
import WorkCard from "../components/Works/WorkCard";

/* === IMPORT IMAGES === */
// Era Creatio
import eraMain from "../assets/works/era-creatio/main.jpg";
import eraHover from "../assets/works/era-creatio/hover.jpg";

// Sree Narayana
import sreeMain from "../assets/works/sree-narayana-college/main.jpg";
import sreeHover from "../assets/works/sree-narayana-college/hover.jpg";

// Kannur University
import kannurMain from "../assets/works/kannur-university/main.jpg";
import kannurHover from "../assets/works/kannur-university/hover.jpg";

// Heritage World
import hertMain from "../assets/works/heritage-world/main.jpg";
import hertHover from "../assets/works/heritage-world/hover.jpg";

// Build Arch
import buildMain from "../assets/works/build-arch/main.jpg";
import buildHover from "../assets/works/build-arch/hover.jpg";

// Shamsul Huda
import shamMain from "../assets/works/shamsul-huda/main.jpg";
import shamHover from "../assets/works/shamsul-huda/hover.jpg";

// Open Science Press
import ospMain from "../assets/works/osp/main.jpg";
import ospHover from "../assets/works/osp/hover.jpg";

// Krishna Menon
import krishnaMain from "../assets/works/krishna-menon/main.png";
import krishnaHover from "../assets/works/krishna-menon/hover.png";

// Kadathanattankam
import kadaMain from "../assets/works/kadathanattankam/main.png";
import kadaHover from "../assets/works/kadathanattankam/hover.png";

// Ente Mahe
import maheMain from "../assets/works/ente-mahe/main.jpeg";
import maheHover from "../assets/works/ente-mahe/hover.jpeg";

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
  {
    title: "Kannur University Research Cell",
    description:
      "An application developed for Kannur University Research Cell to manage research-related processes including guidship, submissions, and academic workflows.",
    mainImage: kannurMain,
    hoverImage: kannurHover,
  },
  {
    title: "Heritage World",
    description:
      "A heritage monuments website designed to showcase historical places, cultural significance, and tourism-related information in an engaging digital format.",
    mainImage: hertMain,
    hoverImage: hertHover,
  },
  {
    title: "Build Arch Concepts",
    description:
      "A professional website developed for Build Arch Concepts, a construction company, highlighting services, projects, and company expertise.",
    mainImage: buildMain,
    hoverImage: buildHover,
  },
  {
    title: "Shamsul Huda Islamic Academy",
    description:
      "An ongoing project to develop a comprehensive School Management System including attendance, leave management, notifications, and academic records.",
    mainImage: shamMain,
    hoverImage: shamHover,
  },
  {
    title: "Open Science Press (OSP)",
    description:
      "A coming-soon platform designed to make scientific knowledge accessible and collaborative through digital publishing and open research sharing.",
    mainImage: ospMain,
    hoverImage: ospHover,
  },
  {
    title: "Krishna Menon Memorial Govt. Women’s College",
    description:
      "A digital solution successfully delivered for Krishna Menon Memorial Government Women’s College, Kannur, to support academic and administrative needs.",
    mainImage: krishnaMain,
    hoverImage: krishnaHover,
  },
  {
    title: "Kadathanattankam",
    description:
      "A cultural and historical portal developed to showcase the heritage, history, and stories of Kadathanadu region through rich digital content.",
    mainImage: kadaMain,
    hoverImage: kadaHover,
  },
  {
    title: "Ente Mahe",
    description:
      "A community-based project designed to support and promote local shops and businesses in the Mahe region through an online platform.",
    mainImage: maheMain,
    hoverImage: maheHover,
  },
];

/* === COMPONENT === */
const Works: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="mb-12 text-4xl font-bold">
        Our Works
      </h1>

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
    </section>
  );
};

export default Works;
