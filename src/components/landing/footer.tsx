import Link from "next/link";
import { GithubIcon, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-4">

          <div>
            <h3 className="text-2xl font-bold">
              VenturePilot AI
            </h3>

            <p className="mt-4 text-muted-foreground">
              Your AI Startup Co-Founder helping founders build successful businesses faster.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              Product
            </h4>

            <div className="space-y-2">
              <Link href="#features" className="block hover:text-primary">
                Features
              </Link>

              <Link href="#pricing" className="block hover:text-primary">
                Pricing
              </Link>

              <Link href="#workflow" className="block hover:text-primary">
                Workflow
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              Company
            </h4>

            <div className="space-y-2">
              <Link href="#">
                About
              </Link>

              <Link href="#">
                Contact
              </Link>

              <Link href="#">
                Blog
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              Follow Us
            </h4>

            <div className="flex gap-4">

              <GithubIcon className="cursor-pointer hover:text-primary" />

              <Twitter className="cursor-pointer hover:text-primary" />

              <Linkedin className="cursor-pointer hover:text-primary" />

            </div>

          </div>

        </div>

        <div className="mt-16 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} VenturePilot AI. All rights reserved.
        </div>

      </div>
    </footer>
  );
}