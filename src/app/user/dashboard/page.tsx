import React from "react";
import {
  FileText,
  Link as LinkIcon,
  Building2,
  ChevronRight,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function DashboardPage() {
  return (
    <div className="space-y-16 py-8">
      {/* Header Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-center">
            CV Optimization Dashboard
          </h1>
          <p className="text-muted-foreground text-center">
            Follow these steps to optimize your CV for your target job
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Step 1: Job Posting */}
          <div className="group relative rounded-lg border border-black/20 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/30">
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
              <input
                type="url"
                placeholder="LinkedIn Job Post URL"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
          </div>

          {/* Step 2: Company Profile */}
          <div className="group relative rounded-lg border border-black/20 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/30">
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
              <input
                type="url"
                placeholder="Company LinkedIn About Page URL"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
          </div>

          {/* Step 3: CV Upload */}
          <div className="group relative rounded-lg border border-black/20 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/30">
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
      </section>

      {/* Magic Button Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="flex justify-center">
          <Button size="lg" className="gap-2">
            <Wand2 className="h-5 w-5" />
            Do The Magic
          </Button>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
