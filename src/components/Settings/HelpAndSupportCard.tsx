import React from "react";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";

function HelpAndSupportCard() {
  const router = useRouter();

  const handleHelp = () => {
    router.push("/help");
  };

  const handleContactUs = () => {
    router.push("/contact");
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border p-4">
        <h3 className="text-lg font-semibold">Need Help?</h3>
        <p className="text-sm text-muted-foreground mt-2">
          Our support team is here to help you with any questions or issues you
          may have.
        </p>
        <div className="mt-4 space-y-2">
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleHelp}
          >
            <HelpCircle className="mr-2 h-4 w-4" />
            View Help Center
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleContactUs}
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}

export default HelpAndSupportCard;
