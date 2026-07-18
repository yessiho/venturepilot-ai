"use client";

import { useState } from "react";

import { askCopilotAction } from "@/actions/ask-copilot";

import CopilotChat from "./copilot-chat";
import CopilotInput from "./copilot-input";
import CopilotSuggestions from "./copilot-suggestions";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Props = {
  projectId: string;
};

export default function CopilotPanel({
  projectId,
}: Props) {
  const [messages, setMessages] =
    useState<ChatMessage[]>([
      {
        role: "assistant",
        content:
          "👋 Hi! I'm VenturePilot AI.\n\nAsk me anything about your startup, business model, fundraising, customers, pricing, growth, or your coach tasks.",
      },
    ]);

  const [loading, setLoading] =
    useState(false);

  async function sendMessage(
    question: string
  ) {
    if (!question.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: question,
      },
    ]);

    setLoading(true);

    try {
      const answer =
        await askCopilotAction(
          projectId,
          question
        );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, something went wrong while contacting VenturePilot AI.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <div className="flex h-[700px] flex-col rounded-2xl border bg-card">

      <CopilotChat
        messages={messages}
        loading={loading}
      />

      <CopilotSuggestions
        onSelect={sendMessage}
      />

      <CopilotInput
        onSend={sendMessage}
        loading={loading}
      />

    </div>
  );
}