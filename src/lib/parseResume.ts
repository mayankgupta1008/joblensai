// Create a function to parse the resume
import { promises as fs } from "fs";
import PDFParser from "pdf2json";

export async function parseResume(tempfilepath: string): Promise<string> {
  return new Promise(async (resolve, reject) => {
    try {
      const fileBuffer = await fs.readFile(tempfilepath);
      const pdfParser = new PDFParser();

      pdfParser.parseBuffer(fileBuffer);

      pdfParser.on("pdfParser_dataReady", (data) => {
        // URL regex pattern
        const urlPattern =
          /https?:\/\/[^\s]+|www\.[^\s]+|\b[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g;

        let parsedText = data.Pages.map((page) =>
          page.Texts.map((text) => decodeURIComponent(text.R[0].T))
            .filter((text) => !urlPattern.test(text))
            .join(" ")
        ).join(" ");

        // Clean up symbols and add proper spacing
        parsedText = parsedText
          .replace(/[•◦#ïï§ã´§]/g, "") // Remove more symbol variations
          .replace(/[^\w\s\-.,:/()]/g, "") // Remove all non-alphanumeric except basic punctuation
          .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space before capital letters
          .replace(/([a-zA-Z])(:)/g, "$1 $2") // Add space before colons
          .replace(/([a-zA-Z])(\()/g, "$1 $2") // Add space before parentheses
          .replace(/\s+/g, " ") // Replace multiple spaces with single space
          .trim();

        resolve(parsedText);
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
