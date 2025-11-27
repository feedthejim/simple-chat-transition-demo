"use client";

import { useEffect } from "react";
import ChatInput from "../components/ChatInput";
import { useChat } from "../context/ChatContext";

interface Message {
  id: string;
  text: string;
  timestamp: number;
}

interface Chat {
  id: string;
  messages: Message[];
  title: string;
}

function ChatBubble({ text }: { text: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-zinc-400"
          >
            <path
              fillRule="evenodd"
              d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="flex-1">
          <div className="text-white">{text}</div>
          <div className="text-xs text-zinc-500 mt-1">
            {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatLoadingFallback() {
  const { currentInput } = useChat();

  return (
    <div className="flex flex-col h-screen bg-zinc-950">
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {currentInput && <ChatBubble text={currentInput} />}
        </div>
      </div>
      <div className="pb-8">
        <div className="w-full max-w-3xl mx-auto p-4">
          <div className="relative flex items-center bg-zinc-800 rounded-2xl border border-zinc-700 opacity-50">
            <div className="flex-1 px-4 py-3 text-zinc-500">
              Message ChatGPT...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatPageClient({
  chatId,
  chatData,
}: {
  chatId: string;
  chatData: any;
}) {
  const { chats, setCurrentInput } = useChat();

  // Find the chat from context
  const chat = chats.find((c) => c.id === chatId);

  // Clear the input when component mounts
  useEffect(() => {
    setCurrentInput("");
  }, [setCurrentInput]);

  if (!chat) {
    return (
      <div className="flex items-center justify-center h-screen bg-zinc-950">
        <div className="text-zinc-400">Chat not found</div>
      </div>
    );
  }

  // Show the real chat
  return (
    <div className="flex flex-col h-screen bg-zinc-900">
      <div className="border-b border-zinc-700 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-lg font-semibold text-white">{chat.title}</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {chat.messages.map((message) => (
            <ChatBubble key={message.id} text={message.text} />
          ))}
        </div>
      </div>
      <div className="pb-8 border-t border-zinc-700 pt-4">
        <ChatInput chatId={chatId} />
      </div>
    </div>
  );
}
