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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Cpu, Shield, BookOpen } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

// Help Center data structure
const helpCenterData = [
  {
    category: "Getting Started Guide",
    icon: <BookOpen className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "Creating Your First CV Optimization",
        content: `Step 1: Sign up for an account
Step 2: Navigate to the dashboard
Step 3: Select your preferred AI model
Step 4: Upload your CV in PDF format
Step 5: Paste the job posting URL
Step 6: Click "Do The Magic" to start optimization
Step 7: Review and implement the suggestions`,
      },
      {
        title: "Understanding AI Models",
        content:
          "Our platform offers multiple AI models, each trained on different datasets. The default model is optimized for general CV optimization, while specialized models are available for specific industries or job types. Choose the model that best matches your target position.",
      },
    ],
  },
  {
    category: "Advanced Features",
    icon: <Cpu className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "CV Optimization Techniques",
        content:
          "Learn how to effectively use our AI suggestions to improve your CV. This includes keyword optimization, formatting improvements, and content enhancement strategies.",
      },
      {
        title: "Job Posting Analysis",
        content:
          "Our AI analyzes job postings to identify key requirements and qualifications. Learn how to interpret these insights and apply them to your CV optimization.",
      },
    ],
  },
  {
    category: "Best Practices",
    icon: <FileText className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "CV Formatting Guidelines",
        content:
          "Follow these guidelines to ensure your CV is properly formatted for optimal AI analysis and job application success.",
      },
      {
        title: "Keyword Optimization",
        content:
          "Learn how to effectively use keywords in your CV to improve its visibility in applicant tracking systems (ATS) and catch the attention of hiring managers.",
      },
    ],
  },
  {
    category: "Security & Privacy",
    icon: <Shield className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "Data Protection",
        content:
          "Your CV data is encrypted and stored securely. Learn about our security measures and how we protect your information.",
      },
      {
        title: "Privacy Settings",
        content:
          "Understand how to manage your privacy settings and control what information is stored and how it's used.",
      },
    ],
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter help sections based on search query
  const filteredHelp = helpCenterData
    .map((category) => ({
      ...category,
      sections: category.sections.filter(
        (section) =>
          section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          section.content.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => category.sections.length > 0);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Help Center</h1>

      {/* Search Bar */}
      <div className="mb-8">
        <Input
          type="text"
          placeholder="Search help articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md mx-auto"
        />
      </div>

      {/* Help Categories */}
      <div className="space-y-8">
        {filteredHelp.map((category, index) => (
          <Card key={index} className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {category.icon}
                {category.category}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {category.sections.map((section, sectionIndex) => (
                  <AccordionItem
                    key={sectionIndex}
                    value={`item-${index}-${sectionIndex}`}
                  >
                    <AccordionTrigger className="text-left">
                      {section.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="whitespace-pre-line">
                        {section.content}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact Support Section */}
      <div className="mt-12">
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold mb-4">Need More Help?</h2>
          <p className="text-muted-foreground mb-6">
            Can&apos;t find what you&apos;re looking for? Our support team is
            here to help.
          </p>
        </div>

        <div className="bg-card rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
          <ContactForm />
        </div>
      </div>

      {/* No Results Message */}
      {filteredHelp.length === 0 && (
        <div className="text-center text-gray-500 mt-8">
          No help articles found matching your search.
        </div>
      )}
    </div>
  );
}
