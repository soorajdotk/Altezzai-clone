import React from "react";
import About from "../../assets/About.png";
import AboutText from "./AboutText";

const AboutHero: React.FC = () => {
  return (
    <section className="w-full bg-white py-4">
      {/* HERO TITLE */}
      <div className="max-w-7xl mx-auto px-10 mb-2">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black text-center">
          About
        </h1>
        <p className="text-center text-base md:text-lg text-black mt-4 max-w-3xl mx-auto">
          Welcome to AltezzAi LLP, a startup incubated by Department of Information <br/>Technology, Kannur University
        </p>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-center px-6">
        
        {/* LEFT IMAGE + OVERLAY TEXT */}
        <div className="relative w-full md:w-1/2">

          {/* IMAGE WRAPPER */}
          <div className="relative">
            <img
              src={About}
              alt="About AltezzaAI"
              className=" object-cover relative z-10 w-full "
            />

            {/* TEXT OVERLAY ON IMAGE */}
            <h2 className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 md:top-8 md:left-8 md:right-8 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white z-20 leading-tight">
              Empowering<br/>
              Businesses with<br/>
              Innovative Digital<br/>
              Solution
            </h2>

            {/* BLACK SHADOW / LAYER */}
          <div className="absolute top-3 left-3 w-[96%] h-[94%] bg-black rounded-3xl"></div>
</div>
        </div>

        {/* RIGHT TEXT */}
        <div className="w-full md:w-1/2">
          <AboutText />
        </div>

      </div>
    </section>
  );
};

export default AboutHero;
