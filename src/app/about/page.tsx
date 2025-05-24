import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our mission, values, and the story behind our platform. Discover how we empower job seekers to succeed in their career journeys.",
};

export default function AboutUsPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      {/* Hero / Intro */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-lg text-muted-foreground">
          Empowering job seekers to stand out and succeed.
        </p>
      </section>

      {/* Founder's Note */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-2">A Note from the Founder</h2>
        <p className="text-muted-foreground">
          Hi, I&apos;m the founder of this platform. As someone who has
          experienced the challenges of job searching firsthand, I set out to
          build tools that make it easier for job seekers to present their best
          selves and land their dream roles. Every feature is designed with your
          journey in mind—helping you create standout applications, optimize
          your CV, and boost your confidence. Thank you for letting me be a part
          of your career story!
        </p>
      </section>

      {/* Our Story */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-2">Our Story</h2>
        <p className="text-muted-foreground">
          This platform began as a solo project inspired by my own job search
          struggles. I realized there was a need for accessible, effective tools
          tailored specifically for job seekers. Today, the platform is growing,
          with new features and resources continually added to help you navigate
          the job market with confidence and clarity.
        </p>
      </section>

      {/* Values */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-center">Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Empowerment</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                My goal is to give every job seeker the tools and confidence to
                succeed.
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Accessibility</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                I believe everyone deserves access to high-quality career
                resources, no matter their background.
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Continuous Improvement</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                I listen to user feedback and constantly enhance the platform to
                better serve job seekers.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Milestones */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-2">Milestones</h2>
        <ul className="list-disc list-inside text-muted-foreground">
          <li>
            🚀 Launched the first tool to help job seekers optimize their CVs
          </li>
          <li>🌱 Growing community of users landing interviews and jobs</li>
          <li>🔮 More job search tools and resources coming soon</li>
        </ul>
      </section>

      {/* Team */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-2">About the Team</h2>
        <p className="text-muted-foreground">
          Currently, I&apos;m a solo founder, handling everything from
          development to support. As the platform grows, I hope to collaborate
          with others who share the vision of making job searching easier and
          more effective for everyone.
        </p>
      </section>

      {/* Future Vision */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Looking Ahead</h2>
        <p className="text-muted-foreground">
          This is just the beginning. I&apos;m committed to expanding the
          platform, launching new tools, and helping job seekers achieve their
          career goals every day.
        </p>
      </section>
    </div>
  );
}
