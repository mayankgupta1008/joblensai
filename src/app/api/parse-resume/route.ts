import { NextResponse } from "next/server";
import { parseResume } from "@/lib/parseResume";
import path from "path";
import os from "os";
import fs from "fs";
import { auth } from "@clerk/nextjs/server";
import { connectToDB } from "@/lib/db";
import User from "@/app/models/user.model";
import { updateUserResumeText } from "@/actions/user.action";

export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 400 });
    }

    await connectToDB();

    const user = await User.findOne({ clerkId: userId });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 400 });
    }

    const resumeUrl = user.resumeUrl;

    const resumeBuffer = await fetch(resumeUrl).then((res) =>
      res.arrayBuffer()
    );

    // Create a temporary file path
    const tempFilePath = path.join(os.tmpdir(), `resume-${userId}.pdf`);

    // Write the buffer to the temp file
    await fs.promises.writeFile(tempFilePath, Buffer.from(resumeBuffer));

    const parsedResume = await parseResume(tempFilePath);

    // Clean up the temp file
    await fs.promises.unlink(tempFilePath);

    await updateUserResumeText(userId, parsedResume);

    return NextResponse.json({ parsedResume }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Failed to parse resume" },
      { status: 500 }
    );
  }
}
