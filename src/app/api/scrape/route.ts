// app/api/scrape/route.ts
import { NextRequest, NextResponse } from "next/server";
import { scrapeLinkedInJob } from "@/lib/scrapeJob";

export async function POST(req: NextRequest) {
  const { url } = await req.json();

  if (!url) {
    return NextResponse.json({ error: "Missing job URL" }, { status: 400 });
  }

  try {
    const job = await scrapeLinkedInJob(url);

    // Format as plain text
    const txtContent = `
Title: ${job.title}
Company: ${job.company}
Location: ${job.location}
Description: ${job.description}
    `.trim();

    // Return as downloadable .txt file
    return new NextResponse(txtContent, {
      status: 200,
      headers: {
        "Content-Type": "text/plain",
        "Content-Disposition": `attachment; filename="job.txt"`,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Scraping failed", details: String(err) },
      { status: 500 }
    );
  }
}
