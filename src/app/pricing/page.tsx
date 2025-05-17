"use client";

import React from "react";
import { Subscription } from "@/components/Subscription";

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
        { text: "Unlimited requests" },
        { text: "Advanced CV analysis" },
        { text: "Priority response time" },
        { text: "Email support" },
        { text: "Custom templates" },
        { text: "Export to multiple formats" },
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
