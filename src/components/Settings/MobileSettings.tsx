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
import {
  ChevronDown,
  User,
  CreditCard,
  HelpCircle,
  AlertTriangle,
  MessageCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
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
    {
      id: "danger",
      label: "Danger Zone",
      icon: <AlertTriangle className="h-4 w-4" />,
    },
  ];

  const getActiveTabLabel = () => {
    const activeTabObj = tabs.find((tab) => tab.id === activeTab);
    return activeTabObj ? activeTabObj.label : "Profile";
  };

  const handleDeleteAccount = () => {
    // Add your account deletion logic here
    console.log("Delete account clicked");
  };

  const handleHelp = () => {
    router.push("/help");
  };

  const handleContactUs = () => {
    router.push("/contact");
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

      <Card className="w-full mt-4">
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
          {activeTab === "danger" ? (
            <div className="space-y-4">
              <div className="rounded-lg border border-destructive p-4">
                <h3 className="text-lg font-semibold text-destructive">
                  Delete Account
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Once you delete your account, there is no going back. Please
                  be certain.
                </p>
                <Button
                  variant="destructive"
                  className="mt-4"
                  onClick={handleDeleteAccount}
                >
                  Delete Account
                </Button>
              </div>
            </div>
          ) : activeTab === "help" ? (
            <div className="space-y-4">
              <div className="rounded-lg border p-4">
                <h3 className="text-lg font-semibold">Need Help?</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Our support team is here to help you with any questions or
                  issues you may have.
                </p>
                <div className="mt-4 space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={handleHelp}
                  >
                    <HelpCircle className="mr-2 h-4 w-4" />
                    View Help Center
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={handleContactUs}
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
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
