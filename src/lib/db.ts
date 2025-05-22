import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function connectToDB() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined");
    }
    if (mongoose.connection.readyState === 1) {
      console.log("Already connected to MongoDB");
      return;
    }
    await mongoose.connect(MONGODB_URI, {
      dbName: "careerforge-ai",
      bufferCommands: false,
      timeoutMS: 30000,
    });

    console.log("Connected to MongoDB");
  } catch (error: unknown) {
    console.log("Error in db connection", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
