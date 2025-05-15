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

    return new NextResponse(job.toString(), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Scraping failed", details: String(err) },
      { status: 500 }
    );
  }
}
