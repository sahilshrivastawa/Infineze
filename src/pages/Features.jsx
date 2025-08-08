// import React from "react";
// import FeatureImg from "../assets/hero.jpg"; // Ensure the image is placed in src/assets/

// const Features = () => {
//   return (
//     <div className="w-full bg-white py-16">
//       <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        
//         {/* Left: Content - 2/5 */}
//         <div className="w-full md:w-2/5">
//           <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Feature Topic</h2>
//           <p className="text-gray-600 text-lg">
//             Home - Brand Message 

// At INFINEZE, we believe wealth is not just built with money — it’s built with trust, discipline, and courage.

// In a world full of noise, we offer clarity.
// Where most chase the trend, we stay rooted in research.
// And when markets shake, we don’t panic — we hedge, we adapt, we lead.

// We don’t manage investments —
// We take responsibility for your financial journey.

// Whether you’re just starting or scaling your wealth, INFINEZE gives you high-conviction strategies, backed by logic, risk control, and integrity.
// No pooled funds. No hidden agendas. Your money stays in your account — and we grow it together, with full transparency.

// This isn’t just about investing.
// It’s about building something real — for your future, your family, and your legacy.

// INFINEZE
// Trust. Growth. Success.
//           </p>
//         </div>

//         {/* Right: Image - 3/5 */}
//         <div className="w-full md:w-4/5">
//           <img
//             src={FeatureImg}
//             alt="Feature"
//             className="w-full h-auto object-cover rounded-lg shadow-md"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Features;


import React from "react";
import featureImage from "../assets/prespective.jpg"; // Replace with your image path

const Features = () => {
  return (
    <section className="w-full mt-8 mb-8" style={{ backgroundColor: "#4F4F4D" }}>
      <div className="flex flex-col md:flex-row w-full min-h-[500px]">
        {/* Left: Content */}
        <div className="w-full md:w-4/5 flex items-center justify-center px-8 py-8">
          <div className="max-w-md text-[#F5F2E9]">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              OUR PRESPECTIVE
            </h2>
            <p className="text-base md:text-lg leading-relaxed">
              Home - Brand Message

At INFINEZE, we believe wealth is not just built with money — it is built with trust, discipline, and courage.

In a world full of noise, we offer clarity.
Where most chase the trend, we stay rooted in research.
And when markets shake, we do not panic — we hedge, we adapt, we lead.

We do not manage investments —
We take responsibility for your financial journey.

Whether you are just starting or scaling your wealth, INFINEZE gives you high-conviction strategies, backed by logic, risk control, and integrity.
No pooled funds. No hidden agendas. Your money stays in your account — and we grow it together, with full transparency.

This is not just about investing.
It is about building something real — for your future, your family, and your legacy.

INFINEZE
Trust. Growth. Success.
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="w-full md:w-3/5">
          <img
            src={featureImage}
            alt="Feature"
            className="w-full h-[400px] md:h-[557px] object-cover object center"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;