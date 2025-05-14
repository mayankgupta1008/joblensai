import { NextResponse } from "next/server";
import { parseResume } from "@/lib/parseResume";
import path from "path";

export async function POST() {
  // Replace 'resume.pdf' with your actual file name in the public folder
  const filePath = path.join(process.cwd(), "public", "resume.pdf");

  const parsedText = await parseResume(filePath);

  return NextResponse.json({ parsedText }, { status: 200 });
}
