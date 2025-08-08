import React from "react";
import ctaImage from "../assets/ct.jpg"; // Using hero.jpg as the image

const CTA = () => {
  return (
    <section className="w-full mt-8 bg-white">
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
        <div className="w-full md:w-2.5/5 flex items-center px-8 py-12" style={{ backgroundColor: "#4F4F4D" , color: "#F5F2E9" }}>
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to grow with INFINEZE?
            </h2>

            <div className="space-y-6 text-gray-300 text-lg md:text-xl">
              <p>
                ✅ <strong>Book Your Free Consultation</strong> <br />
                Your goals deserve expert attention. Let’s plan your next move together.
              </p>

              <p>
                📝 <strong>Start Investing with INFINEZE</strong> <br />
                Your capital. Your account. Our expertise. Let’s begin your growth journey today.
              </p>

              <p>
                📞 <strong>Talk to Our Team</strong> <br />
                Clear your doubts, ask anything — we’re here to help.
              </p>
            </div>

            <button className="mt-8 bg-[#F5F2E9] text-[#4F4F4D] font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition-all duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;