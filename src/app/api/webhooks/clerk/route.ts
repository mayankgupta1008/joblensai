import { clerkClient, WebhookEvent } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { Webhook } from "svix";
import { createUser } from "@/actions/user.action";

export async function POST(request: NextRequest) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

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

  console.log("svix_id", svix_id);
  console.log("svix_signature", svix_signature);
  console.log("svix_timestamp", svix_timestamp);

  const payload = await request.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent | undefined;

  try {
    evt = wh.verify(body, {
      svix_id,
      svix_signature,
      svix_timestamp,
    }) as WebhookEvent;
  } catch (error) {
    console.log("Error in clerk webhook", error);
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

  // Create user in mongooDB
  if (eventType === "user.created") {
    const { id, email_addresses, first_name, last_name } = evt.data;
    const user = {
      clerkId: id,
      email: email_addresses[0].email_address,
      fullName: first_name + " " + last_name,
      resumeLink: "",
      resumeText: "",
    };

    console.log(user);
    const response = await createUser(user);
    const data = await response.json();
    const newUser = data.user;

    // This code updates the Clerk user's metadata with our MongoDB user ID
    // This is important because it creates a link between Clerk's authentication system
    // and our database, allowing us to easily find our user data when we only have the Clerk ID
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

  console.log(`Webhook with ${id} and type ${eventType}`);
  console.log("Webhook body", body);

  return NextResponse.json(
    {
      success: true,
      message: "Webhook received",
    },
    { status: 200 }
  );
}
