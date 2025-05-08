import React from "react";
import {
  FileText,
  Link as LinkIcon,
  Building2,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          CV Optimization Dashboard
        </h1>
        <p className="text-muted-foreground">
          Follow these steps to optimize your CV for your target job
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Step 1: Job Posting */}
        <div className="group relative rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="font-semibold">1. Job Posting</h3>
              <p className="text-sm text-muted-foreground">
                Paste the LinkedIn job posting URL to analyze requirements
              </p>
            </div>
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <LinkIcon className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <Link href="/user/job-posting">
              <Button className="w-full justify-between">
                Add Job URL <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Step 2: Company Profile */}
        <div className="group relative rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="font-semibold">2. Company Profile</h3>
              <p className="text-sm text-muted-foreground">
                Share the company&apos;s LinkedIn About page for culture
                analysis
              </p>
            </div>
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Building2 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <Link href="/user/company-profile">
              <Button className="w-full justify-between">
                Add Company Info <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Step 3: CV Upload */}
        <div className="group relative rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="font-semibold">3. Upload Your CV</h3>
              <p className="text-sm text-muted-foreground">
                Upload your CV for AI-powered optimization suggestions
              </p>
            </div>
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <Link href="/user/upload-cv">
              <Button className="w-full justify-between">
                Upload CV <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Optimization Progress</h2>
        </div>
        <div className="rounded-lg border">
          <div className="p-4 text-center text-muted-foreground">
            Complete all three steps to get AI-powered CV optimization
            suggestions.
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
