import { Bell } from "lucide-react";

import { createClient } from "@/lib/auth/server";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";
import LogoutButton from "./logout-button";

export default async function DashboardHeader() {
  const supabase = await createClient();

  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  console.log("SESSION:", session);
  console.log("ERROR:", error);

  const user = session?.user;

  const email = user?.email ?? "Guest";

  const initials =
    email
      .split("@")[0]
      .split(/[.\-_ ]/)
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase() || "VP";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-6">
      <div>
        <h1 className="text-xl font-bold">
          VenturePilot Dashboard
        </h1>

        <p className="text-sm text-muted-foreground">
          Welcome back.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>

        <div className="hidden text-right md:block">
          <p className="text-sm font-medium">
            {email}
          </p>

          <p className="text-xs text-muted-foreground">
            Authenticated User
          </p>
        </div>

        <Avatar className="h-9 w-9">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>

        <LogoutButton />
      </div>
    </header>
  );
}