// These actions will be triggered by clerk webhook to the database

"use server";

// added a comment

import { connectToDB } from "@/lib/db";
import User from "@/models/user.model";
import { NextResponse } from "next/server";
import { UTApi } from "uploadthing/server";
import { parseResume } from "@/lib/parseResume";
import path from "path";
import os from "os";
import { promises as fs } from "fs";

export async function createUser(user: {
  clerkId: string;
  email: string;
  fullName: string;
  resumeUrl: string;
  resumeText: string;
  resumeTextLength: number;
  ratelimit: number;
  ratelimitReset: number;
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
    const utapi = new UTApi(); // Create a new UTApi instance
    const deletedUser = await User.findOneAndDelete({ clerkId });

    if (deletedUser?.resumeFileKey) {
      try {
        const fileKey = String(deletedUser.resumeFileKey);

        await utapi.deleteFiles([fileKey]);
      } catch (error) {
        console.log("Error deleting resume", error);
      }
    }

    console.log("Reached here");
    return NextResponse.json(
      {
        success: true,
        message: "User deleted successfully",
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
        await utapi.deleteFiles(currentUser.resumeFileKey);
      } catch (error) {
        console.log("Error deleting old resume:", error);
      }
    }

    // Update with new resume URL and file key
    const updatedUser = await User.findOneAndUpdate(
      { clerkId },
      {
        resumeUrl: resumeUrl.trim(),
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

    // Download the PDF file from the URL and parse it
    try {
      // Fetch the PDF from the URL
      const resumeBuffer = await fetch(resumeUrl).then((res) =>
        res.arrayBuffer()
      );

      // Create a temporary file path
      const tempFilePath = path.join(os.tmpdir(), `resume-${clerkId}.pdf`);

      // Write the buffer to the temp file
      await fs.writeFile(tempFilePath, Buffer.from(resumeBuffer));

      // Parse the resume
      const resumeText = await parseResume(tempFilePath);

      // Clean up the temp file
      await fs.unlink(tempFilePath);

      // Update the resume text in the database
      const updatedUser = await updateUserResumeText(clerkId, resumeText);

      if (!updatedUser) {
        return NextResponse.json(
          {
            success: false,
            message: "Failed to update resume text",
          },
          { status: 500 }
        );
      }

      return NextResponse.json(
        {
          success: true,
          user: updatedUser,
          resumeText,
        },
        { status: 200 }
      );
    } catch (parseError) {
      console.log("Error parsing resume:", parseError);
      // Return success even if parsing fails, since the upload itself succeeded
      return NextResponse.json(
        {
          success: true,
          user: updatedUser,
          parseError: "Failed to parse resume text",
        },
        { status: 200 }
      );
    }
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

export async function updateUserResumeText(
  clerkId: string,
  resumeText: string
) {
  try {
    await connectToDB();
    const resumeTextLength = resumeText.length;
    const updatedUser = await User.findOneAndUpdate(
      { clerkId },
      {
        resumeText,
        resumeTextLength,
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
    console.log("Error in updateUserResumeText action", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update resume text",
      },
      { status: 500 }
    );
  }
}
