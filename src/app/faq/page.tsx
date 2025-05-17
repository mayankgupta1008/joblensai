"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { useState } from "react";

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
  const [searchQuery, setSearchQuery] = useState("");

  // Filter FAQs based on search query
  const filteredFaqs = faqData
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Frequently Asked Questions
      </h1>

      {/* Search Bar */}
      <div className="mb-8">
        <Input
          type="text"
          placeholder="Search FAQs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md mx-auto"
        />
      </div>

      {/* FAQ Categories and Questions */}
      <div className="space-y-6">
        {filteredFaqs.map((category, index) => (
          <div key={index} className="space-y-4">
            <h2 className="text-2xl font-semibold">{category.category}</h2>
            <Accordion type="single" collapsible className="w-full">
              {category.questions.map((faq, faqIndex) => (
                <AccordionItem
                  key={faqIndex}
                  value={`item-${index}-${faqIndex}`}
                >
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredFaqs.length === 0 && (
        <div className="text-center text-gray-500 mt-8">
          No FAQs found matching your search.
        </div>
      )}
    </div>
  );
}
