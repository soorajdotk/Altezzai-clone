import React from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Works from "../components/Works";
import Team from "../components/Team";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Works />
      <Team />
      <Contact />
    </>
  );
};

export default Home;
