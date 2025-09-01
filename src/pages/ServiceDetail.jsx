import React from "react";
import { useParams } from "react-router-dom";
import ETF from "../assets/ETF.png";
import Equity from "../assets/Equity.png";
import Hedged from "../assets/Hedged.png";
import Multi from "../assets/Multi.png";
import Capital from "../assets/Capital.png";
import Smart from "../assets/Smart.png";

const services = [
  {
    title: "ETF & Bond Model",
    image: ETF,
    description:
      "We help individuals and businesses create a stable, low-risk income stream by professionally managing their investments in Exchange-Traded Funds (ETFs) and Bonds. Our focus is on preserving capital while generating consistent passive returns ideal for those who want to grow wealth with minimal risk exposure.",
    whatWeDo: [
      "Bond Selection (Govt. & Corporate): We choose a mix of high-quality government and corporate bonds based on safety, yield, credit ratings, and maturity duration. This provides predictable interest income and capital preservation.",
      "ETF Investment (Index & Sectoral): We invest in low-cost ETFs tracking broad-market indices (like Nifty, Sensex) or key sectors (like Banking, Pharma, etc.) to offer market-linked passive growth.",
      "Risk & Goal-Based Allocation: Every client’s portfolio is customised based on their time horizon, financial goals, and risk appetite.",
      "Hedging for Risk Management: We hedge positions wherever necessary using derivatives or asset reallocation to minimise downside and preserve capital.",
      "Monthly Tracking & Performance Reporting: Clients receive detailed reports on returns, interest earned, asset-wise performance, and strategy updates.",
    ],
    whoItsFor: [
      "Retirees, working professionals, conservative investors, or families looking for capital preservation and income.",
      "Individuals with idle capital who want returns without high risk or active management.",
    ],
  },
  {
    title: "Equity & Derivatives Model",
    image: Equity,
    description:
      "We grow your capital through actively managed investments in stocks and derivatives. With a research-driven strategy and strict risk controls, we aim to generate consistent growth while managing market volatility.",
    whatWeDo: [
      "Active Equity Selection: We build a portfolio of quality stocks across large-cap, mid-cap, and growth sectors, using both fundamental and technical research.",
      "Strategic Derivatives Usage: We use futures and options not for speculation but for strategic positioning and hedging to protect the capital and enhance returns.",
      "Research-Driven Decisions: All investment moves are based on technical indicators, quantitative models, and macroeconomic analysis.",
      "Strict Risk Controls: With stop-losses, position sizing, and diversification, we protect your capital in volatile markets.",
      "Hedging for Risk Management: We implement options and derivative-based hedging strategies to mitigate losses during drawdowns or market corrections.",
      "Monthly Tracking & Performance Reporting: Detailed monthly reports include trade summaries, gain/loss statements, and strategic adjustments.",
    ],
    whoItsFor: [
      "Experienced investors, HNWIs, and Professionals seeking higher returns from market opportunities with expert oversight.",
    ],
  },
  {
    title: "High Conviction & Hedged Trading Model",
    image: Hedged,
    description:
      "We execute high-conviction trades using backtested, data-driven strategies, confirmed by volume and price action. Combined with tight risk management and smart hedging, this strategy focuses on short-term profit while maintaining capital safety.",
    whatWeDo: [
      "Best Backtested Strategies: All trade setups are selected from strategies tested across years of market data, with strong win-rate and reward-to-risk ratios.",
      "Volume & Price Action Confirmation: Each trade is executed only after confirming strength and reliability through real-time volume and price movements.",
      "Options & Futures Hedge: We use protective options with futures, spreads, or combination setups to create defined-risk opportunities.",
      "Risk-Managed & Hedged: Positions are structured with clear risk parameters. Stop-losses, max drawdowns, and capital exposure are pre-decided.",
      "Monthly Tracking & Performance Reporting: You receive updates on trade outcomes, active positions, and strategy performance.",
    ],
    whoItsFor: [
      "Serious traders, HNWI investors, and short-term Investors who value capital protection with active growth.",
      "Investors looking for expert-managed tactical trading without handling positions themselves.",
    ],
  },
  {
    title: "Multi Asset Model",
    image: Multi,
    description:
      "We strategically manage your capital across multiple asset classes including equity, derivatives, ETFs, and bonds to build a balanced, growth-oriented portfolio. Our approach reduces risk and enhances long-term performance through smart diversification and active fund management.",
    whatWeDo: [
      "Strategic Asset Allocation: Based on risk profile and goals, we divide your investment across high-quality equities, stable ETFs, fixed-income bonds, and hedged derivatives.",
      "Dynamic Portfolio Management: We rebalance your portfolio to respond to market changes, macro events, or life-stage shifts in your goals.",
      "Diversification for Risk Control: By not relying on a single market, your portfolio remains more stable and better positioned for consistent returns.",
      "Goal-Based Customisation: Whether you’re planning for retirement, wealth transfer, or a financial milestone, we build a custom allocation plan.",
      "Hedging for Risk Management: Derivative-based hedging protects the overall portfolio against sudden market downturns.",
      "Monthly Tracking & Performance Reporting: You get monthly reports showing your portfolio growth, changes, income generated, and rebalancing updates.",
    ],
    whoItsFor: [
      "HNWIs, Professionals, and Families who seek a long-term wealth management solution with built-in risk reduction.",
    ],
  },
  {
    title: "Capital Growth Model",
    image: Capital,
    description:
      "We build a stable and high-quality portfolio focused on capital appreciation using a mix of exchange-traded funds (ETFs) and high-performing stocks. This plan is ideal for Long-term Investors who want growth through strong market assets without frequent trading.",
    whatWeDo: [
      "High-Value Stock Selection: Focus on blue-chip, fundamentally strong, dividend-paying, and sector-leading stocks.",
      "ETF Allocation: Provide diversified exposure to indices and sectors via low-cost ETFs (like Nifty 50, Sensex, Banking, IT, etc.).",
      "Long-Term Holding Strategy: Compounding works best when not interrupted. We pick and hold top performers to build wealth over time.",
      "Risk-Adjusted Portfolio: We build your investment portfolio around what you want to achieve and the level of risk you’re comfortable with.",
      "Hedging for Risk Management: Strategic hedging helps protect from short-term volatility without disrupting the long-term plan.",
      "Monthly Tracking & Performance Reporting: See your wealth grow through simple, clear performance metrics updated every month.",
    ],
    whoItsFor: [
      "New Investors, Professionals, or Families with 5+ year investment horizons.",
      "Anyone seeking capital growth with steady hands managing their funds.",
    ],
  },
  {
    title: "Smart Investment Model",
    image: Smart,
    description:
      "We design a smart and balanced investment plan combining the best of ETFs, Bonds, and Equity to deliver steady returns and long-term wealth growth. Perfect for those who want simplicity, structure and peace of mind.",
    whatWeDo: [
      "ETF Exposure: Gain passive index-linked growth using index and sectoral ETFs.",
      "Bonds for Stability: Invest in safe, interest-bearing government and top-rated corporate bonds to ensure capital preservation.",
      "Equity Allocation: Add hand-picked stocks with strong potential for long-term appreciation.",
      "Risk-Based Custom Allocation: Each portfolio is uniquely created based on the investor's risk tolerance, time horizon and income needs.",
      "Hedging for Risk Management: We integrate derivatives and rebalancing tactics to defend against market corrections.",
      "Monthly Tracking & Performance Reporting: Clients receive complete portfolio reports showing asset-wise performance, gains, income, and suggestions.",
    ],
    whoItsFor: [
      "Families, Retirees, and Salaried Investors looking for a safe and structured investment plan.",
      "Ideal for new investors who want expert-managed exposure across asset classes.",
      "Managed by INFINEZE",
    ],
  },
];

const ServiceDetail = () => {
  const { id } = useParams();
  const index = parseInt(id);
  const service = services[index];

  if (!service) {
    return (
      <div className="max-w-4xl mt-8 bg-[#F5F2E9] px-4 sm:px-6 py-8 sm:py-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-red-600">
          Service Not Found
        </h2>
        <p className="text-gray-600 mt-4 text-base sm:text-lg">
          Please check the service URL.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full mt-14 bg-[#F5F2E9] px-2 xs:px-4 sm:px-6 md:px-8 py-6 sm:py-10">
      {/* Page Title */}
      <h1 className="text-center text-2xl xs:text-3xl sm:text-4xl font-bold text-[#4F4F4D] mb-0 sm:mb-0">
        Our Services
      </h1>
      <h6 className="text-center text-base mb-2 text-[#4F4F4D]">
        Empowering your financial journey with specialised selections
      </h6>

      {/* Image + Text inside the same container */}
      <div className="bg-[#FFFFFF] shadow-md rounded-xl p-3 xs:p-4 sm:p-10 flex flex-col md:flex-row gap-4 sm:gap-8 items-center md:items-start max-w-7xl mx-auto">
        <div className="bg-[#F5F2E9] rounded-xl p-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-20 border border-transparent transition-all">
  {/* Image Section */}
  <div className="flex justify-center items-start md:w-1/2 -mt-4 -ml-4">
    <img
      src={service.image}
      alt={service.title}
      className="h-72 w-72 object-contain mb-6 "
    />
  </div>

  {/* Text Section */}
  <div className="md:w-1/2 text-center md:text-left flex flex-col justify-start items-center md:items-start -mt-4">
    <h1 className="text-4xl sm:text-4xl font-bold text-[#4F4F4D] mb-16">
      {service.title}
    </h1>
    <p className="text-[#4F4F4D] text-base sm:text-lg leading-relaxed">
      {service.description}
    </p>
  </div>
</div>
      </div>

      {/* What We Do Section */}
      {service.whatWeDo && (
        <div className="mt-8 sm:mt-12 max-w-7xl mx-auto bg-[#4F4F4D] shadow-md rounded-xl p-3 xs:p-4 sm:p-6">
          <h2 className="text-base xs:text-lg sm:text-2xl font-semibold text-[#F5F2E9] mb-2 xs:mb-4 text-left">
            What We Do
          </h2>
          <ul className="list-disc list-inside text-[#F5F2E9] space-y-2 text-sm xs:text-base sm:text-lg">
            {service.whatWeDo.map((point, i) => {
              const [topic, ...rest] = point.split(":");
              return (
                <li key={i}>
                  <span style={{ color: "#F5F2E9", fontWeight:"Bolder" }}>
                    {topic}:
                  </span>
                  {rest.join(":")}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Who It's For Section */}
      {service.whoItsFor && (
        <div className="mt-8 sm:mt-10 max-w-7xl mx-auto bg-[#4F4F4D] shadow-md rounded-xl p-3 xs:p-4 sm:p-6">
          <h2 className="text-base xs:text-lg sm:text-2xl font-semibold text-[#F5F2E9] mb-2 xs:mb-4 text-left">
            Who It's For
          </h2>
          <ul className="list-disc list-inside text-[#F5F2E9] space-y-2 text-sm xs:text-base sm:text-lg">
            {service.whoItsFor.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ServiceDetail;