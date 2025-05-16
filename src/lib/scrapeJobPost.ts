import puppeteer from "puppeteer";
export interface JobData {
  title: string;
  company: string;
  location: string;
  description: string;
  toString: () => string;
}

export async function scrapeLinkedInJob(jobUrl: string): Promise<JobData> {
  try {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(jobUrl, { waitUntil: "networkidle2" });

    // Extract job data
    const job = await page.evaluate(() => {
      const title = document.querySelector("h1")?.textContent?.trim() || "";
      const company =
        document
          .querySelector(".topcard__org-name-link, .topcard__flavor")
          ?.textContent?.trim() || "";
      const location =
        document
          .querySelector(".topcard__flavor--bullet")
          ?.textContent?.trim() || "";
      const description =
        document
          .querySelector(".show-more-less-html__markup")
          ?.textContent?.trim() || "";

      return { title, company, location, description };
    });

    await browser.close();

    // Convert job data to a single string
    const jobString = `
Title: ${job.title}
Company: ${job.company}
Location: ${job.location}
Description: ${job.description}
  `.trim();

    return {
      ...job,
      toString: () => jobString,
    };
  } catch (error) {
    console.log("Error in scrapeLinkedInJob", error);
    return {
      title: "",
      company: "",
      location: "",
      description: "",
      toString: () => "Error: Failed to scrape job data",
    };
  }
}
