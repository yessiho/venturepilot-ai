"use client";

import { useState } from "react";
import { SendHorizonal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  loading?: boolean;
  onSend: (message: string) => void;
};

export default function CopilotInput({
  loading = false,
  onSend,
}: Props) {
  const [message, setMessage] =
    useState("");

  function handleSend() {
    const value = message.trim();

    if (!value) return;

    onSend(value);

    setMessage("");
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();

      handleSend();
    }
  }

  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">

      <div className="flex gap-3">

        <Textarea
          value={message}
          disabled={loading}
          placeholder="Ask VenturePilot AI anything about your startup..."
          className="min-h-[80px] resize-none"
          onChange={(event) =>
            setMessage(
              event.target.value
            )
          }
          onKeyDown={handleKeyDown}
        />

        <Button
          className="self-end"
          disabled={
            loading ||
            message.trim().length === 0
          }
          onClick={handleSend}
        >
          <SendHorizonal className="h-4 w-4" />
        </Button>

      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Press <kbd>Enter</kbd> to send •{" "}
        <kbd>Shift + Enter</kbd> for a new
        line.
      </p>

    </div>
  );
}