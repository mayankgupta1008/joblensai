// app/api/scrape/route.ts
import { NextRequest, NextResponse } from "next/server";
import { scrapeLinkedInJob } from "@/lib/scrapeJobPost";

export async function POST(req: NextRequest) {
  const { jobUrl } = await req.json();

  if (!jobUrl) {
    return NextResponse.json({ error: "Missing job URL" }, { status: 400 });
  }

  try {
    const job = await scrapeLinkedInJob(jobUrl);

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
