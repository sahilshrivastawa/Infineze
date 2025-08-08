// import React from 'react';
// import heroBanner from '../assets/hero.jpg'; // Ensure image is in src/assets/

// const HeroSection = () => {
//   return (
//     <section
//       className="relative bg-cover bg-center min-h-[90vh] flex items-center justify-center text-center px-4"
//       style={{
//         backgroundImage: `url(${heroBanner})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//       }}
//     >
//       {/* Optional subtle gradient for contrast at bottom */}
//       <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-20" />

//       <div className="relative z-10 text-white max-w-5xl mx-auto">
//         <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
//           Welcome To INFINEZE
//         </h1>
//         <p className="text-lg md:text-2xl font-medium mb-6 tracking-wider drop-shadow-md">
//           TRUST. GROW. SUCCESS.
//         </p>
//         <p className="text-sm md:text-base leading-relaxed max-w-3xl mx-auto drop-shadow-sm">
//           <span className="font-semibold">INFINEZE</span> is a modern investment firm focused on building trust, delivering consistent growth, and creating long-term value for our clients. We specialize in Equity, Derivatives, ETFs, and Bonds, providing personalized fund management and advisory solutions for your goals.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;

import React from "react";
import { motion } from "framer-motion";
import heroBanner from "../assets/sky.jpg";

import Features from "./Features";
import Slide from "./Slide";
import CTA from "./CTA";
import Why from "./Why";
import Testimonial from "./Testonomials";

const HeroSection = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center min-h-[120vh] flex items-center justify-center text-center px-4 transition-all duration-700"
        style={{
          backgroundImage: `url(${heroBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF00] to-[#00000033] opacity-20" />

        <div className="relative z-10 max-w-5xl mx-auto text-[#4E4E4C]">
          {/* Title */}
          <motion.h1
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1.2,
              ease: "easeInOut",
              delay: 0.2,
            }}
            className="text-4xl md:text-6xl font-extrabold mb-20 drop-shadow-lg"
          >
            Welcome To INFINEZE
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1.4,
              ease: "easeInOut",
              delay: 0.4,
            }}
            className="text-lg md:text-3xl font-medium mb-80 tracking-wider drop-shadow-md"
          >
            TRUST. GROW. SUCCESS.
          </motion.p>

          {/* Paragraph (scroll up into view) */}
          <motion.p
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1.2,
              ease: "easeInOut",
              delay: 0.1,
            }}
            viewport={{ once: true, amount: 0.7 }}
            className="text-sm md:text-base leading-relaxed max-w-3xl mx-auto drop-shadow-sm"
          >
            <span className="font-semibold">INFINEZE</span> is a modern investment firm focused on
            building trust, delivering consistent growth, and creating long-term value for our
            clients. We specialize in Equity, Derivatives, ETFs, and Bonds, providing personalized
            fund management and advisory solutions for your goals.
          </motion.p>
        </div>
      </section>

      {/* Rest of the Sections */}
      <Features />
      <Slide />
      <CTA />
      <Why />
      <Testimonial />
    </>
  );
};

export default HeroSection;