"use client";

import { ScrollArea } from "@/components/ui/scroll-area";

import CopilotMessage from "./copilot-message";

import type { ChatMessage } from "./copilot-panel";

type Props = {
  messages: ChatMessage[];
  loading: boolean;
};

export default function CopilotChat({
  messages,
  loading,
}: Props) {
  return (
    <ScrollArea className="flex-1 p-6">

      <div className="space-y-4">

        {messages.map((message, index) => (
          <CopilotMessage
            key={index}
            role={message.role}
            content={message.content}
          />
        ))}

        {loading && (
          <CopilotMessage
            role="assistant"
            content="Thinking..."
            loading
          />
        )}

      </div>

    </ScrollArea>
  );
}