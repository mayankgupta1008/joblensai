import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { NextResponse } from "next/server";

export async function getSuggestion(
  modelName: string,
  jobDescription: string,
  resumeText: string
) {
  try {
    // Initialize OpenRouter and get response
    const openrouter = createOpenRouter({
      apiKey: process.env.OPENROUTER_API_KEY,
    });

    const response = await openrouter(modelName).doGenerate({
      inputFormat: "prompt",
      mode: { type: "regular" },
      prompt: [
        {
          role: "system",
          content: `You are a helpful assistant that provides direct and concise resume improvement suggestions. Provide only the final recommendations in a clear, write the answers in bullet-point format only and in the final output dont send the your thinking process text`,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Job Description: ${jobDescription}
              Resume: ${resumeText}
              Analyze the job description and the resume and provide a bullet-point list of specific recommendations to improve this resume according to the job description. Explain the reason for each recommendation and mention simple and short examples.`,
            },
          ],
        },
      ],

      temperature: 0.3,
    });

    if (!response.text) {
      return NextResponse.json(
        { success: false, message: "No response from AI" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: response.text,
    });
  } catch (error) {
    console.error("Error in getSuggestion:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
