import { sendContact } from "@/lib/contactEmail";
import { NextRequest, NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";
import contact from "@/models/contact.model";

interface contactModel {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    await connectToDB();
    const { name, email, subject, message }: contactModel =
      await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    const newContact = new contact({
      name,
      email,
      subject,
      message,
    });

    const emailSent = await sendContact(name, email, subject, message);

    if (!emailSent) {
      return NextResponse.json(
        { success: false, message: "Failed to send email" },
        { status: 500 }
      );
    }

    await newContact.save();

    return NextResponse.json(
      { success: true, message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in contact route", error);
    return NextResponse.json(
      { success: false, message: "Error sending message" },
      { status: 500 }
    );
  }
}
