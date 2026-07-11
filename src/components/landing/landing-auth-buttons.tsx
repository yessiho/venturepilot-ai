"use client";

import Link from "next/link";
import type { User } from "@supabase/supabase-js";

import { Button } from "@/components/ui/button";
import LogoutButton from "@/components/dashboard/logout-button";

type Props = {
  user: User | null;
};

export default function LandingAuthButtons({
  user,
}: Props) {
  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <Button
          asChild
          variant="ghost"
        >
          <Link href="/login">
            Sign In
          </Link>
        </Button>

        <Button asChild>
          <Link href="/signup">
            Get Started
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Button
        asChild
        variant="outline"
      >
        <Link href="/dashboard">
          Dashboard
        </Link>
      </Button>

      <span className="hidden text-sm text-muted-foreground lg:block">
        {user.email}
      </span>

      <LogoutButton />
    </div>
  );
}