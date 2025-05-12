// These actions will be triggered by clerk webhook

"use server";

import { connectToDB } from "@/lib/db";
import User from "@/app/models/user.model";
import { NextResponse } from "next/server";

export async function createUser(user: {
  clerkId: string;
  email: string;
  fullName: string;
  resumeLink: string;
  resumeText: string;
}) {
  try {
    await connectToDB();
    const newUser = await User.create(user);
    return NextResponse.json(
      {
        success: true,
        user: newUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create user",
      },
      { status: 500 }
    );
  }
}
