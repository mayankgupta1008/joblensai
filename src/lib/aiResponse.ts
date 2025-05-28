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
          role: "user",
          content: [
            {
              type: "text",
              text: `You are a helpful assistant that contextually and logically analyses parsed resume text and provides direct and concise resume improvement suggestions based on the job description provided.

Please analyze the following resume against the job description and provide improvement suggestions. Format your response as follows:

• Use proper bullet points (•) instead of asterisks
• Each suggestion should be on a new line
• Keep suggestions clear and concise
• Use proper spacing between sections
• Avoid using markdown formatting or special characters
• Focus on actionable, specific recommendations
• Maintain a professional tone
• Do not include any meta-commentary or explanations

Job Description:
${jobDescription}

Resume:
${resumeText}

Please provide your analysis and suggestions:`,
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
