'use server';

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

class ChatStore {
  private static instance: ChatStore;
  private chats: Map<string, Chat>;

  private constructor() {
    this.chats = new Map();
  }

  static getInstance(): ChatStore {
    if (!ChatStore.instance) {
      ChatStore.instance = new ChatStore();
    }
    return ChatStore.instance;
  }

  createChat(text: string, id?: string): Chat {
    const chatId = id || Math.random().toString(36).substring(2, 9);
    const message: Message = {
      id: Math.random().toString(36).substring(2, 9),
      text,
      timestamp: Date.now(),
    };
    const chat: Chat = {
      id: chatId,
      messages: [message],
      title: text.substring(0, 50) + (text.length > 50 ? '...' : ''),
    };
    this.chats.set(chatId, chat);
    return chat;
  }

  getChat(id: string): Chat | undefined {
    return this.chats.get(id);
  }

  getAllChats(): Chat[] {
    return Array.from(this.chats.values());
  }

  addMessage(chatId: string, text: string): Chat | undefined {
    const chat = this.chats.get(chatId);
    if (!chat) return undefined;

    const message: Message = {
      id: Math.random().toString(36).substring(2, 9),
      text,
      timestamp: Date.now(),
    };
    chat.messages.push(message);
    this.chats.set(chatId, chat);
    return chat;
  }
}

const store = ChatStore.getInstance();

export async function createChatAction(formData: FormData) {
  const text = formData.get('text') as string;
  const newChatId = formData.get('newChatId') as string;

  if (!text) {
    throw new Error('Text is required');
  }

  const chat = store.createChat(text, newChatId);
  return chat;
}

export async function addMessageAction(formData: FormData) {
  const text = formData.get('text') as string;
  const chatId = formData.get('chatId') as string;

  if (!text || !chatId) {
    throw new Error('Text and chatId are required');
  }

  const chat = store.addMessage(chatId, text);
  if (!chat) {
    throw new Error('Chat not found');
  }

  return chat;
}

export async function getChatAction(chatId: string) {
  const chat = store.getChat(chatId);
  if (!chat) {
    throw new Error('Chat not found');
  }
  return chat;
}

export async function getAllChatsAction() {
  return store.getAllChats();
}
