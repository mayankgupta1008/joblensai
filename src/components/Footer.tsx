"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Linkedin } from "lucide-react";
import Image from "next/image";

function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="mx-auto max-w-full justify-center border-t border-black/20 dark:border-white/30">
      {/* Founder Testimonial Section */}
      <div className="w-full flex flex-col items-center py-10 px-4 bg-gradient-to-b from-gray-50 via-white to-transparent dark:from-gray-900 dark:via-black">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 tracking-tight">
          Meet The Founder
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <Image
            src="/founder.png"
            alt=""
            className="w-20 h-20 md:w-24 md:h-24 rounded-full shadow-lg object-cover border-2 border-primary mb-3 md:mb-0 justify-center"
            width={300}
            height={300}
          />
          <div className="text-center md:text-left max-w-xl">
            <p className="text-lg md:text-xl italic mb-2 text-muted-foreground">
              “Building CareerForge AI was about empowering job seekers to make
              data-driven decisions. Our mission is to simplify job search for
              everyone, with tools that are as intuitive as they are powerful.”
            </p>
            <span className="block font-semibold text-primary">
              Mayank Gupta
            </span>
            <span className="block text-sm text-muted-foreground">
              Founder & Product Architect, CareerForge AI
            </span>
            <Link
              href="https://www.linkedin.com/in/mayankgupta10082000/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mt-1"
            >
              <Linkedin className="h-4 w-4" />
              Connect with me on LinkedIn
            </Link>
          </div>
        </div>
      </div>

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
                    href="/about"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Contact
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
                    href="/usage"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    How to use?
                  </Link>
                </li>
                <li>
                  <Link
                    href="/feedback"
                    className="text-sm text-muted-foreground hover:text-primary block py-2"
                  >
                    Feedback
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
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Contact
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
                  href="/how-to-use"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  How to use?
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
            © {new Date().getFullYear()} CareerForge AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
