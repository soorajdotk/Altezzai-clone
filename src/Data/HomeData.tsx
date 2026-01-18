import ishaque from "../assets/team/ishaque-risan.jpeg";
import aswinK from "../assets/team/aswin-k.jpeg";
import aswinFlutter from "../assets/team/aswin-flutter.jpeg";

/* === TYPES === */
export interface TeamMember {
  name: string;
  role: string;
  image: string;
  linkedin: string;
}

/* === DATA === */
const teamData: TeamMember[] = [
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
];

export default teamData;
