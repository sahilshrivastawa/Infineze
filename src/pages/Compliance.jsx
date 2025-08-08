import React from 'react';

const Compliance = () => {
  return (
    <div
      className="min-h-screen mt-8 pt-24 pb-12 px-4"
      style={{
        background: 'linear-gradient(to right, #F5F2E9, #4F4F4D)',
        color: '#4E4E4C',
      }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">🛡️ Compliance Policy</h1>
        <p className="text-sm text-center mb-10">Infineze.com | Effective Date: [Insert Date]</p>

        <p className="mb-6">
          At Infineze, we are committed to operating with transparency, ethical integrity, and regulatory awareness
          in every aspect of our services. This Compliance Policy outlines the principles, practices, and controls
          we follow to ensure lawful and responsible conduct, especially in the context of financial markets and
          regulatory oversight.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">1. Regulatory Status</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Infineze is not currently registered with SEBI (Securities and Exchange Board of India).</li>
            <li>We are actively pursuing registration as a SEBI Registered Investment Adviser (RIA) and Portfolio Management Services (PMS) provider.</li>
            <li>
              Until such registrations are formally granted:
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>We provide only educational content, research-based insights, and market commentary.</li>
                <li>We do not offer investment advice, portfolio management, or guaranteed return schemes.</li>
              </ul>
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">2. Ethical Standards</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>No misleading claims, guaranteed returns, or unsubstantiated performance projections.</li>
            <li>All content is fact-based, well-researched, and disclosed as educational.</li>
            <li>All marketing and communication are in line with SEBI’s advertising code and guidance (where applicable).</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">3. Transparency and Disclosures</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Every piece of content clearly states that it is not investment advice.</li>
            <li>We disclose our unregistered status wherever financial content is shared.</li>
            <li>
              We provide transparency in:
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Fee structures (if applicable).</li>
                <li>Limitations of our services.</li>
                <li>Data handling policies.</li>
              </ul>
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">4. Data Protection & Confidentiality</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>We use your data only for service delivery and communication.</li>
            <li>No data is shared without consent or legal obligation.</li>
            <li>Data is securely stored and access is restricted.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">5. Conflict of Interest Policy</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>No endorsement or sale of specific financial products.</li>
            <li>No third-party commissions or incentives.</li>
            <li>Analysis is entirely independent and unbiased.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">6. Client Protection & Risk Disclosure</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Investments are inherently risky; users are advised to consult SEBI-registered professionals.</li>
            <li>Infineze is not liable for actions taken based on our educational content.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">7. Compliance Monitoring & Updates</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Internal team reviews all content and client communication.</li>
            <li>Policy is updated quarterly or as regulations evolve.</li>
            <li>Team members are regularly trained in compliance and ethics.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">8. Reporting Violations</h2>
          <p className="pl-2">If you notice any breach of compliance or unethical conduct, please report it to:</p>
          <ul className="list-disc pl-6 mt-2">
            <li><strong>Email:</strong> compliance@infineze.com</li>
            <li><strong>Phone:</strong> [Insert Contact Number]</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">9. Contact Information</h2>
          <ul className="list-disc pl-6">
            <li><strong>Compliance Desk:</strong> Infineze</li>
            <li><strong>Email:</strong> support@infineze.com</li>
            <li><strong>Website:</strong> www.infineze.com</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Compliance;