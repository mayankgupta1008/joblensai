"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="mx-auto max-w-full justify-center border-t border-black/20 dark:border-white/30">
      <div className="container mx-auto px-4 py-8">
        {/* Mobile Accordion Footer */}
        <div className="md:hidden space-y-4">
          {/* Quick Links Section */}
          <div className="border-b border-black/20 dark:border-white/30">
            <button
              onClick={() => toggleSection("quickLinks")}
              className="flex w-full items-center justify-between py-4"
            >
              <h3 className="text-lg font-semibold">Quick Links</h3>
              {openSection === "quickLinks" ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
            {openSection === "quickLinks" && (
              <ul className="space-y-2 pb-4">
                <li>
                  <Link
                    href="/features"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/templates"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Templates
                  </Link>
                </li>
              </ul>
            )}
          </div>

          {/* Resources Section */}
          <div className="border-b border-black/20 dark:border-white/30">
            <button
              onClick={() => toggleSection("resources")}
              className="flex w-full items-center justify-between py-4"
            >
              <h3 className="text-lg font-semibold">Resources</h3>
              {openSection === "resources" ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
            {openSection === "resources" && (
              <ul className="space-y-2 pb-4">
                <li>
                  <Link
                    href="/blog"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/help"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            )}
          </div>

          {/* Legal Section */}
          <div className="border-b border-black/20 dark:border-white/30">
            <button
              onClick={() => toggleSection("legal")}
              className="flex w-full items-center justify-between py-4"
            >
              <h3 className="text-lg font-semibold">Legal</h3>
              {openSection === "legal" ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
            {openSection === "legal" && (
              <ul className="space-y-2 pb-4">
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookies"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Desktop Grid Footer */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {/* Quick Links */}
          <div className="mx-auto justify-center">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/features"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/templates"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Templates
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="mx-auto justify-center">
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/help"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="mx-auto justify-center">
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Full-width border */}
      <div className="w-full border-t border-black/20 dark:border-white/40" />

      {/* Copyright */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CV Tweaker Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
