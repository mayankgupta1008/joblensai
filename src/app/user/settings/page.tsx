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
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  User,
  Bell,
  CreditCard,
  Shield,
  Settings,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const router = useRouter();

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
          Back
        </Button>
      </div>

      <div className="flex flex-col space-y-6 sm:space-y-8">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="w-full flex flex-wrap">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="billing" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Billing
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="preferences" className="gap-2">
              <Settings className="h-4 w-4" />
              Preferences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="w-full">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>
                  Manage your personal information and profile settings.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Add profile settings form here */}
                <p className="text-sm text-muted-foreground">
                  Profile settings content will be added here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="w-full">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>
                  Configure how you want to receive notifications.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Add notification settings form here */}
                <p className="text-sm text-muted-foreground">
                  Notification settings content will be added here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="w-full">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Billing Settings</CardTitle>
                <CardDescription>
                  Manage your subscription and payment methods.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Add billing settings form here */}
                <p className="text-sm text-muted-foreground">
                  Billing settings content will be added here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="w-full">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>
                  Manage your account security and privacy settings.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Add security settings form here */}
                <p className="text-sm text-muted-foreground">
                  Security settings content will be added here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="w-full">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
                <CardDescription>
                  Customize your application preferences.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Add preferences form here */}
                <p className="text-sm text-muted-foreground">
                  Preferences content will be added here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        <Separator className="opacity-60" />
      </div>
      {/* Accordion for Quick Links, Resources, Legal */}
    </div>
  );
}
