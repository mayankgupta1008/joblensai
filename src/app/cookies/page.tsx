"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Shield, Cookie, Settings } from "lucide-react";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

export default function CookiesPage() {
  const [cookiePreferences, setCookiePreferences] = useState<CookiePreferences>(
    {
      essential: true, // Essential cookies cannot be disabled
      analytics: true,
      marketing: true,
    }
  );

  const cookieTypes = [
    {
      id: "essential",
      title: "Essential Cookies",
      description:
        "Required for the website to function properly. These cannot be disabled.",
      icon: <Shield className="h-5 w-5 text-primary" />,
      disabled: true,
    },
    {
      id: "analytics",
      title: "Analytics Cookies",
      description: "Help us understand how visitors interact with our website.",
      icon: <Settings className="h-5 w-5 text-primary" />,
      disabled: false,
    },
    {
      id: "marketing",
      title: "Marketing Cookies",
      description:
        "Used to deliver personalized advertisements and track marketing campaign performance.",
      icon: <Cookie className="h-5 w-5 text-primary" />,
      disabled: false,
    },
  ];

  const handlePreferenceChange = (id: keyof CookiePreferences) => {
    if (id === "essential") return; // Essential cookies cannot be changed
    setCookiePreferences((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const savePreferences = () => {
    // Here you would implement the logic to save cookie preferences
    // This could involve setting cookies or making an API call
    console.log("Saving preferences:", cookiePreferences);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Cookie Policy</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>What are cookies?</CardTitle>
            <CardDescription>
              Cookies are small text files that are stored on your device when
              you visit our website. They help us provide you with a better
              experience and enable certain features to work properly.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cookie Preferences</CardTitle>
            <CardDescription>
              Manage your cookie preferences below. Essential cookies are
              required for the website to function properly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cookieTypes.map((type) => (
                <div
                  key={type.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    {type.icon}
                    <div>
                      <Label className="text-lg font-medium">
                        {type.title}
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        {type.description}
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={
                      cookiePreferences[type.id as keyof CookiePreferences]
                    }
                    onCheckedChange={() =>
                      handlePreferenceChange(type.id as keyof CookiePreferences)
                    }
                    disabled={type.disabled}
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <Button onClick={savePreferences}>Save Preferences</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Types of Cookies We Use</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Essential Cookies</h3>
              <p className="text-sm text-muted-foreground">
                These cookies are necessary for the website to function
                properly. They enable basic functions like page navigation and
                access to secure areas of the website.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Analytics Cookies</h3>
              <p className="text-sm text-muted-foreground">
                These cookies help us understand how visitors interact with our
                website by collecting and reporting information anonymously.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Marketing Cookies</h3>
              <p className="text-sm text-muted-foreground">
                These cookies are used to track visitors across websites. The
                intention is to display ads that are relevant and engaging for
                the individual user.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
