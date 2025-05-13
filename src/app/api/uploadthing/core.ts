import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { auth } from "@clerk/nextjs/server";
import { updateUserResume } from "@/actions/user.action";

const f = createUploadthing();

export const ourFileRouter = {
  pdfUploader: f({
    pdf: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    .middleware(async () => {
      const { userId } = await auth();

      if (!userId) throw new UploadThingError("Unauthorized");

      return { userId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      try {
        // Update user's resume in database with both URL and file key
        const response = await updateUserResume(
          metadata.userId,
          file.ufsUrl,
          file.key
        );
        const data = await response.json();

        if (!data.success) {
          throw new Error(data.message || "Failed to update user's resume");
        }

        return {
          uploadedBy: metadata.userId,
          user: data.user,
        };
      } catch (error) {
        console.error("Error updating user's resume:", error);
        throw new UploadThingError(
          "Failed to update user's resume in database"
        );
      }
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
