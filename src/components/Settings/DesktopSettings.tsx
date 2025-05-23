"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, CreditCard, HelpCircle } from "lucide-react";
import ProfileSettingsCard from "@/components/Settings/ProfileSettingsCard";
import BillingCard from "@/components/Settings/BillingCard";
import HelpAndSupportCard from "@/components/Settings/HelpAndSupportCard";

interface DesktopSettingsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

export function DesktopSettings({
  activeTab,
  onTabChange,
}: DesktopSettingsProps) {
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

  return (
    <div className="hidden sm:block w-full">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="w-full grid grid-cols-3">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="gap-2">
              {tab.icon}
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="w-full mt-4">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>{tab.label}</CardTitle>
              </CardHeader>
              <CardContent>
                {tab.id === "profile" ? (
                  <ProfileSettingsCard />
                ) : tab.id === "billing" ? (
                  <BillingCard />
                ) : tab.id === "help" ? (
                  <HelpAndSupportCard />
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {tab.label} settings content will be added here.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
