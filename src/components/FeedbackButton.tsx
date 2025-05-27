"use client";

import { useState, useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { MessageSquare, Send, Check, X } from "lucide-react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface FeedbackButtonProps {
  className?: string;
}

export function FeedbackButton({ className }: FeedbackButtonProps) {
  const [state, handleSubmit, resetForm] = useForm(
    process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID as string
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.succeeded) {
      setIsLoading(false);
      toast.success("Feedback sent successfully! Thank you for your input.");
      setIsOpen(false);
      // Reset form after successful submission
      if (formRef.current) {
        formRef.current.reset();
      }
      // Explicitly reset the Formspree hook's state
      resetForm();
    }
    if (state.errors && Object.keys(state.errors).length > 0) {
      setIsLoading(false);
      toast.error("Failed to send feedback. Please try again.");
    }
  }, [state.succeeded, state.errors, state, resetForm]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    await handleSubmit(e);
  };

  return (
    <>
      {/* Floating Feedback Button */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 h-10 px-3 sm:h-12 sm:px-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${className}`}
            aria-label="Send Feedback"
          >
            <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
            <span className="text-xs sm:text-sm font-medium">Feedback</span>
          </Button>
        </DialogTrigger>

        <DialogContent className="mx-auto w-[calc(100vw-2rem)] max-w-[90vw] sm:max-w-md sm:w-full p-4 sm:p-6 rounded-lg">
          <DialogHeader className="space-y-2">
            <DialogTitle className="flex items-center gap-2 text-lg">
              <MessageSquare className="h-5 w-5" />
              Send Feedback
            </DialogTitle>
            <DialogDescription className="text-sm">
              We&apos;d love to hear your thoughts! Your feedback helps us
              improve our service.
            </DialogDescription>
          </DialogHeader>

          <form
            ref={formRef}
            id="feedback-form"
            onSubmit={onSubmit}
            className="space-y-3 sm:space-y-4"
          >
            <div>
              <label
                htmlFor="feedback-email"
                className="block text-sm font-medium mb-1"
              >
                Email <span className="text-destructive">*</span>
              </label>
              <Input
                id="feedback-email"
                type="email"
                name="email"
                required
                placeholder="your@email.com"
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
              />
            </div>

            <div>
              <label
                htmlFor="feedback-type"
                className="block text-sm font-medium mb-1"
              >
                Feedback Type
              </label>
              <Input
                id="feedback-type"
                type="text"
                name="type"
                placeholder="Bug Report, Feature Request, General Feedback, etc."
              />
              <ValidationError
                prefix="Type"
                field="type"
                errors={state.errors}
              />
            </div>

            <div>
              <label
                htmlFor="feedback-message"
                className="block text-sm font-medium mb-1"
              >
                Message <span className="text-destructive">*</span>
              </label>
              <Textarea
                id="feedback-message"
                name="message"
                required
                placeholder="Tell us what you think, what could be improved, or report any issues you've encountered..."
                className="min-h-[120px] resize-none"
              />
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
              />
            </div>

            {/* Hidden field to identify this as feedback */}
            <input
              type="hidden"
              name="_subject"
              value="New Feedback for JobLens AI"
            />
            <input type="hidden" name="form_type" value="feedback" />

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                className="flex-1 order-2 sm:order-1"
                disabled={isLoading}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading || state.submitting}
                className="flex-1 order-1 sm:order-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Sending...
                  </>
                ) : state.succeeded ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Sent!
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Feedback
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
