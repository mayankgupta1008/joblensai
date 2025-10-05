import { NextRequest, NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";
import feedback from "@/models/feedback.model";
import { sendFeedback } from "@/lib/feedbackEmail";

// Force dynamic rendering for this route
export const dynamic = "force-dynamic";

interface feedbackModel {
    email: string;
    feedbackType: string;
    message: string;
}

export async function POST(request: NextRequest) {

    try {
        await connectToDB();
        const { email, feedbackType, message }: feedbackModel = await request.json();

        if (!email || !feedbackType || !message) {
            return NextResponse.json(
                { success: false, message: "All fields are required" },
                { status: 400 }
            );
        }

        const newFeedback = new feedback({
            email,
            feedbackType,
            message,
        });

        // Send feedback email
        const feedbackSent = await sendFeedback(email, feedbackType, message);

        if (!feedbackSent) {
            return NextResponse.json(
                { success: false, message: "Failed to send feedback email" },
                { status: 500 }
            );
        }

        await newFeedback.save();

        return NextResponse.json(
            { success: true, message: "Feedback submitted successfully" },
            { status: 200 }
        );
        

    } catch (error) {
        console.log("Error in feedback route", error);
        return NextResponse.json(
            {
                success: false,
                message: "Error in feedback route",
            },
            { status: 500 }
        );
    }
}