"use client";

import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";

interface ContactFormProps {
  className?: string;
}

export function ContactForm({ className }: ContactFormProps) {
  const [state, handleSubmit] = useForm(
    process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID as string
  );

  // Track previous state to prevent duplicate toasts
  const prevStateRef = useRef({ succeeded: false, submitting: false });

  useEffect(() => {
    const prevState = prevStateRef.current;

    // Only show success toast when succeeded changes from false to true
    if (state.succeeded && !prevState.succeeded) {
      toast.success("Message sent successfully!");
    }

    // Only show error toast when submission fails (was submitting, now not submitting, and has errors)
    if (
      prevState.submitting &&
      !state.submitting &&
      !state.succeeded &&
      state.errors &&
      Object.keys(state.errors).length > 0
    ) {
      toast.error("Failed to send message. Please try again.");
    }

    // Update previous state
    prevStateRef.current = {
      succeeded: state.succeeded,
      submitting: state.submitting,
    };
  }, [state.succeeded, state.submitting, state.errors]);

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Name
              <span className="text-red-500"> *</span>
            </label>
            <Input
              id="name"
              type="text"
              name="name"
              required
              placeholder="John Doe"
            />
            <ValidationError prefix="Name" field="name" errors={state.errors} />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
              <span className="text-red-500"> *</span>
            </label>
            <Input
              id="email"
              type="email"
              name="email"
              required
              placeholder="john@example.com"
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="inquiry_subject"
            className="block text-sm font-medium mb-1"
          >
            Subject
            <span className="text-red-500"> *</span>
          </label>
          <Input
            id="inquiry_subject"
            type="text"
            name="inquiry_subject"
            required
            placeholder="How can we help you?"
          />
          <ValidationError
            prefix="Subject"
            field="inquiry_subject"
            errors={state.errors}
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            Message
            <span className="text-red-500"> *</span>
          </label>
          <Textarea
            id="message"
            name="message"
            required
            placeholder="Type your message here..."
            className="min-h-[150px]"
          />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />
        </div>

        {/* Hidden fields to identify this as contact form */}
        <input
          type="hidden"
          name="_subject"
          value="New Contact Message from JobLens AI"
        />
        <input type="hidden" name="form_type" value="contact" />

        <Button type="submit" disabled={state.submitting} className="w-full">
          {state.submitting && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          {state.submitting ? "Sending..." : "Send Message"}
        </Button>
      </div>
    </form>
  );
}
