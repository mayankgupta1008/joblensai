import React from "react";

function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-3">1. Introduction</h2>
          <p className="text-gray-700">
            This Privacy Policy describes how CareerForge AI (&quot;we,&quot;
            &quot;us,&quot; or &quot;our&quot;) collects, uses, and shares your
            personal information when you use our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">
            2. Information We Collect
          </h2>
          <p className="text-gray-700 mb-2">
            We collect information that you provide directly to us, including:
          </p>
          <ul className="list-disc pl-6 text-gray-700">
            <li>Resume/CV content and information</li>
            <li>Contact information (email address)</li>
            <li>Usage data and preferences</li>
            <li>Any other information you choose to provide</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">
            3. How We Use Your Information
          </h2>
          <p className="text-gray-700 mb-2">
            We use the collected information to:
          </p>
          <ul className="list-disc pl-6 text-gray-700">
            <li>Provide and improve our CV optimization services</li>
            <li>Process and analyze your resume/CV content</li>
            <li>Communicate with you about our services</li>
            <li>Ensure the security and functionality of our platform</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">4. Data Security</h2>
          <p className="text-gray-700">
            We implement appropriate technical and organizational measures to
            protect your personal information against unauthorized access,
            alteration, disclosure, or destruction.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">5. Your Rights</h2>
          <p className="text-gray-700 mb-2">You have the right to:</p>
          <ul className="list-disc pl-6 text-gray-700">
            <li>Access your personal information</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to processing of your data</li>
            <li>Data portability</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">
            6. Cookies and Tracking
          </h2>
          <p className="text-gray-700">
            We use cookies and similar tracking technologies to improve your
            experience on our website. You can control cookie settings through
            your browser preferences.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">7. Contact Us</h2>
          <p className="text-gray-700">
            If you have any questions about this Privacy Policy, please contact
            us at [Your Contact Email].
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">
            8. Updates to This Policy
          </h2>
          <p className="text-gray-700">
            We may update this Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page
            and updating the &quot;Last Updated&quot; date.
          </p>
        </section>

        <div className="mt-8 text-sm text-gray-500">
          Last Updated: {new Date().toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
