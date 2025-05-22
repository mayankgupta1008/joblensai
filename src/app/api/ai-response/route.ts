import { NextRequest, NextResponse } from "next/server";
import { getSuggestion } from "@/lib/aiResponse";
import { scrapeLinkedInJob } from "@/lib/scrapeJobPost";
import { connectToDB } from "@/lib/db";
import User from "@/models/user.model";
import { auth } from "@clerk/nextjs/server";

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

    const ratelimit = user.ratelimit;
    const ratelimitReset = user.ratelimitReset;

    if (ratelimit <= 0) {
      if (Date.now() > ratelimitReset) {
        // 24 hours have passed, reset the rate limit
        await User.updateOne(
          { clerkId: userId },
          {
            $set: {
              ratelimit: 2,
              ratelimitReset: Date.now() + 24 * 60 * 60 * 1000,
            },
          }
        );
      } else {
        return NextResponse.json(
          {
            success: false,
            message: "Rate limit exceeded, try after 24 hours",
          },
          { status: 400 }
        );
      }
    }

    const response = await getSuggestion(
      modelName,
      jobDescription.toString(),
      user.resumeText
    );

    // Decrement rate limit after successful API call
    await User.updateOne({ clerkId: userId }, { $inc: { ratelimit: -1 } });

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
