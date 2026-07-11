"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { supabase } from "@/lib/auth/client";
import { Button } from "@/components/ui/button";

export default function LogoutButton() {
  const router = useRouter();

    async function handleLogout() {
      console.log("Before logout");

      const { error } = await supabase.auth.signOut();

      console.log("Logout error:", error);

      const {
        data: { session },
      } = await supabase.auth.getSession();

      console.log("Session after logout:", session);

      router.replace("/login");
      router.refresh();
    }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleLogout}
      title="Logout"
    >
      <LogOut className="h-4 w-4" />
    </Button>
  );
}