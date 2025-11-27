'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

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

interface ChatContextType {
  chats: Chat[];
  currentInput: string;
  setCurrentInput: (input: string) => void;
  addChat: (chat: Chat) => void;
  updateChat: (id: string, chat: Chat) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentInput, setCurrentInput] = useState('');

  const addChat = (chat: Chat) => {
    setChats((prev) => [...prev, chat]);
  };

  const updateChat = (id: string, chat: Chat) => {
    setChats((prev) => prev.map((c) => (c.id === id ? chat : c)));
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        currentInput,
        setCurrentInput,
        addChat,
        updateChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
