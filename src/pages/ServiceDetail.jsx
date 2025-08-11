import React from "react";
import EquityImg from "../assets/Equity.png"; // path adjust karo based on file location

const HalfPageWithNestedContainer = () => {
  return (
    <div className="min-h-[1400px] w-full bg-[#F5F2E9] flex flex-col items-center pt-40 gap-10">
      
      {/* First Container */}
      <div className="w-9/12 h-[400px] bg-[#FFFFFF] rounded-2xl p-24 flex">
        
        {/* Left side - Image */}
        <div className="w-1/2 h-full">
          <img 
            src={EquityImg} 
            alt="Equity" 
            className="w-64 h-64 -mt-4 object-cover rounded-lg" 
          />
        </div>

        {/* Right side - Content */}
        <div className="w-1/2 h-full flex justify-center items-center p-8">
          <p className="text-lg font-semibold text-[#4F4F4D]">
            Equity & Derivatives Fund Management
We grow your capital through actively managed investments in stocks and derivatives. With a research-driven strategy and strict risk controls, we aim to generate consistent growth while managing market volatility.
          </p>
        </div>

      </div>

      {/* Second Container */}
      <div className="w-2/4 h-[400px] bg-[#FFFFFF] rounded-2xl p-10">
      What We Do
Active Equity Selection: We build a portfolio of quality stocks across large-cap, mid-cap, and growth sectors, using both fundamental and technical research.
Strategic Derivatives Usage: We use futures and options not for speculation but for strategic positioning and hedging to protect the capital and enhance returns.
Research-Driven Decisions: All investment moves are based on technical indicators, quantitative models, and macroeconomic analysis.
Strict Risk Controls: With stop-losses, position sizing, and diversification, we protect your capital in volatile markets.
Hedging for Risk Management: We implement options and derivative-based hedging strategies to mitigate losses during drawdowns or market corrections.
Monthly Tracking & Performance Reporting: Detailed monthly reports include trade summaries, gain/loss statements, and strategic adjustments
      </div>

      {/* Third Container */}
      <div className="w-2/4 h-[400px] bg-[#FFFFFF] rounded-2xl p-10">
      Who It's For:
Experienced investors, HNWIs, and Professionals seeking higher returns from market opportunities with expert oversight.
      </div>

    </div>
  );
};

export default HalfPageWithNestedContainer;
