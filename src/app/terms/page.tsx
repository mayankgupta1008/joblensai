"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Shield, User, AlertCircle } from "lucide-react";

const termsData = [
  {
    category: "Introduction",
    icon: <FileText className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "Agreement to Terms",
        content: `By accessing and using CareerForge AI ("the Service"), you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the Service.`,
      },
      {
        title: "Changes to Terms",
        content: `We reserve the right to modify these terms at any time. We will notify users of any material changes via email or through the Service. Your continued use of the Service after such modifications constitutes your acceptance of the new terms.`,
      },
    ],
  },
  {
    category: "User Responsibilities",
    icon: <User className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "Account Registration",
        content: `You must provide accurate and complete information when creating an account. You are responsible for maintaining the security of your account and password. CareerForge AI cannot and will not be liable for any loss or damage from your failure to comply with this security obligation.`,
      },
      {
        title: "Acceptable Use",
        content: `You agree not to use the Service for any illegal or unauthorized purpose. You must not transmit any worms, viruses, or any code of a destructive nature. You are responsible for all content and activity that occurs under your account.`,
      },
    ],
  },
  {
    category: "Service Usage",
    icon: <AlertCircle className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "CV Optimization Service",
        content: `Our AI-powered CV optimization service is provided "as is" and "as available." While we strive to provide accurate and helpful suggestions, we cannot guarantee specific outcomes in job applications or interviews.`,
      },
      {
        title: "Service Limitations",
        content: `Free users are limited to 2 optimizations per day. We reserve the right to modify these limitations at any time. Additional optimizations may be available through paid subscriptions.`,
      },
    ],
  },
  {
    category: "Privacy & Data",
    icon: <Shield className="h-5 w-5 text-primary" />,
    sections: [
      {
        title: "Data Collection",
        content: `We collect and process your CV data and job posting information to provide our optimization service. This data is handled in accordance with our Privacy Policy.`,
      },
      {
        title: "Data Security",
        content: `We implement appropriate security measures to protect your data. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.`,
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Terms and Conditions</h1>
        <p className="text-muted-foreground">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>

      <div className="space-y-8">
        {termsData.map((category, index) => (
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

      {/* Contact Section */}
      <div className="mt-12 text-center">
        <h2 className="text-xl font-semibold mb-4">
          Questions About Our Terms?
        </h2>
        <p className="text-muted-foreground mb-6">
          If you have any questions about these Terms and Conditions, please
          contact us.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
