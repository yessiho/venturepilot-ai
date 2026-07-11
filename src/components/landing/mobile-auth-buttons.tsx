import Link from "next/link";

import { createClient } from "@/lib/auth/server";

import { Button } from "@/components/ui/button";
import LogoutButton from "@/components/dashboard/logout-button";

export default async function MobileAuthButtons() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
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
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border p-4">
        <p className="text-sm font-medium">
          {user.email}
        </p>

        <p className="text-xs text-muted-foreground">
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

      <LogoutButton />
    </div>
  );
}