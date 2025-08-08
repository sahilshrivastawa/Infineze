import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import ETF from "../assets/ETF.png";
import Equity from "../assets/Equity.png";
import Hedged from "../assets/Hedged.png";
import Multi from "../assets/Multi.png";
import Capital from "../assets/Capital.png";
import Smart from "../assets/Smart.png";

const services = [
  {
    title: "ETF & Bond Fund Management",
    description:
      "We help individuals and businesses create a stable, low-risk income stream by professionally managing their investments in ETFs and Bonds.",
    image: ETF,
  },
  {
    title: "Equity & Derivatives Fund Management",
    description:
      "We grow your capital through actively managed investments in stocks and derivatives.",
    image: Equity,
  },
  {
    title: "High Conviction & Hedged Trading Strategies",
    description:
      "We execute high-conviction trades using backtested, data-driven strategies.",
    image:Hedged,
  },
  {
    title: "Multi Asset Fund Management",
    description:
      "We strategically manage your capital across multiple asset classes.",
    image:Multi,
  },
  {
    title: "Capital Growth Plan",
    description:
      "We build a stable and high-quality portfolio focused on capital appreciation.",
    image:Capital,
  },
  {
    title: "Smart Investment Plan",
    description:
      "We design a smart and balanced investment plan combining ETFs, Bonds, and Equity.",
    image:Smart,
  },
];

const Slide = () => {
  return (
    <section className="w-full bg-[#F5F2E9] py-12 mt-0 min-h-[550px]">
      {/* TOP HEADING */}
      <div className="w-full text-center mb-8">
        <h2 className="text-5xl font-bold text-[#4E4E4C]">Our Services</h2>
        <p className="text-[#4E4E4C] mt-2.5">
          Empowering your financial journey with curated offerings.
        </p>
      </div>

      {/* SLIDER CONTAINER */}
      <div className="relative max-w-6xl mx-auto bg-[#FFFFFF] rounded-xl py-14 px-2 min-h-[200px] flex items-center">
        {/* Navigation Arrows */}
        <div className="swiper-button-prev !text-[#4e4e4c] !left-0 -ml-6" />
        <div className="swiper-button-next !text-[#4e4e4c] !right-0 -mr-6" />

        {/* Swiper */}
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          autoplay={{ delay: 2500 }}
          speed={800}
          spaceBetween={30}
          loop={true}
          centeredSlides={true}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <Link to={`/services/${index}`}>
                <div className="bg-[#F5F2E9] w-[300px] h-[320px] mx-auto rounded-xl shadow-xl p-6 flex flex-col justify-start items-center border border-gray-200 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:translate-y-1 cursor-pointer">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-32 w-32 object-contain mb-4"
                  />
                  <h3 className="text-lg font-semibold text-[#4E4E4C] mb-2 text-center">
                    {service.title}
                  </h3>
                  <p className="text-[#4E4E4C] text-sm text-center leading-snug">
                    {service.description}
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Slide;