"use client";

import { UploadButton } from "@/lib/uploadthing";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export default function Home() {
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Upload Your Resume
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Upload your resume in PDF format. Maximum file size is 4MB.
        </p>

        <UploadButton
          endpoint="pdfUploader"
          onUploadBegin={() => {
            setIsUploading(true);
            toast.loading("Uploading resume...");
          }}
          onClientUploadComplete={(res) => {
            setIsUploading(false);
            toast.dismiss();

            if (res && res[0]) {
              toast.success("Resume uploaded successfully!");
              // Optionally redirect to dashboard or another page
              router.push("/user/dashboard");
            }
          }}
          onUploadError={(error: Error) => {
            setIsUploading(false);
            toast.dismiss();
            toast.error(`Upload failed: ${error.message}`);
          }}
        />

        {isUploading && (
          <div className="mt-4 text-center text-sm text-gray-500">
            Please wait while we upload your resume...
          </div>
        )}
      </div>
    </main>
  );
}
