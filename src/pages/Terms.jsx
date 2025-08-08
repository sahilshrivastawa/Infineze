import React from 'react';

const Terms = () => {
  return (
    <div
      className="min-h-screen mt-8 pt-24 pb-12 px-4"
      style={{
        background: 'linear-gradient(to right, #F5F2E9, #4F4F4D)',
        color: '#4E4E4C',
      }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">📜 Terms & Conditions</h1>
        <p className="text-sm text-center mb-10">Infineze.com | Last Updated: [Insert Date]</p>

        <p className="mb-6">
          By using our website and services, you agree to abide by the following Terms & Conditions.
          These terms govern your use of the content, tools, and features provided by Infineze. If you
          do not agree with any part of these terms, please discontinue using the platform.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">1. Use of Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>All content is for educational and informational purposes only.</li>
            <li>We do not provide personalized investment, legal, or financial advice.</li>
            <li>Any decision taken based on our content is solely at your own risk.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">2. User Obligations</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>You agree not to misuse, copy, or redistribute any content without permission.</li>
            <li>You are responsible for maintaining the confidentiality of your account (if applicable).</li>
            <li>Use of bots, scrapers, or automation to extract site data is strictly prohibited.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">3. Intellectual Property</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>All logos, content, images, and design are the intellectual property of Infineze.</li>
            <li>Reproduction without written consent is not allowed.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">4. Limitation of Liability</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Infineze shall not be held liable for any direct or indirect losses incurred from the use of the site.</li>
            <li>No guarantees are provided on content accuracy or completeness.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">5. Third-Party Links</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Our website may contain links to external websites or platforms.</li>
            <li>We do not endorse or take responsibility for the content of third-party sites.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">6. Termination of Access</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>We reserve the right to restrict or terminate user access at our discretion.</li>
            <li>Violation of terms may lead to immediate suspension or permanent ban.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">7. Amendments</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>These terms may be updated periodically to reflect legal or business changes.</li>
            <li>Users are encouraged to check this page for any updates regularly.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">8. Contact Us</h2>
          <ul className="list-disc pl-6">
            <li><strong>Email:</strong> support@infineze.com</li>
            <li><strong>Website:</strong> www.infineze.com</li>
            <li><strong>Phone:</strong> [Insert Contact Number]</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Terms;