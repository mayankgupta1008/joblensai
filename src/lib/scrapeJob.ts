// lib/scrapeJob.ts
import puppeteer from "puppeteer";

export interface JobData {
  title: string;
  company: string;
  location: string;
  description: string;
}

export async function scrapeLinkedInJob(url: string): Promise<JobData> {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2" });

  // Extract job data
  const job = await page.evaluate(() => {
    const title = document.querySelector("h1")?.textContent?.trim() || "";
    const company =
      document
        .querySelector(".topcard__org-name-link, .topcard__flavor")
        ?.textContent?.trim() || "";
    const location =
      document.querySelector(".topcard__flavor--bullet")?.textContent?.trim() ||
      "";
    const description =
      document
        .querySelector(".show-more-less-html__markup")
        ?.textContent?.trim() || "";
    return { title, company, location, description };
  });

  await browser.close();
  return job;
}
