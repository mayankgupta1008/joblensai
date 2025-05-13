// These actions will be triggered by clerk webhook to the database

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
    console.log("Error in createUser action", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create user",
      },
      { status: 500 }
    );
  }
}

export async function deleteUser(clerkId: string) {
  try {
    await connectToDB();
    const deletedUser = await User.findOneAndDelete({ clerkId });
    console.log("Reached here");
    return NextResponse.json(
      {
        success: true,
        user: deletedUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in deleteUser action", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete user",
      },
      { status: 500 }
    );
  }
}

export async function updateUserResume(clerkId: string, resumeUrl: string) {
  try {
    await connectToDB();

    // Find and update the user's resume link
    const updatedUser = await User.findOneAndUpdate(
      { clerkId },
      { resumeLink: resumeUrl },
      { new: true } // This option returns the updated document
    );

    if (!updatedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        user: updatedUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in updateUserResume action", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update resume",
      },
      { status: 500 }
    );
  }
}
