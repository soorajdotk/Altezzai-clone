import React from "react";

const About: React.FC = () => {
  return (
    <main className="relative w-full overflow-hidden bg-white">

      {/* Decorative Line */}
      <img
        src="/images/about/about-line.webp"
        alt="Decorative line"
        className="pointer-events-none absolute -top-[50px] left-64 w-[200px]"
      />

      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-20 text-center">
        <h1 className="mb-6 text-5xl font-bold">
          About
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-gray-600">
          Welcome to AltezzAi LLP, a startup incubated by Department of
          Information Technology, Kannur University
        </p>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 items-start gap-16 px-6 pb-24 md:grid-cols-2">

        {/* Left Image */}
        <div className="relative">
          <img
            src="/images/about/about-hero.jpg"
            alt="About AltezzAi"
            className="w-full rounded-3xl object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="space-y-6 leading-relaxed text-gray-700">
          <p>
            Welcome to AltezzAi, a dynamic startup rooted in the vibrant
            ecosystem of the Kannur University Incubation Center.
            Supported by esteemed faculty members, we are dedicated to
            crafting innovative solutions that empower businesses to
            thrive in the digital landscape.
          </p>

          <p>
            At AltezzAi, we specialize in providing service-driven technology
            solutions tailored to meet the unique needs of our clients.
            Our expertise spans across web development, mobile app
            development, and desktop software development. We build
            responsive, user-friendly websites that enhance your online
            presence, create intuitive and engaging mobile applications
            for both iOS and Android platforms, and develop robust desktop
            applications that streamline your business processes.
          </p>

          <p>
            Whether you're a budding entrepreneur or an established
            enterprise, our team is committed to understanding your vision
            and transforming it into reality. We leverage cutting-edge
            technology to develop innovative solutions that keep you ahead
            of the competition, and our tailored approach ensures that our
            solutions meet your specific needs and objectives.
          </p>

          <p>
            Join us on this exciting journey as we create digital solutions
            that empower businesses to thrive. At AltezzAi, we are not just
            building technology; we are shaping the future. Ready to take
            your business to the next level? Contact us today to learn how
            AltezzAi can help you achieve your goals.
          </p>
        </div>

      </section>
    </main>
  );
};

export default About;
