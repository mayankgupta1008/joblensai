import { NextRequest, NextResponse } from "next/server";
import { getSuggestion } from "@/lib/aiResponse";

export async function POST(request: NextRequest) {
  try {
    const { modelName, jobUrl } = await request.json();

    const response = await getSuggestion(modelName, jobUrl);
    return response; // This will be a NextResponse with the complete text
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
