import Link from "next/link";
import { Rocket } from "lucide-react";

import { createClient } from "@/lib/auth/server";

import LandingAuthButtons from "./landing-auth-buttons";
import MobileMenu from "./mobile-menu";

export default async function Navbar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="rounded-lg bg-primary p-2 text-primary-foreground">
            <Rocket className="h-5 w-5" />
          </div>

          <div>
            <p className="font-bold">
              VenturePilot
            </p>

            <p className="text-xs text-muted-foreground">
              AI Venture Builder
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#features">Features</Link>
          <Link href="#workflow">Workflow</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#faq">FAQ</Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <LandingAuthButtons user={user} />
          </div>

          <MobileMenu user={user} />
        </div>
      </div>
    </header>
  );
}