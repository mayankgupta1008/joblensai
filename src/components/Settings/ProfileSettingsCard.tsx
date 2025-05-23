"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, FileText } from "lucide-react";
import { UploadButton } from "@/lib/uploadthing";
import toast from "react-hot-toast";

interface ProfileData {
  fullName: string;
  email: string;
  resumeUrl: string | null;
  ratelimit: number;
  ratelimitReset: number;
}

function ProfileSettings() {
  const { isLoaded } = useUser();
  const [isLoading, setIsLoading] = useState(true);
  const [profileData, setProfileData] = useState<ProfileData>({
    fullName: "",
    email: "",
    resumeUrl: null,
    ratelimit: 0,
    ratelimitReset: 0,
  });

  // Function to format time remaining
  const formatTimeRemaining = (resetTime: number) => {
    const now = Date.now();
    const timeLeft = resetTime - now;

    if (timeLeft <= 0) return "Reset now";

    const hours = Math.floor(timeLeft / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  // State for countdown timer
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const response = await fetch("/api/profile");
        const data = await response.json();

        if (data.success) {
          setProfileData({
            fullName: data.user.fullName,
            email: data.user.email,
            resumeUrl: data.user.resumeUrl,
            ratelimit: data.user.ratelimit,
            ratelimitReset: data.user.ratelimitReset,
          });
        } else {
          console.error("Failed to fetch profile data:", data.message);
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isLoaded) {
      fetchProfileData();
    }
  }, [isLoaded]);

  // Update countdown timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(formatTimeRemaining(profileData.ratelimitReset));
    }, 1000);

    return () => clearInterval(timer);
  }, [profileData.ratelimitReset]);

  if (!isLoaded || isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <div className="text-sm text-muted-foreground">
                {profileData.fullName}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Email</Label>
              <div className="text-sm text-muted-foreground">
                {profileData.email}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Rate Limit</Label>
              <div className="text-sm text-muted-foreground">
                {profileData.ratelimit} requests remaining
                {profileData.ratelimit <= 0 && (
                  <div className="mt-1 text-sm text-muted-foreground">
                    Resets in: {timeRemaining}
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resume</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profileData.resumeUrl ? (
              <div className="flex flex-col gap-4">
                <div className="text-sm text-muted-foreground">
                  Resume is uploaded and available
                </div>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    profileData.resumeUrl &&
                    window.open(profileData.resumeUrl, "_blank")
                  }
                >
                  <FileText className="mr-2 h-4 w-4" />
                  View Resume
                </Button>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                No resume uploaded yet
              </div>
            )}

            <div className="flex flex-col gap-2">
              <UploadButton
                endpoint="pdfUploader"
                className="mt-4 ut-button:bg-primary ut-button:text-white ut-button:hover:bg-primary/90 dark:ut-button:bg-primary/90 dark:ut-button:text-black dark:ut-button:hover:bg-primary"
                onClientUploadComplete={() => {
                  toast.success("Resume uploaded successfully");
                  // Refresh profile data
                  fetch("/api/profile")
                    .then((res) => res.json())
                    .then((data) => {
                      if (data.success) {
                        setProfileData({
                          ...profileData,
                          resumeUrl: data.user.resumeUrl,
                        });
                      }
                    });
                }}
                onUploadError={(error: Error) => {
                  toast.error(error.message);
                }}
              />
              <p className="text-sm text-muted-foreground">
                Upload your resume in PDF format. Max size of 4MB.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ProfileSettings;
