import React from "react";

import ctaImage from "../assets/ct.jpg"; // Using hero.jpg as the image

const CTA = () => {
  return (
    <section className="w-full mt-10 bg-white">
      <div className="w-full flex flex-col md:flex-row min-h-[500px]">
        {/* Left: Image (40%) */}
        <div className="w-full md:w-2.5/5 h-64 md:h-auto">
          <img
            src={ctaImage}
            alt="Call to Action"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Content (60%) */}
        <div
          className="w-full md:w-2.5/5 flex items-center justify-center px-10 py-12"
          style={{ backgroundColor: "#4F4F4D", color: "#F5F2E9" }}
        >
          <div className="max-w-2xl text-center space-y-6 text-[#F5F2E9] text-xl md:text-2xl">
            <p>
              <strong>[Book Your Free Consultation]</strong> <br />
              Your goals deserve expert attention. Let’s plan your next move together.
            </p>

            <p>
              <strong>[Start Investing with INFINEZE]</strong> <br />
              Your capital. Your account. Our expertise. Let’s begin your growth journey today.
            </p>

            <p>
              <strong>[Talk to Our Team]</strong> <br />
              Clear your doubts, ask anything — we’re here to help.
            </p>

            <button className="mt-8 bg-[#007aff] text-[#F5F2E9] font-semibold py-3 px-6 rounded-lg hover:opacity-40 transition-all duration-300">
              Call us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;