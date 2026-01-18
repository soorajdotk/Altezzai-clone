import React from "react";
import { whyUsData , type WhyUsItem} from "../../../Data/cluesinsightData";
import WhyUsCard from "./WhyUsCard";

const WhyUs: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      {/* TITLE */}
      <h2 className="mb-16 text-center text-4xl font-bold text-[#0b2230]">
        Why Investigators Choose Cluesinsight
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Row 1 */}
        <WhyUsCard type="small" data={whyUsData[0] as WhyUsItem} />
        <WhyUsCard type="long-right" data={whyUsData[1] as WhyUsItem} />

        {/* Row 2 */}
        <WhyUsCard type="long-left" data={whyUsData[2] as WhyUsItem} />
        <WhyUsCard type="small" data={whyUsData[3] as WhyUsItem} />
      </div>
    </section>
  );
};

export default WhyUs;
