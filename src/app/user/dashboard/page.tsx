"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Link as LinkIcon,
  Building2,
  ChevronRight,
  Wand2,
  Cpu,
  Check,
  ChevronsUpDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Model {
  id: string;
}

function DashboardPage() {
  const [models, setModels] = useState<Model[]>([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    async function fetchModels() {
      try {
        const response = await fetch("https://openrouter.ai/api/v1/models");
        const data = await response.json();
        setModels(data.data);
      } catch (error) {
        console.error("Error fetching models:", error);
      }
    }

    fetchModels();
  }, []);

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
        <div className="grid gap-6 md:grid-cols-4">
          {/* Model Selection Card */}
          <Card className="flex flex-col">
            <CardHeader className="flex-none">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle>Select LLM Model</CardTitle>
                  <CardDescription>
                    Choose the AI model for optimization
                  </CardDescription>
                </div>
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <Cpu className="h-5 w-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between"
                  >
                    {selectedModel
                      ? models.find((model) => model.id === selectedModel)?.id
                      : "Select a model..."}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-full p-0 max-h-64 overflow-y-auto"
                  side="bottom"
                  align="start"
                  avoidCollisions={false}
                >
                  <Command>
                    <CommandInput placeholder="Search model..." />
                    <CommandEmpty>No model found.</CommandEmpty>
                    <CommandGroup className="max-h-48 overflow-y-auto">
                      {models.map((model) => (
                        <CommandItem
                          key={model.id}
                          value={model.id}
                          onSelect={(currentValue) => {
                            setSelectedModel(
                              currentValue === selectedModel ? "" : currentValue
                            );
                            setOpen(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              selectedModel === model.id
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          {model.id}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </Command>
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>

          {/* Step 1: Job Posting */}
          <Card className="flex flex-col">
            <CardHeader className="flex-none">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle>1. Job Posting</CardTitle>
                  <CardDescription>
                    Paste the LinkedIn job posting URL to analyze requirements
                  </CardDescription>
                </div>
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <LinkIcon className="h-5 w-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <input
                type="url"
                placeholder="LinkedIn Job Post URL"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </CardContent>
          </Card>

          {/* Step 2: Company Profile */}
          <Card className="flex flex-col">
            <CardHeader className="flex-none">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle>2. Company Profile</CardTitle>
                  <CardDescription>
                    Share the company&apos;s LinkedIn About page for culture
                    analysis
                  </CardDescription>
                </div>
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <input
                type="url"
                placeholder="Company LinkedIn About Page URL"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </CardContent>
          </Card>

          {/* Step 3: CV Upload */}
          <Card className="flex flex-col">
            <CardHeader className="flex-none">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle>3. Upload Your CV</CardTitle>
                  <CardDescription>
                    Upload your CV for AI-powered optimization suggestions
                  </CardDescription>
                </div>
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Link href="/user/upload-cv" className="w-full">
                <Button className="w-full justify-between">
                  Upload CV <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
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
