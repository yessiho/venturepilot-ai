"use client";

import Link from "next/link";
import { useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import LogoutButton from "@/components/dashboard/logout-button";

type Props = {
  user: User | null;
};

export default function MobileMenu({
  user,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </Button>

      {open && (
        <div className="absolute left-0 top-16 w-full border-b bg-background shadow-xl">
          <div className="space-y-6 p-6">
            <nav className="flex flex-col gap-4">
              <Link
                href="#features"
                onClick={() => setOpen(false)}
              >
                Features
              </Link>

              <Link
                href="#workflow"
                onClick={() => setOpen(false)}
              >
                Workflow
              </Link>

              <Link
                href="#pricing"
                onClick={() => setOpen(false)}
              >
                Pricing
              </Link>

              <Link
                href="#faq"
                onClick={() => setOpen(false)}
              >
                FAQ
              </Link>
            </nav>

            <div className="border-t pt-6">
              {!user ? (
                <div className="space-y-3">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <Link href="/login">
                      Sign In
                    </Link>
                  </Button>

                  <Button
                    asChild
                    className="w-full"
                  >
                    <Link href="/signup">
                      Get Started
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="font-medium">
                      {user.email}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Signed in
                    </p>
                  </div>

                  <Button
                    asChild
                    className="w-full"
                  >
                    <Link href="/dashboard">
                      Dashboard
                    </Link>
                  </Button>

                  <LogoutButton fullWidth />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}