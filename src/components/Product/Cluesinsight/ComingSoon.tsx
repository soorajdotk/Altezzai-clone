import React from "react";

interface ComingSoonProps {
  title?: string;
}

const ComingSoon: React.FC<ComingSoonProps> = ({
  title = "Coming Soon...",
}) => {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-white">
      <h1 className="text-5xl font-bold text-black">
        {title}
      </h1>
    </section>
  );
};

export default ComingSoon;
