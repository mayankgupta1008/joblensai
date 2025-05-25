"use client";

import { Button } from "@/components/ui/button";

export default function FeedbackButton() {
  // You would add your feedback form logic here or trigger a modal
  const handleFeedbackClick = () => {};

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        onClick={handleFeedbackClick}
        className="shadow-lg rounded-full p-4"
      >
        Feedback
      </Button>
    </div>
  );
}
