import React from "react";
import heroImage from "../assets/INFIN.png"; // ✅ Use hero.jpg as requested

const Why = () => {
  return (
    <section className="w-full bg-black pt-20 pb-28 px-6 mt-8" style={{backgroundColor: "#F5F2E9",color: "#4E4E4C"}}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Content - 60% */}
        <div className="md:w-3/5 w-full">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Why Choose INFINEZE?
          </h2>

          <p className="text-lg mb-4">
            INFINEZE: where conviction meets discipline. We invest capital with rigorous research, risk management, and high-conviction approaches aligned to your objectives.
            <br />
            <br />
            Select INFINEZE. Build your legacy.
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>✅ Equity & derivative strategies grounded in research.</li>
            <li>✅ Hedged, customized portfolio management.</li>
            <li>✅ Clear performance with tangible outcomes.</li>
            <li>✅ Synthesis of clever technology & human intuition.</li>
            <li>✅ Confidential, client-centric approach.</li>
            <li>✅ More than luck, your wealth deserves a strategy.</li>
          </ul>
        </div>

        {/* Right Image - 40% */}
        <div className="md:w-2/5 w-full flex justify-center">
          <img
            src={heroImage}
            alt="INFINEZE Visual"
            className="w-full max-w-md object-contain rounded-lg shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Why;