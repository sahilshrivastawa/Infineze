import React from 'react';
import AboutBanner from '../assets/About.jpg'; // yeh image ka import

export default function About() {
  return (
    <div className="min-h-screen bg-[#F5F2E9] text-[#4F4F4D]">
      {/* Top Centered Title */}
      <header className="py-6 text-center text-3xl font-Extrabold tracking-wide mt-16">
        INFINEZE
      </header>

      {/* Full Width Banner Image */}
      <div>
        <img
          src={AboutBanner}
          alt="About"
          className="w-full object-cover"
          style={{ maxHeight: '400px' }}
        />
      </div>

      {/* Two Horizontal Containers for Vision and Mission */}
      <section className="max-w-8xl mx-auto px-6 md:flex gap-6 mt-10 mb-14">
        {/* Our Vision */}
        <div className="md:w-1/2 bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-3xl font-bold underline mb-4">Our Vision</h2>
          <p className="mb-4 text-lg">
            At INFINEZE, our vision is simple yet powerful: To become India's most trusted name in investment firm, built on logic, discipline, and transparency. We don’t just aim to beat benchmarks, We aim to build better lives through focused, risk-managed investment strategies. We're creating a future where:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-1 text-lg">
            <li>Clients have full control over their capital</li>
            <li>Every investment is backed by research, not hype</li>
            <li>Trust is earned, not marketed</li>
          </ul>
          <p>
            We envision INFINEZE as a brand that redefines how wealth is grown. With clarity. With courage. And with complete integrity.
          </p>
        </div>

        {/* Our Mission */}
        <div className="md:w-1/2 bg-white rounded-lg p-8 shadow-lg mt-8 md:mt-0">
          <h2 className="text-3xl font-bold underline mb-4">Our Mission</h2>
          <p className="mb-4 text-lg">
            At INFINEZE, our mission is to spark a financial revolution, Where clarity replaces confusion, Trust replaces fear, And real value replaces blind risk. We are here to change how India invests. No pooled funds, no manipulation, no false promises. We believe every investor deserves:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-1 text-lg">
            <li>Full control over their money</li>
            <li>Transparent strategies backed by logic</li>
            <li>Honest guidance with zero bias</li>
            <li>And the confidence to grow wealth with purpose</li>
          </ul>
          <p>
            We're not just building returns. We're building a system people can finally trust. One investor at a time. One powerful result at a time. INFiNEZE is here to lead this change, With integrity, with discipline, and with bold conviction.
          </p>
        </div>
      </section>

      {/* Full width Founder Message */}
      <section className="bg-[#4F4F4D] text-[#F5F2E9] py-10 px-6 max-w-7xl mx-auto rounded-lg shadow-lg mb-16">
        <h2 className="text-3xl font-bold underline mb-6 text-center">Founder's message</h2>
        <p className="mb-4 leading-loose text-lg">
          When I started INFiNEZE, I wasn’t chasing trends, I was chasing clarity in a market full of chaos. I saw too many investors being misled, False promises, hidden charges, pooled funds, and zero control. I knew there had to be a better way. A cleaner, transparent, and trust-driven model of managing money.
        </p>
        <p className="mb-4 leading-loose text-lg">
          <strong>INFINEZE</strong> was born from that fire, Not just as a business, but as a mission to bring integrity back to finance. Here, We don’t sell dreams. We take real positions, backed by data and conviction. We believe in full transparency — your funds stay in your account. This journey isn’t just about money, It’s about building something meaningful. For your future. For your family and for the legacy we all want to leave behind.
        </p>
        <p className="leading-loose text-lg">
          Welcome to INFINEZE, Where wealth meets wisdom. And growth is built on trust.<br />
          — [Adarsh Singh] <br />
          Founder, INFiNEZE
        </p>
      </section>
    </div>
  );
}