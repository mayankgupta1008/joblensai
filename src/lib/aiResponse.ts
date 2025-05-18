import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { scrapeLinkedInJob } from "./scrapeJobPost";
import { connectToDB } from "./db";
import User from "@/models/user.model";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function getSuggestion(modelName: string, jobUrl: string) {
  try {
    await connectToDB();
    const { userId } = await auth();

    // Validate user authentication and existence
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await User.findOne({ clerkId: userId });
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // Validate required parameters
    if (!modelName || !jobUrl) {
      return NextResponse.json(
        { success: false, message: "Model name and job URL are required" },
        { status: 400 }
      );
    }

    // Get job description and validate resume
    const jobDescription = await scrapeLinkedInJob(jobUrl);
    if (!jobDescription || !user.resumeText) {
      return NextResponse.json(
        {
          success: false,
          message: "Resume text and job description are required",
        },
        { status: 400 }
      );
    }

    // Initialize OpenRouter and get response
    const openrouter = createOpenRouter({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: "https://openrouter.ai/api/v1",
    });

    const response = await openrouter(modelName).doGenerate({
      inputFormat: "prompt",
      mode: { type: "regular" },
      prompt: [
        {
          role: "system",
          content: `You are a helpful assistant that provides direct and concise resume improvement suggestions. Provide only the final recommendations in a clear, bullet-point format without any thinking process or analysis.`,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Job Description: ${jobDescription}
              Resume: ${user.resumeText}
              
              Provide a bullet-point list of specific recommendations to improve this resume for the job description. Focus on:
              1. Skills alignment
              2. Experience modifications
              3. Format improvements
              4. Key achievements to highlight
              
              Format your response as a clean bullet-point list only.`,
            },
          ],
        },
      ],
      temperature: 0.3,
    });
    return NextResponse.json({
      success: true,
      data: response.text,
    });
  } catch (error) {
    console.error("Error in getSuggestion:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
