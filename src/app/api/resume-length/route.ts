import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";
import User from "@/models/user.model";
import { auth } from "@clerk/nextjs/server";

export async function GET() {
  try {
    await connectToDB();
    const { userId } = await auth();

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

    return NextResponse.json({
      success: true,
      resumeTextLength: user.resumeTextLength,
    });
  } catch (error) {
    console.log("Error in resume-length route", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
