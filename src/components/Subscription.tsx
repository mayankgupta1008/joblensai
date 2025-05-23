"use client";

import React from "react";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";

interface Feature {
  text: string;
}

interface Plan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: Feature[];
  buttonText: string;
  highlighted: boolean;
  comingSoon?: boolean;
  action?: () => void;
}

interface SubscriptionProps {
  title: string;
  subtitle: string;
  plans: Plan[];
  footerText: string;
}

export function Subscription({
  title,
  subtitle,
  plans,
  footerText,
}: SubscriptionProps) {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/auth/sign-in");
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-primary bg-primary/5"
                  : "border-border opacity-75"
              }`}
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && (
                  <span className="ml-1 text-muted-foreground">
                    {plan.period}
                  </span>
                )}
              </div>
              <p className="mt-2 text-muted-foreground">{plan.description}</p>
              {plan.comingSoon && (
                <div className="mt-2">
                  <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                    Coming Soon
                  </span>
                </div>
              )}
              <ul className="mt-6 space-y-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="ml-3">{feature.text}</span>
                  </li>
                ))}
              </ul>
              {!plan.comingSoon && (
                <button
                  onClick={
                    plan.name === "Free" ? handleGetStarted : plan.action
                  }
                  className={`mt-8 w-full rounded-lg px-4 py-2 font-medium ${
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {plan.buttonText}
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">{footerText}</p>
        </div>
      </div>
    </div>
  );
}
