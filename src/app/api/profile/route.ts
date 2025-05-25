import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectToDB } from "@/lib/db";
import User from "@/models/user.model";

// Force dynamic rendering for this route
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectToDB();

    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 400,
        }
      );
    }

    const user = await User.findOne({ clerkId: userId });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        {
          status: 400,
        }
      );
    }

    // Return user details in a structured format
    return NextResponse.json(
      {
        success: true,
        user: {
          fullName: user.fullName,
          email: user.email,
          resumeUrl: user.resumeUrl,
          ratelimit: user.ratelimit,
          ratelimitReset: user.ratelimitReset,
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.log("Error in profile route", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      {
        status: 500,
      }
    );
  }
}
