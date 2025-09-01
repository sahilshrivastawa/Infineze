import React from 'react';
import { Link } from 'react-router-dom';

// Har service ka logo import
import ETF from '../assets/ETF.png';
import Equity from '../assets/Equity.png'; // Replace with your actual path
import Hedged from '../assets/Hedged.png'; // Replace with your actual path
import Multi from '../assets/Multi.png'; // Replace with your actual path
import Capital from '../assets/Capital.png'; // Replace with your actual path
import Smart from '../assets/Smart.png'; // Replace with your actual path

const services = [
  { title: "ETF & Bond Model", logo: ETF, desc: "Diversify investments with ETFs and secure bonds." },
  { title: "Equity & Derivatives Model", logo: Equity, desc: "Trade equities and derivatives with precision." },
  { title: "High Conviction & Hedged Trading Model", logo: Hedged, desc: "Balanced high-reward and low-risk trades." },
  { title: "Multi Asset Model", logo: Multi, desc: "Portfolio spread across multiple asset classes." },
  { title: "Capital Growth Model", logo: Capital, desc: "Focused on long-term capital appreciation." },
  { title: "Smart Investment Model", logo: Smart, desc: "AI-driven smart portfolio decisions." },
];

export default function Service() {
  return (
    <div
      className="pt-24 px-6 w-full min-h-screen"
      style={{ backgroundColor: '#4F4F4D', color: '#4F4F4D' }}
    >
      <h1
        className="text-4xl font-bold mb-12 text-center tracking-wide"
        style={{ color: '#F5F2E9' }}
      >
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <Link
            key={index}
            to={`/services/${index}`}
            className="
              p-8 rounded-2xl shadow-lg
              transform transition-all duration-300
              flex flex-col items-center text-center
              bg-[#F5F2E9] border border-white/20
              hover:scale-105 hover:shadow-2xl hover:border-[#007aff]
            "
          >
            <div className="mb-4 p-3 rounded-full shadow-md bg-[#F5F2E9]">
              <img src={service.logo} alt={service.title} className="w-12 h-12 object-contain" />
            </div>
            <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
            <p className="text-sm opacity-80">{service.desc}</p>
            <span className="mt-4 text-sm font-medium text-[#007aff]">
              Read More →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}