import React from "react";
import featureImage from "../assets/prespective.jpg"; // Replace with your image path

const Features = () => {
  return (
    <section className="w-full mt-10 mb-8" style={{ backgroundColor: "#4F4F4D" }}>

      <div className="flex flex-col md:flex-row w-full min-h-[500px]">

        {/* Left: Content */}
        <div className="w-full md:w-4/5 flex items-center justify-center px-4 sm:px-6 md:px-8 py-6 sm:py-8">
          <div className="max-w-full text-[#F5F2E9]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8 text-center">
              OUR PRESPECTIVE
            </h2>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-5 md:mb-6">
              At INFINEZE, we believe wealth is not made by money alone. It is built on trust, discipline and courage.
              <br />
              In a world full of noise, we bring clarity. While others follow the crowd, we stay focused on research.
              In times of market change, we don’t panic, we protect, adapt and lead.
              <br />
              We don’t just invest - we take full responsibility for your financial journey.
            </p>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-5 md:mb-6">
              Whether you’re growing capital, protecting assets or planning for the future, we make every plan match your
              personal risk level and long-term goals. We place investments carefully, watch the markets closely and keep
              funds flexible - always with honesty and clear communication.
            </p>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed">
              INFINEZE offers strong, well-researched strategies built on common sense, risk control, and integrity.
              No mutual funds. No hidden motives. Your money stays in your account and we grow it together with full transparency.
              <br />
              This is not just about investing. It’s about building something meaningful for your future, your family and your legacy.
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="w-full md:w-3/5 flex justify-center overflow-hidden">
          <img
            src={featureImage}
            alt="Feature"
            className="w-full h-56 xs:h-64 sm:h-80 md:h-[557px] object-cover rounded-md"
          />
        </div>

      </div>
    </section>
  );
};

export default Features;