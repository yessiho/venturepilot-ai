"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { supabase } from "@/lib/auth/client";

import { Button } from "@/components/ui/button";

type Props = {
  fullWidth?: boolean;
};

export default function LogoutButton({
  fullWidth = false,
}: Props) {
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();

    router.replace("/login");
    router.refresh();
  }

  return (
    <Button
      variant="outline"
      onClick={handleLogout}
      className={fullWidth ? "w-full" : ""}
      size={fullWidth ? "default" : "icon"}
      title="Logout"
    >
      <LogOut className="h-4 w-4" />

      {fullWidth && (
        <span className="ml-2">
          Logout
        </span>
      )}
    </Button>
  );
}