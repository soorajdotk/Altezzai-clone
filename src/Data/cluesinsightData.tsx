import speedImg from "../assets/products/cluesinsight/why-us/speed.png";
import userImg from "../assets/products/cluesinsight/why-us/user-friendly.jpeg";
import insightImg from "../assets/products/cluesinsight/why-us/insights.jpeg";
import scaleImg from "../assets/products/cluesinsight/why-us/scalability.png";

/* === TYPES === */
export interface WhyUsItem {
  title: string;
  description: string;
  image: string;
}

export interface ChallengeData {
  title: string;
  description: string;
}

/* === DATA === */
export const whyUsData: WhyUsItem[] = [
  {
    title: "Speed and Efficiency",
    description: "Drastically reduces analysis time from hours to minutes.",
    image: speedImg,
  },
  {
    title: "User-Friendly",
    description: "No need for technical or programming expertise.",
    image: userImg,
  },
  {
    title: "Comprehensive Insights",
    description: "Uncover hidden patterns and connections.",
    image: insightImg,
  },
  {
    title: "Scalability",
    description: "Analyze large volumes of data with ease.",
    image: scaleImg,
  },
];

export const challengeData: ChallengeData = {
  title: "Cluesinsight is Simplifying CDR/IPDR Analysis",
  description:
    "Investigative agencies often struggle with handling vast amounts of Call Detail Records (CDRs), with manual analysis being time-consuming and prone to errors. With the rise of mobile phone usage, the volume of data has increased exponentially, making traditional analysis methods obsolete.",
};
