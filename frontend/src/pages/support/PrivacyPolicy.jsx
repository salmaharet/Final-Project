import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-purple-700 mb-6 text-center">
        Privacy Policy
      </h1>

      <div className="max-w-4xl mx-auto text-gray-700 space-y-6">

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">1. Introduction</h2>
          <p>
            BookVerse values your privacy and is committed to protecting your personal information. 
            This Privacy Policy explains how we collect, use, and safeguard your data when you use our platform.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">2. Information We Collect</h2>
          <p>
            We may collect the following types of information:
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Account information such as name, email, and password</li>
              <li>Profile details and user-generated content</li>
              <li>Usage data like pages visited, books read, and interactions</li>
              <li>Cookies and analytics data to improve user experience</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">3. How We Use Your Information</h2>
          <p>
            Your information is used to:
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Provide and improve our services</li>
              <li>Personalize your experience on BookVerse</li>
              <li>Communicate important updates and notifications</li>
              <li>Analyze platform usage for performance and security</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">4. Data Sharing and Disclosure</h2>
          <p>
            We do not sell your personal information. We may share data:
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>With trusted service providers to operate our platform</li>
              <li>As required by law or legal processes</li>
              <li>To protect our rights, safety, or property</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">5. Cookies and Tracking</h2>
          <p>
            BookVerse uses cookies and similar technologies to enhance your experience, remember preferences, 
            and analyze platform usage. You can manage cookies through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">6. Your Rights</h2>
          <p>
            You have the right to:
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Access, correct, or delete your personal data</li>
              <li>Opt-out of marketing communications</li>
              <li>Request information on how your data is used</li>
            </ul>
            To exercise your rights, contact us at 
            <span className="text-purple-700 font-medium"> support@bookverse.com</span>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">7. Security</h2>
          <p>
            We implement reasonable security measures to protect your information. However, no method of transmission 
            over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">8. Changes to this Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Continued use of BookVerse after updates constitutes 
            acceptance of the new terms. We encourage users to review this page periodically.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">9. Contact</h2>
          <p>
            For any questions or concerns regarding this Privacy Policy, please contact us at 
            <span className="text-purple-700 font-medium"> support@bookverse.com</span>.
          </p>
        </section>

      </div>
    </div>
  );
};

export default PrivacyPolicy;
