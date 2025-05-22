"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, CreditCard, Shield } from "lucide-react";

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
    { id: "security", label: "Security", icon: <Shield className="h-4 w-4" /> },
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
                <CardTitle>{tab.label} Settings</CardTitle>
                <CardDescription>
                  Manage your {tab.label.toLowerCase()} settings and
                  preferences.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {tab.label} settings content will be added here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
