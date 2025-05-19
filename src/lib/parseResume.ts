// Create a function to parse the resume
import { promises as fs } from "fs";
import PDFParser from "pdf2json";
import { PIIRemover } from "@/lib/piiRemover";

export async function parseResume(tempfilepath: string): Promise<string> {
  return new Promise(async (resolve, reject) => {
    try {
      const fileBuffer = await fs.readFile(tempfilepath);
      const pdfParser = new PDFParser();
      const piiRemover = new PIIRemover();

      pdfParser.parseBuffer(fileBuffer);

      pdfParser.on("pdfParser_dataReady", async (data) => {
        let parsedText = data.Pages.map((page) =>
          page.Texts.map((text) => decodeURIComponent(text.R[0].T)).join(" ")
        ).join(" ");

        // Clean up symbols and add proper spacing
        parsedText = parsedText
          .replace(/[•◦#ïï§ã´§]/g, "")
          .replace(/[^\w\s\-.,:/()]/g, "")
          .replace(/([a-z])([A-Z])/g, "$1 $2")
          .replace(/([a-zA-Z])(:)/g, "$1 $2")
          .replace(/([a-zA-Z])(\()/g, "$1 $2")
          .replace(/\s+/g, " ")
          .trim();

        // Remove PII
        const cleanedText = await piiRemover.removePII(parsedText);

        console.log(cleanedText);

        resolve(cleanedText);
      });

      pdfParser.on("pdfParser_dataError", (error) => {
        reject(error);
      });
    } catch (error) {
      console.log("Error in parseResume", error);
      reject(error);
    }
  });
}
