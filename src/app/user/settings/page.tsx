"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  User,
  Bell,
  CreditCard,
  Shield,
  Settings,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Available tabs configuration
  const tabs = [
    { id: "profile", label: "Profile", icon: <User className="h-4 w-4" /> },
    {
      id: "notifications",
      label: "Notifications",
      icon: <Bell className="h-4 w-4" />,
    },
    {
      id: "billing",
      label: "Billing",
      icon: <CreditCard className="h-4 w-4" />,
    },
    { id: "security", label: "Security", icon: <Shield className="h-4 w-4" /> },
    {
      id: "preferences",
      label: "Preferences",
      icon: <Settings className="h-4 w-4" />,
    },
  ];

  // Function to handle tab change
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setMobileMenuOpen(false);
  };

  // Get active tab label
  const getActiveTabLabel = () => {
    const activeTabObj = tabs.find((tab) => tab.id === activeTab);
    return activeTabObj ? activeTabObj.label : "Profile";
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-4 sm:px-6 md:px-8 lg:max-w-3xl xl:max-w-4xl">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <h3 className="text-lg font-medium">Settings</h3>
          <p className="text-sm text-muted-foreground">
            Manage your account settings and preferences.
          </p>
        </div>
        <Button variant="ghost" className="gap-2" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Back</span>
        </Button>
      </div>

      <div className="flex flex-col space-y-6 sm:space-y-8">
        {/* Desktop Tabs - Hidden on Mobile */}
        <div className="hidden sm:block w-full">
          <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="w-full"
          >
            <TabsList className="w-full grid grid-cols-5">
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

        {/* Mobile Dropdown Menu */}
        <div className="sm:hidden w-full">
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
                      onClick={() => handleTabChange(tab.id)}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Tab Content */}
          <div className="mt-4">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>{getActiveTabLabel()} Settings</CardTitle>
                <CardDescription>
                  Manage your {getActiveTabLabel().toLowerCase()} settings and
                  preferences.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {getActiveTabLabel()} settings content will be added here.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="opacity-60" />
      </div>
    </div>
  );
}
