import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  FileText,
  Link as LinkIcon,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Use CareerForge AI",
  description:
    "Learn how to effectively use CareerForge AI to optimize your CV and enhance your job search. Follow our step-by-step guide to get the most out of our platform.",
};

export default function HowToUsePage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      {/* Hero Section */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">How to Use CareerForge AI</h1>
        <p className="text-lg text-muted-foreground">
          Follow these simple steps to optimize your CV and boost your job
          search success
        </p>
      </section>

      {/* Main Steps */}
      <section className="mb-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <Card className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>1. Choose Your AI Model</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="space-y-2">
                <p>Select from our advanced AI models:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>GPT-4 for comprehensive analysis</li>
                  <li>Claude for detailed insights</li>
                  <li>Custom models for specific industries</li>
                </ul>
              </CardDescription>
            </CardContent>
          </Card>

          {/* Step 2 */}
          <Card className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <LinkIcon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>2. Add Job Posting</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="space-y-2">
                <p>Paste your target job posting:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>LinkedIn job URL</li>
                  <li>Job description text</li>
                  <li>Company requirements</li>
                </ul>
              </CardDescription>
            </CardContent>
          </Card>

          {/* Step 3 */}
          <Card className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>3. Upload Your CV</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="space-y-2">
                <p>Submit your current CV:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>PDF format</li>
                  <li>Any length accepted</li>
                  <li>Secure file handling</li>
                </ul>
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Detailed Process */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Detailed Process</h2>
        <div className="space-y-6">
          <Card className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                AI Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Our AI analyzes your CV against the job requirements,
                identifying gaps and opportunities for improvement.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                Personalized Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Receive detailed recommendations for optimizing your CV,
                including keyword suggestions and content improvements.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                Implementation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Apply the suggested changes to your CV and download the
                optimized version ready for submission.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <Card className="bg-primary/5 border-gray-300 dark:border-white/20">
          <CardHeader>
            <CardTitle>Ready to Optimize Your CV?</CardTitle>
            <CardDescription>
              Start your journey to landing your dream job with AI-powered CV
              optimization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/user/dashboard">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
