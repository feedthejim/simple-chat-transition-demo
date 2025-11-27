"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useChat } from "../context/ChatContext";
import { createChatAction, addMessageAction } from "../actions/chat";

interface ChatInputProps {
  chatId?: string;
  newChatId?: string;
}

export default function ChatInput({ chatId, newChatId }: ChatInputProps) {
  const { currentInput, setCurrentInput, addChat, updateChat } = useChat();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = currentInput.trim();

    // Validate input
    if (!text) return;

    setIsSubmitting(true);

    try {
      if (chatId) {
        // For existing chats, add message before redirecting
        const formData = new FormData();
        formData.append("text", text);
        formData.append("chatId", chatId);

        const updatedChat = await addMessageAction(formData);
        updateChat(chatId, updatedChat);

        // Keep the text in context for loading state
        router.push(`/${chatId}`);
        router.refresh();
      } else {
        // For new chats, create immediately then redirect
        const formData = new FormData();
        formData.append("text", text);
        formData.append("newChatId", newChatId);

        const newChat = await createChatAction(formData);
        addChat(newChat);

        // Keep the text in context for loading state, then redirect
        router.push(`/${newChatId}`);
      }
    } catch (error) {
      console.error("Error submitting:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto p-4"
    >
      <div className="relative flex items-center bg-zinc-800 rounded-2xl border border-zinc-700 focus-within:border-zinc-500 transition-colors">
        <input
          type="text"
          name="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          placeholder="Message ChatGPT..."
          className="flex-1 bg-transparent px-4 py-3 text-white placeholder-zinc-500 focus:outline-none"
          autoComplete="off"
          disabled={isSubmitting}
        />
        <button
          type="submit"
          disabled={!currentInput.trim() || isSubmitting}
          className="mr-2 p-2 rounded-lg bg-white text-black disabled:bg-zinc-700 disabled:text-zinc-500 hover:bg-zinc-200 transition-colors disabled:cursor-not-allowed"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
          </svg>
        </button>
      </div>
    </form>
  );
}
