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
        className="relative bg-cover bg-center min-h-[80vh] md:min-h-[120vh] flex flex-col justify-center text-center px-1 xs:px-2 sm:px-4 lg:px-8 transition-all duration-700"
        style={{
          backgroundImage: `url(${heroBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF00] to-[#00000033] opacity-20" />

        <div
          className="relative z-10 w-full max-w-full sm:max-w-5xl mx-auto text-[#4E4E4C] flex flex-col min-h-[70vh] xs:min-h-[80vh] md:min-h-[120vh] pt-10 xs:pt-14 sm:pt-20 md:pt-32 pb-8 xs:pb-12 sm:pb-20 md:pb-32 px-1 xs:px-2 sm:px-4 lg:px-8"
        >
          {/* Title + Subtitle wrapper with adjusted margin top */}
          <div className="mt-10 xs:mt-16 sm:mt-20 md:mt-20 flex flex-col items-center w-full">
            <motion.h1
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1.2,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="w-full text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-2 md:mb-4 drop-shadow-lg"
            >
              Welcome To INFINEZE
            </motion.h1>

            <motion.p
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1.4,
                ease: "easeInOut",
                delay: 0.4,
              }}
              className="w-full text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium mb-4 md:mb-8 tracking-wider drop-shadow-md"
            >
              TRUST. GROW. SUCCESS.
            </motion.p>
          </div>

          {/* Paragraph near bottom */}
          <motion.p
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1.2,
              ease: "easeInOut",
              delay: 0.1,
            }}
            viewport={{ once: true, amount: 0.7 }}
            className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed w-full max-w-full sm:max-w-3xl mt-auto mx-auto drop-shadow-sm px-1 xs:px-2 sm:px-0"
            style={{
              maxWidth: "720px",
            }}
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