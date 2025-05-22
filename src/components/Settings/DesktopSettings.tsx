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
import {
  User,
  CreditCard,
  HelpCircle,
  AlertTriangle,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface DesktopSettingsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

export function DesktopSettings({
  activeTab,
  onTabChange,
}: DesktopSettingsProps) {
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
    <div className="hidden sm:block w-full">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="w-full grid grid-cols-4">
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
                <CardDescription>
                  {tab.id === "danger"
                    ? "Irreversible and destructive actions"
                    : tab.id === "help"
                    ? "Get help and contact support"
                    : `Manage your ${tab.label.toLowerCase()} settings and preferences.`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {tab.id === "danger" ? (
                  <div className="space-y-4">
                    <div className="rounded-lg border border-destructive p-4">
                      <h3 className="text-lg font-semibold text-destructive">
                        Delete Account
                      </h3>
                      <p className="text-sm text-muted-foreground mt-2">
                        Once you delete your account, there is no going back.
                        Please be certain.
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
                ) : tab.id === "help" ? (
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="text-lg font-semibold">Need Help?</h3>
                      <p className="text-sm text-muted-foreground mt-2">
                        Our support team is here to help you with any questions
                        or issues you may have.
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
