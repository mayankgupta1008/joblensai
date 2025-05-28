import { clerkClient, WebhookEvent } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { Webhook } from "svix";
import { createUser, deleteUser } from "@/actions/user.action";

// Force dynamic rendering for this route
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    return NextResponse.json(
      {
        success: false,
        message: "Webhook secret is not set",
      },
      { status: 500 }
    );
  }

  const headersPayload = headers();
  const svix_id = headersPayload.get("svix-id");
  const svix_signature = headersPayload.get("svix-signature");
  const svix_timestamp = headersPayload.get("svix-timestamp");

  if (!svix_id || !svix_signature || !svix_timestamp) {
    return NextResponse.json(
      {
        success: false,
        message: "Missing svix headers",
      },
      { status: 400 }
    );
  }

  const payload = await request.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (error) {
    console.error("Error: Could not verify webhook:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error in clerk webhook",
      },
      { status: 500 }
    );
  }

  const { id } = evt.data;
  const eventType = evt.type;

  // Handle user creation
  if (eventType === "user.created") {
    const { id, email_addresses, first_name, last_name } = evt.data;
    const user = {
      clerkId: id,
      email: email_addresses[0].email_address,
      fullName: first_name + " " + last_name,
      resumeUrl: "",
      resumeText: "",
      resumeTextLength: 0,
      ratelimit: 2,
      ratelimitReset: Date.now() + 24 * 60 * 60 * 1000,
    };

    console.log("Creating user:", user);
    const response = await createUser(user);
    const data = await response.json();
    const newUser = data.user;

    if (newUser) {
      const clerkClientInstance = await clerkClient();
      await clerkClientInstance.users.updateUserMetadata(id, {
        publicMetadata: {
          userId: newUser._id,
        },
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "User created",
      },
      { status: 200 }
    );
  }

  // Handle user deletion
  if (eventType === "user.deleted") {
    console.log("Processing user deletion for ID:", id);
    try {
      if (!id) {
        throw new Error("User ID is undefined");
      }
      const response = await deleteUser(id);
      const data = await response.json();
      console.log("User deletion response:", data);

      return NextResponse.json(
        {
          success: true,
          message: "User deleted successfully",
          user: data.user,
        },
        { status: 200 }
      );
    } catch (error) {
      console.error("Error deleting user:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Failed to delete user",
        },
        { status: 500 }
      );
    }
  }

  return NextResponse.json(
    {
      success: true,
      message: "Webhook received",
    },
    { status: 200 }
  );
}
