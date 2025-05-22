"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { DesktopSettings } from "@/components/Settings/DesktopSettings";
import { MobileSettings } from "@/components/Settings/MobileSettings";

export default function SettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        <DesktopSettings activeTab={activeTab} onTabChange={setActiveTab} />

        <MobileSettings
          activeTab={activeTab}
          onTabChange={setActiveTab}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        <Separator className="opacity-60" />
      </div>
    </div>
  );
}
