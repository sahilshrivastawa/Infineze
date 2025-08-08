import React from 'react';

const Privacy = () => {
  return (
    <div
      className="min-h-screen mt-8 pt-24 pb-12 px-4"
      style={{
        background: 'linear-gradient(to right, #F5F2E9, #4F4F4D)',
        color: '#4E4E4C',
      }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">🔐 Privacy Policy</h1>
        <p className="text-sm text-center mb-10">Infineze.com | Last Updated: [Insert Date]</p>

        <p className="mb-6">
          Your privacy is important to us. This Privacy Policy outlines how Infineze collects, uses, and protects your personal data when you interact with our website and services.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">1. Information We Collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Personal information such as name, email, and contact number when you register or contact us.</li>
            <li>Usage data including IP address, browser type, and pages visited.</li>
            <li>Cookies to enhance site functionality and user experience.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">2. How We Use Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide and improve our services.</li>
            <li>To personalize your experience on our platform.</li>
            <li>To respond to your inquiries and provide customer support.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">3. Data Sharing & Disclosure</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>We do not sell or rent your personal data to third parties.</li>
            <li>We may share data with trusted partners to help us operate and maintain the website.</li>
            <li>Disclosure may occur if required by law or to protect our rights.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">4. Data Security</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>We use industry-standard security measures to protect your data.</li>
            <li>Despite our efforts, no method of transmission is 100% secure.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">5. Cookies</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Cookies are used to track website usage and improve your experience.</li>
            <li>You may disable cookies in your browser settings, but some features may not function properly.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">6. Your Rights</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>You can request access, correction, or deletion of your personal data.</li>
            <li>Contact us to exercise any of your data rights.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">7. Policy Updates</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>This policy may be updated periodically without prior notice.</li>
            <li>We recommend reviewing this page regularly for changes.</li>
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

export default Privacy;