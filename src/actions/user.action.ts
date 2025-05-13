// These actions will be triggered by clerk webhook to the database

"use server";

import { connectToDB } from "@/lib/db";
import User from "@/app/models/user.model";
import { NextResponse } from "next/server";
import { UTApi } from "uploadthing/server";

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

export async function updateUserResume(
  clerkId: string,
  resumeUrl: string,
  fileKey: string
) {
  try {
    await connectToDB();
    const utapi = new UTApi();

    // First get the current user to check for existing resume
    const currentUser = await User.findOne({ clerkId });

    if (currentUser?.resumeFileKey) {
      try {
        // Delete the old file using the stored file key
        await utapi.deleteFiles(currentUser.resumeFileKey);
      } catch (error) {
        console.log("Error deleting old resume:", error);
        return NextResponse.json(
          {
            success: false,
            message: "Failed to update the resume",
          },
          { status: 500 }
        );
      }
    }

    // Update with new resume URL and file key
    const updatedUser = await User.findOneAndUpdate(
      { clerkId },
      {
        resumeLink: resumeUrl,
        resumeFileKey: fileKey,
      },
      { new: true }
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
