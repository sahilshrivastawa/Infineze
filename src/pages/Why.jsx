import React from "react";

import heroImage from "../assets/black.png"; // ✅ Use hero.jpg as requested

const Why = () => {
  return (
    <section
      className="w-full bg-[#F5F2E9] pt-10 sm:pt-16 md:pt-20 pb-10 sm:pb-16 md:pb-20 px-2 xs:px-4 sm:px-6 mt-10 sm:mt-10 text-[#4E4E4C]"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-10">
        {/* Left Content - 60% */}
        <div className="md:w-3/5 w-full md:-ml-16 -ml-0">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#4E4E4C]">
            Why Choose INFINEZE
          </h2>

          <p className="text-lg mb-4 leading-relaxed">
            INFINEZE: where discipline meets conviction. We invest capital with research-driven rigor, risk management, and high-conviction strategies that are designed to meet your goals.
            <br />
            <br />
            Choose INFINEZE. Create your legacy.
          </p>

          <ul className="list-disc list-inside space-y-0.5  text-lg leading-relaxed">
            <li>Research-driven equity & derivative strategies.</li>
            <li>Customized, hedged portfolio management.</li>
            <li>Transparency of performance with real results.</li>
            <li>Combinations of smart technology & human insight.</li>
            <li>Confidential, client-focused approach.</li>
            <li>Better than chance, your wealth is worth a strategy.</li>
          </ul>
        </div>

        {/* Right Image - 40% */}
        <div className="md:w-2/5 w-full flex justify-center mt-8 md:mt-0">
          <img
            src={heroImage}
            alt="INFINEZE Visual"
            className="w-4/5 xs:w-3/4 sm:w-2/3 md:w-full max-w-xs sm:max-w-md object-contain rounded-lg shadow-xl ml-0 md:ml-auto md:translate-x-24"
          />
        </div>
      </div>
    </section>
  );
};

export default Why;