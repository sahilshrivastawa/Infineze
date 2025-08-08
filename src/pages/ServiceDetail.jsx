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
    title: "ETF & Bond Fund Management",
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
    title: "Equity & Derivatives Fund Management",
    image:Equity,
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
    title: "High Conviction & Hedged Trading Strategies",
    image:Hedged,
    description:
        "We execute high-conviction trades using backtested, data-driven strategies, confirmed by volume and price action. Combined with tight risk management and smart hedging, this strategy focuses on short-term profit while maintaining capital safety.",
    whatWeDo: [
      "Best Backtested Strategies: All trade setups are selected from strategies tested across years of market data, with strong win-rate and reward-to-risk ratios.",
      "Volume & Price Action Confirmation: Each trade is executed only after confirming strength and reliability through real-time volume and price movements.",
      "Options & Futures Hedge: We use protective options with futures, spreads, or combination setups to create defined-risk opportunities.",
      "Risk-Managed & Hedged: Positions are structured with clear risk parameters. Stop-losses, max drawdowns, and capital exposure are pre-decided.",
      "Monthly Tracking & Performance Reporting: You receive updates on trade outcomes, active positions, and strategy performance.",
    ],
    whoItsFor:[
      "Serious traders, HNWI investors, and short-term Investors who value capital protection with active growth.",
      "Investors looking for expert-managed tactical trading without handling positions themselves.",
    ]
  },
  {
    title: "Multi Asset Fund Management",
    image:Multi,
    description:
      'Diversified long-term investment plans across equity, debt, and derivatives tailored for goals and risk tolerance.',
      whatWeDo: [
        'Strategic Asset Allocation: Based on risk profile and goals, we divide your investment across high-quality equities, stable ETFs, fixed-income bonds, and hedged derivatives.',
        'Dynamic Portfolio Management: We rebalance your portfolio to respond to market changes, macro events, or life-stage shifts in your goals.',
        'Diversification for Risk Control: By not relying on a single market, your portfolio remains more stable and better positioned for consistent returns.',
        'Goal-Based Customisation: Whether you’re planning for retirement, wealth transfer, or a financial milestone, we build a custom allocation plan.',
        'Hedging for Risk Management: Derivative-based hedging protects the overall portfolio against sudden market downturns.',
        'Monthly Tracking & Performance Reporting: You get monthly reports showing your portfolio growth, changes, income generated, and rebalancing updates.'
      ],
      whoItsFor: [
        'HNWIs, Professionals, and Families who seek a long-term wealth management solution with built-in risk reduction.'
      ]
  },
  {
    title: "Capital Growth Plan",
    image: Capital,
    description:
      "Long-term investment approach focusing on wealth creation through equities and ETFs.",
    whatWeDo: [
      "High-Value Stock Selection: Focus on blue-chip, fundamentally strong, dividend-paying, and sector-leading stocks.",
      "ETF Allocation: Provide diversified exposure to indices and sectors via low-cost ETFs (like Nifty 50, Sensex, Banking, IT, etc.).",
      "Long-Term Holding Strategy: Compounding works best when not interrupted. We pick and hold top performers to build wealth over time.",
      "Risk-Adjusted Portfolio: We build your investment portfolio around what you want to achieve and the level of risk you’re comfortable with.",
      "Hedging for Risk Management: Strategic hedging helps protect from short-term volatility without disrupting the long-term plan.",
      "Monthly Tracking & Performance Reporting: See your wealth grow through simple, clear performance metrics updated every month."
    ],
    whoItsFor: [
      "New Investors, Professionals, or Families with 5+ year investment horizons.",
      "Anyone seeking capital growth with steady hands managing their funds.",
    ]
  },
  {
    title: "Smart Investment Plan",
    image:Smart,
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
      <div className="w-full mt-8 bg-white px-6 py-10">
        <h2 className="text-3xl font-bold text-red-600">Service Not Found</h2>
        <p className="text-gray-600 mt-4">Please check the service URL.</p>
      </div>
    );
  }

  return (
    <div className="w-full mt-8 bg-white px-6 py-10">
      <div className="flex flex-col items-center text-center">
        <img
          src={service.image}
          alt={service.title}
          className="h-80 w-80 object-contain mb-2"
        />
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {service.title}
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed max-w-3xl">
          {service.description}
        </p>
      </div>

      {/* What We Do Section */}
      {service.whatWeDo && (
        <div className="mt-12 max-w-full mx-auto bg-gray-500 shadow-md rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-left">
            What We Do
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            {service.whatWeDo.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Who It's For Section */}
      {service.whoItsFor && (
        <div className="mt-10 max-w-full mx-auto bg-gray-200 shadow-md rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-left">
            Who It's For
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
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