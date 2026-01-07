import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-purple-700 mb-6 text-center">
        Terms and Conditions
      </h1>

      <div className="max-w-4xl mx-auto text-gray-700 space-y-6">

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">1. Acceptance of Terms</h2>
          <p>
            By accessing or using BookVerse, you agree to comply with and be bound by these Terms of Service.
            If you do not agree with any part of these terms, you must not use the website or its services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">2. User Responsibilities</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account information and any activities 
            that occur under your account. You agree not to engage in any unlawful, harmful, or disruptive behavior 
            while using our platform.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">3. Content</h2>
          <p>
            Users are solely responsible for the content they post, share, or upload to BookVerse. By sharing content, 
            you grant BookVerse a non-exclusive, worldwide, royalty-free license to use, display, and distribute it on 
            the platform. Content must comply with all applicable laws and must not infringe on third-party rights.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">4. Prohibited Conduct</h2>
          <p>
            Users may not:
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Engage in harassment, abuse, or hate speech</li>
              <li>Post harmful, illegal, or offensive content</li>
              <li>Attempt to hack or disrupt the platform</li>
              <li>Violate intellectual property rights</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">5. Termination</h2>
          <p>
            BookVerse reserves the right to suspend or terminate accounts that violate these Terms of Service 
            without prior notice. Termination may result in loss of access to your account and content.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">6. Modifications</h2>
          <p>
            We may update these Terms of Service at any time. Continued use of BookVerse after changes constitutes 
            your acceptance of the updated terms. Users are encouraged to review the terms regularly.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">7. Limitation of Liability</h2>
          <p>
            BookVerse is not responsible for any direct, indirect, incidental, or consequential damages arising from 
            the use of the platform. Users use the website at their own risk.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">8. Governing Law</h2>
          <p>
            These terms are governed by and interpreted in accordance with the laws of the country where BookVerse operates. 
            Any disputes will be resolved in the competent courts of that jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">9. Contact</h2>
          <p>
            For any questions or concerns regarding these Terms of Service, please contact us at 
            <span className="text-purple-700 font-medium"> support@bookverse.com</span>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;
