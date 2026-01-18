import ishaque from "../assets/team/ishaque-risan.jpeg";
import aswinK from "../assets/team/aswin-k.jpeg";
import aswinFlutter from "../assets/team/aswin-flutter.jpeg";
import rafsal from "../assets/team/rafsal.jpg";
import vivek from "../assets/team/vivek-ram.jpg";
import niju from "../assets/team/niju-sajeev.jpeg";
import mishab from "../assets/team/mishab.jpeg";
import adwaitha from "../assets/team/adwaitha.jpeg";
import anjali from "../assets/team/anjali.jpg";
import aswanth from "../assets/team/aswanth.jpg";

/* === TYPES === */
export interface TeamMember {
  name: string;
  role: string;
  image: string;
  linkedin: string;
}

/* === DATA === */
const TeamData: TeamMember[] = [
  {
    name: "Ishaque Risan P",
    role: "CEO and Founder",
    image: ishaque,
    linkedin: "#",
  },
  {
    name: "Aswin K",
    role: "CTO and Co-founder",
    image: aswinK,
    linkedin: "#",
  },
  {
    name: "Aswin K",
    role: "Flutter Developer",
    image: aswinFlutter,
    linkedin: "#",
  },
  {
    name: "Muhammed Rafsal N",
    role: "UI/UX Designer",
    image: rafsal,
    linkedin: "#",
  },
  {
    name: "Vivek Ram M J",
    role: "Marketing Manager",
    image: vivek,
    linkedin: "#",
  },
  {
    name: "Niju Sajeev",
    role: "Flutter Developer",
    image: niju,
    linkedin: "#",
  },
  {
    name: "Mishab",
    role: "Backend Developer",
    image: mishab,
    linkedin: "#",
  },
  {
    name: "Adwaitha Vijosh",
    role: "Junior Marketing Manager",
    image: adwaitha,
    linkedin: "#",
  },
  {
    name: "Anjali A B",
    role: "Fullstack Intern",
    image: anjali,
    linkedin: "#",
  },
  {
    name: "Aswanth C P",
    role: "Cyber Security Analyst",
    image: aswanth,
    linkedin: "#",
  },
];

export default TeamData;
