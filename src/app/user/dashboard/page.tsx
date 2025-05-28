"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  FileText,
  Link as LinkIcon,
  Wand2,
  Cpu,
  Check,
  ChevronDown,
  Loader2,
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
import { cn } from "@/lib/utils";
import { UploadButton } from "@/lib/uploadthing";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";

interface Model {
  id: string;
  context_length: number;
}

function DashboardPage() {
  const [models, setModels] = useState<Model[]>([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [open, setOpen] = useState(false);
  const [jobUrl, setJobUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [dropdownWidth, setDropdownWidth] = useState<number | undefined>(
    undefined
  );

  useEffect(() => {
    async function fetchModels() {
      try {
        const response = await fetch("https://openrouter.ai/api/v1/models");
        const data = await response.json();
        const filteredModels = data.data.filter((model: Model) =>
          model.id.endsWith(":free")
        );
        setModels(filteredModels);
      } catch (error) {
        console.error("Error fetching models:", error);
        toast.error("Failed to fetch AI models");
      }
    }

    fetchModels();
  }, []);

  useEffect(() => {
    if (open && buttonRef.current) {
      setDropdownWidth(buttonRef.current.offsetWidth);
    }
  }, [open, selectedModel, models]);

  const handleMagicClick = async () => {
    if (!selectedModel) {
      toast.error("Please select an AI model");
      return;
    }
    if (!jobUrl) {
      toast.error("Please enter a job posting URL");
      return;
    }

    // Get the selected model's context length
    const selectedModelData = models.find(
      (model) => model.id === selectedModel
    );
    if (!selectedModelData) {
      toast.error("Invalid model selected");
      return;
    }

    // Get user's resume text length
    const lengthResponse = await fetch("/api/resume-length");
    const lengthData = await lengthResponse.json();

    if (lengthData.resumeTextLength > selectedModelData.context_length) {
      toast.error(
        `Your resume is too long for the selected model. Maximum length: ${selectedModelData.context_length} characters`
      );
      return;
    }

    setIsLoading(true);
    setAiResponse("");

    try {
      const response = await fetch("/api/ai-response", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          modelName: selectedModel,
          jobUrl: jobUrl,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle specific error cases
        switch (response.status) {
          case 401:
            toast.error("Please sign in to continue");
            break;
          case 404:
            toast.error("User not found. Please try signing in again");
            break;
          case 400:
            toast.error(
              data.message || "Invalid request. Please check your inputs"
            );
            break;
          default:
            toast.error("Failed to analyze CV. Please try again.");
        }
        return;
      }

      if (data.success) {
        setAiResponse(data.data);
        toast.success("CV analysis complete!");
      } else {
        toast.error(data.message || "Failed to analyze CV");
      }
    } catch (error) {
      console.error("Error getting AI response:", error);
      toast.error("Failed to analyze CV. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-16 py-8">
      {/* Header Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-center">
            CV Optimization Dashboard
          </h1>
          <p className="text-muted-foreground text-center">
            Follow these steps to optimize your CV for your target job. AI
            response might differ due to the AI model selected!
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="grid gap-6 md:grid-cols-3 overflow-hidden">
          {/* Model Selection Card */}
          <Card className="flex flex-col overflow-hidden border-gray-300 dark:border-white/20">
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
                    ref={buttonRef}
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between px-3 py-2 border-gray-300 dark:border-white/20"
                    title={
                      selectedModel
                        ? models.find((model) => model.id === selectedModel)?.id
                        : "Select a model..."
                    }
                    style={{ minWidth: 0 }}
                  >
                    <span
                      className={cn(
                        "truncate min-w-0 flex-1 text-left text-xs sm:text-sm",
                        !selectedModel && "text-muted-foreground"
                      )}
                    >
                      {selectedModel
                        ? models.find((model) => model.id === selectedModel)?.id
                        : "Select a model..."}
                    </span>
                    <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="p-0 max-h-64 overflow-y-auto"
                  style={dropdownWidth ? { width: dropdownWidth } : undefined}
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
                          title={model.id}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              selectedModel === model.id
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          <span className="truncate min-w-0 flex-1">
                            {model.id}
                          </span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </Command>
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>

          {/* Job Posting Card */}
          <Card className="flex flex-col border-gray-300 dark:border-white/20">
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
                value={jobUrl}
                onChange={(e) => setJobUrl(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border-gray-300 dark:border-white/20"
              />
            </CardContent>
          </Card>

          {/* CV Upload Card */}
          <Card className="flex flex-col border-gray-300 dark:border-white/20">
            <CardHeader className="flex-none">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle>2. Upload Your CV</CardTitle>
                  <CardDescription>
                    Upload your CV for AI-powered optimization suggestions
                  </CardDescription>
                </div>
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
              <UploadButton
                endpoint="pdfUploader"
                className="mt-4 ut-button:bg-primary ut-button:text-white ut-button:hover:bg-primary/90 dark:ut-button:bg-primary/90 dark:ut-button:text-black dark:ut-button:hover:bg-primary"
                onClientUploadComplete={() => {
                  toast.success("CV uploaded successfully");
                }}
                onUploadError={(error: Error) => {
                  toast.error(`Upload failed: ${error.message}`);
                }}
              />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Magic Button Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="flex justify-center">
          <Button
            size="lg"
            className="gap-2"
            onClick={handleMagicClick}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Wand2 className="h-5 w-5" />
                Do The Magic
              </>
            )}
          </Button>
        </div>
      </section>

      {/* AI Response Section */}
      {aiResponse && (
        <section className="mx-auto max-w-5xl px-4 md:px-0">
          <Card className="border-gray-300 dark:border-white/20">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle>AI Analysis Results</CardTitle>
                  <CardDescription>
                    Here are the suggestions to optimize your CV
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border bg-muted/50 p-4">
                <div className="prose dark:prose-invert max-w-none">
                  <ReactMarkdown>{aiResponse}</ReactMarkdown>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}

export default DashboardPage;
