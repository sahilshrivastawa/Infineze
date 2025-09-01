import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination"; // Pagination styles

const testimonials = [
  {
    name: "Chris Martinez",
    role: "CTO, SecureNet",
    initials: "CM",
    feedback:
      "The technical skill and problem-solving abilities of the team are top-notch. They delivered a robust and scalable solution that integrates perfectly with our systems.",
  },
  {
    name: "Aisha Kapoor",
    role: "Founder, FinEdge",
    initials: "AK",
    feedback:
      "Infineze transformed our digital presence. Their work exceeded our expectations in both design and performance.",
  },
  {
    name: "Liam O’Connor",
    role: "VP, MarketSync",
    initials: "LO",
    feedback:
      "Highly professional and timely delivery. They truly understand client needs and deliver tailored solutions.",
  },
  {
    name: "Sanya Rao",
    role: "Director, NextGen AI",
    initials: "SR",
    feedback:
      "Their understanding of AI and design helped us launch a visually appealing, smart product. Excellent team!",
  },
  {
    name: "David Lin",
    role: "Head of Ops, TechSphere",
    initials: "DL",
    feedback:
      "We needed rapid development and Infineze delivered with speed and quality. Truly reliable.",
  },
];

const Testimonial = () => {
  return (
    <section
      className="w-full py-10 px-4 mt-10 mb-10"
      style={{ backgroundColor: "#F5F2E9", color: "#4F4F4D" }}
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">What Our Clients Say</h2>
        <p className="text-lg mt-3">Read the success stories from our valued customers.</p>
      </div>

      {/* Swiper Carousel */}
      <div className="max-w-4xl mx-auto">
        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          navigation
          autoplay={{ delay: 3000 }}
          loop={true}
          pagination={{ clickable: true }}
          slidesPerView={1}
          className="w-full"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div
                className="p-10 md:p-16 flex flex-col items-center justify-center text-center"
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#4E4E4C",
                  minHeight: "520px",
                  fontFamily: "Open Sans", // Apply Open Sans font
                  boxSizing: "border-box",
                  transition: "none",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                }}
              >
                <div className="w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center text-2xl font-bold mb-6">
                  {t.initials}
                </div>

                <p className="text-xl md:text-2xl italic mb-8 max-w-3xl leading-relaxed">
                  “{t.feedback}”
                </p>

                <div>
                  <h4 className="text-2xl font-semibold">{t.name}</h4>
                  <p className="text-base">{t.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonial;
