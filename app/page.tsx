"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ChatInput from "./components/ChatInput";

const newChatId = Math.random().toString(36).substring(2, 9);

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Prefetch the chat route
    router.prefetch(`/${newChatId}`);
  }, [router]);

  return (
    <div className="flex flex-col h-screen bg-zinc-950">
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-zinc-400">
          <h1 className="text-4xl font-semibold mb-4 text-white">Chat Demo</h1>
          <p className="text-lg">Start a new conversation</p>
        </div>
      </div>
      <div className="pb-8">
        <ChatInput newChatId={newChatId} />
      </div>
    </div>
  );
}
