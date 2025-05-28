import { NextRequest, NextResponse } from "next/server";
import { getSuggestion } from "@/lib/aiResponse";
import { scrapeLinkedInJob } from "@/lib/scrapeJobPost";
import { connectToDB } from "@/lib/db";
import User from "@/models/user.model";
import { auth } from "@clerk/nextjs/server";
import { getNextResetTime } from "@/lib/utils";

// Force dynamic rendering for this route
export const dynamic = "force-dynamic";

interface OpenRouterModel {
  id: string;
  context_length: number;
}

export async function POST(request: NextRequest) {
  try {
    await connectToDB();
    const { modelName, jobUrl } = await request.json();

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

    // Get the model's context length from OpenRouter
    const modelResponse = await fetch("https://openrouter.ai/api/v1/models");
    const modelData = await modelResponse.json();
    const selectedModel = modelData.data.find(
      (model: OpenRouterModel) => model.id === modelName
    );

    if (!selectedModel) {
      return NextResponse.json(
        { success: false, message: "Invalid model selected" },
        { status: 400 }
      );
    }

    // Check if resume text length exceeds model's context length
    if (user.resumeTextLength > selectedModel.context_length) {
      return NextResponse.json(
        {
          success: false,
          message: `Resume text length (${user.resumeTextLength}) exceeds model's context length (${selectedModel.context_length})`,
        },
        { status: 400 }
      );
    }

    const ratelimit = user.ratelimit;
    const ratelimitReset = user.ratelimitReset;

    // Check if rate limit needs to be reset
    if (Date.now() > ratelimitReset) {
      // Reset the rate limit
      await User.updateOne(
        { clerkId: userId },
        {
          $set: {
            ratelimit: 2,
            ratelimitReset: getNextResetTime(),
          },
        }
      );
    } else if (ratelimit <= 0) {
      // If rate limit is 0 or negative, return error
      return NextResponse.json(
        {
          success: false,
          message: "Rate limit exceeded, try after 24 hours",
        },
        { status: 400 }
      );
    }

    // Get job description and validate resume
    const jobDescription = await scrapeLinkedInJob(jobUrl);
    if (!jobDescription || !user.resumeText) {
      return NextResponse.json(
        {
          success: false,
          message: "Resume or job description are required",
        },
        { status: 400 }
      );
    }

    // Decrement rate limit BEFORE making the API call
    await User.updateOne({ clerkId: userId }, { $inc: { ratelimit: -1 } });

    // Make the API call
    const response = await getSuggestion(
      modelName,
      jobDescription.toString(),
      user.resumeText
    );

    return response;
  } catch (error) {
    console.log("Error in ai-response route", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error in ai-response route",
      },
      { status: 500 }
    );
  }
}
