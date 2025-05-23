"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, User, CreditCard, HelpCircle } from "lucide-react";
import ProfileSettingsCard from "@/components/Settings/ProfileSettingsCard";
import BillingCard from "@/components/Settings/BillingCard";
import HelpAndSupportCard from "@/components/Settings/HelpAndSupportCard";

interface MobileSettingsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export function MobileSettings({
  activeTab,
  onTabChange,
  mobileMenuOpen,
  setMobileMenuOpen,
}: MobileSettingsProps) {
  const tabs = [
    { id: "profile", label: "Profile", icon: <User className="h-4 w-4" /> },
    {
      id: "billing",
      label: "Billing",
      icon: <CreditCard className="h-4 w-4" />,
    },
    {
      id: "help",
      label: "Help & Support",
      icon: <HelpCircle className="h-4 w-4" />,
    },
  ];

  const getActiveTabLabel = () => {
    const activeTabObj = tabs.find((tab) => tab.id === activeTab);
    return activeTabObj ? activeTabObj.label : "Profile";
  };

  return (
    <div className="sm:hidden">
      <div className="relative">
        <Button
          variant="outline"
          className="w-full flex items-center justify-between"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className="flex items-center gap-2">
            {tabs.find((tab) => tab.id === activeTab)?.icon}
            <span>{getActiveTabLabel()}</span>
          </div>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              mobileMenuOpen ? "transform rotate-180" : ""
            }`}
          />
        </Button>

        {mobileMenuOpen && (
          <div className="absolute z-10 mt-1 w-full rounded-md bg-popover shadow-lg border">
            <div className="py-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`w-full flex items-center gap-2 px-4 py-2 text-left ${
                    activeTab === tab.id ? "bg-muted" : ""
                  }`}
                  onClick={() => {
                    onTabChange(tab.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>{getActiveTabLabel()}</CardTitle>
          <CardDescription>
            {activeTab === "danger"
              ? "Irreversible and destructive actions"
              : activeTab === "help"
              ? "Get help and contact support"
              : `Manage your ${getActiveTabLabel().toLowerCase()} settings and preferences.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {activeTab === "profile" ? (
            <ProfileSettingsCard />
          ) : activeTab === "billing" ? (
            <BillingCard />
          ) : activeTab === "help" ? (
            <HelpAndSupportCard />
          ) : (
            <p className="text-sm text-muted-foreground">
              {getActiveTabLabel()} settings content will be added here.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
