import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about CareerForge AI, including how to use the platform, account management, and more.",
};

// FAQ data structure
const faqData = [
  {
    category: "General Questions",
    questions: [
      {
        question: "What is CareerForge AI?",
        answer:
          "CareerForge AI is an AI-powered tool that helps you optimize and enhance your resume/CV for better job applications. It provides suggestions for improvements and helps you tailor your CV for specific job positions.",
      },
      {
        question: "Is my data secure?",
        answer:
          "Yes, we take data security very seriously. All your CV data is encrypted and stored securely. We never share your information with third parties without your consent.",
      },
    ],
  },
  {
    category: "How to Use",
    questions: [
      {
        question: "How do I get started?",
        answer:
          "Simply create an account, upload your CV, and our AI will analyze it and provide suggestions for improvements. You can then make the recommended changes directly in our editor.",
      },
      {
        question: "What file formats are supported?",
        answer:
          "Currently we only support PDF format for CV uploads. We are working on adding more formats in the future.",
      },
    ],
  },
  {
    category: "Account & Subscription",
    questions: [
      {
        question: "Is the service free?",
        answer:
          "Yes, the service is currently free and we give 2 free credits to all new users per day. In future we will offer a subscription based service.",
      },
      {
        question: "How do I contact support?",
        answer:
          "You can contact support through the contact page. We are available to help you.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Frequently Asked Questions
      </h1>

      {/* FAQ Categories and Questions */}
      <div className="space-y-8">
        {faqData.map((category, index) => (
          <div key={index} className="space-y-4">
            <h2 className="text-2xl font-semibold mb-4">{category.category}</h2>
            <div className="space-y-6">
              {category.questions.map((faq, faqIndex) => (
                <div
                  key={faqIndex}
                  className="rounded-lg p-6 shadow-sm bg-card"
                >
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {faq.question}
                  </h3>
                  <p className="text-base text-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
