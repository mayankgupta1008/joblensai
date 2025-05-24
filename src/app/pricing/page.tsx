import React from "react";
import { Subscription } from "@/components/Subscription";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore our pricing plans. Currently, we offer a free plan with 2 requests per day. Pro plan coming soon.",
};

function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Currently available for everyone",
      features: [
        { text: "2 requests per day" },
        { text: "Basic CV analysis" },
        { text: "Standard response time" },
        { text: "Community support" },
      ],
      buttonText: "Get Started",
      highlighted: true,
    },
    {
      name: "Pro",
      price: "Coming Soon",
      description: "For professionals who need more",
      features: [
        { text: "10 requests per day" },
        { text: "Premium AI models" },
        { text: "Priority response time" },
        { text: "Email support" },
      ],
      buttonText: "Notify Me",
      highlighted: false,
      comingSoon: true,
    },
  ];

  return (
    <Subscription
      title="Currently Free to Use"
      subtitle="Get started with 2 free requests per day"
      plans={plans}
      footerText="Start using our service today - no credit card required"
    />
  );
}

export default PricingPage;
