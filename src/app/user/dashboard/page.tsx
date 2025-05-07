import React from "react";
import { FileText, Upload, Download, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Optimize your CV for job applications using our tools
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Job Scraper Card */}
        <div className="group relative rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="font-semibold">Job Description Scraper</h3>
              <p className="text-sm text-muted-foreground">
                Extract job descriptions from LinkedIn to tailor your CV
              </p>
            </div>
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Download className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <Link href="/user/job-scraper">
              <Button className="w-full justify-between">
                Get Started <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* CV Uploader Card */}
        <div className="group relative rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="font-semibold">Upload Your CV</h3>
              <p className="text-sm text-muted-foreground">
                Upload your CV to get personalized optimization suggestions
              </p>
            </div>
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Upload className="h-5 w-5" />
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

        {/* CV Templates Card */}
        <div className="group relative rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="font-semibold">CV Templates</h3>
              <p className="text-sm text-muted-foreground">
                Browse professionally designed CV templates
              </p>
            </div>
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <Link href="/user/templates">
              <Button className="w-full justify-between">
                Browse Templates <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>
        <div className="rounded-lg border">
          <div className="p-4 text-center text-muted-foreground">
            No recent activity yet. Start by uploading your CV or scraping a job
            description.
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
