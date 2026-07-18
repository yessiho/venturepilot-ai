"use client";

import { Bot, User } from "lucide-react";

import { cn } from "@/lib/utils";

type Props = {
  role: "assistant" | "user";
  content: string;
  loading?: boolean;
};

export default function CopilotMessage({
  role,
  content,
  loading = false,
}: Props) {
  const isAssistant =
    role === "assistant";

  return (
    <div
      className={cn(
        "flex w-full gap-3",
        isAssistant
          ? "justify-start"
          : "justify-end"
      )}
    >
      {isAssistant && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Bot className="h-5 w-5" />
        </div>
      )}

      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3 shadow-sm",
          isAssistant
            ? "bg-muted text-foreground"
            : "bg-primary text-primary-foreground"
        )}
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-bounce rounded-full bg-current" />
            <span
              className="h-2 w-2 animate-bounce rounded-full bg-current"
              style={{
                animationDelay: "0.15s",
              }}
            />
            <span
              className="h-2 w-2 animate-bounce rounded-full bg-current"
              style={{
                animationDelay: "0.3s",
              }}
            />
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-sm leading-7">
            {content}
          </p>
        )}
      </div>

      {!isAssistant && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
          <User className="h-5 w-5" />
        </div>
      )}
    </div>
  );
}