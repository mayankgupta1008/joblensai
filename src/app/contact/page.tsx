import { ContactForm } from "@/components/ContactForm";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have questions or feedback? Reach out to us through our contact form. We value your input and will respond as soon as possible.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-muted-foreground">
          Have questions? We&apos;d love to hear from you. Send us a message and
          we&apos;ll respond as soon as possible.
        </p>
      </div>

      <div className="bg-card rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
        <ContactForm />
      </div>
    </div>
  );
}
