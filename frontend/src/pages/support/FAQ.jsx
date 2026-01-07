import React from "react";

const FAQ = () => {
  const faqs = [
    { question: "How do I reset my password?", answer: "Click on 'Forgot Password' on the login page and follow the instructions. You will receive a reset link in your email." },
    { question: "How do I update my profile?", answer: "Go to your profile page and click on 'Edit Profile'. You can update your name, email, and other personal details there." },
    { question: "How do I contact support?", answer: "You can email us at support@example.com or use the 'Contact Us' form on our website." },
    { question: "How do I delete my account?", answer: "Please contact support to request account deletion. All your data will be permanently removed." },
    { question: "Can I change my subscription plan?", answer: "Yes! Go to the subscription section in your profile and choose the plan you want to upgrade or downgrade to." },
    { question: "How do I manage notifications?", answer: "Go to settings > notifications to customize your email and app notifications." },
    { question: "Is my data secure?", answer: "We use industry-standard encryption and security measures to keep your data safe." },
    { question: "Can I share my account with others?", answer: "No, sharing accounts is against our Terms of Service. Each user must have their own account." },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-purple-700 mb-10 text-center">Frequently Asked Questions</h1>

      {/* FAQ Sections */}
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Account & Security */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Account & Security</h2>
          <div className="space-y-4">
            {faqs.slice(0, 4).map((faq, idx) => (
              <div key={idx} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-semibold text-lg text-gray-800">{faq.question}</h3>
                <p className="text-gray-600 mt-2">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Settings & Subscriptions */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Settings & Subscriptions</h2>
          <div className="space-y-4">
            {faqs.slice(4, 6).map((faq, idx) => (
              <div key={idx} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-semibold text-lg text-gray-800">{faq.question}</h3>
                <p className="text-gray-600 mt-2">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy & Policies */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Privacy & Policies</h2>
          <div className="space-y-4">
            {faqs.slice(6).map((faq, idx) => (
              <div key={idx} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-semibold text-lg text-gray-800">{faq.question}</h3>
                <p className="text-gray-600 mt-2">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default FAQ;
