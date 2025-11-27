import { NextRequest, NextResponse } from 'next/server';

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

// Singleton storage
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

export async function POST(request: NextRequest) {
  try {
    const { text, chatId, newChatId } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    if (chatId) {
      // Add message to existing chat
      const chat = store.addMessage(chatId, text);
      if (!chat) {
        return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
      }
      return NextResponse.json(chat);
    } else {
      // Create new chat with pre-generated ID
      const chat = store.createChat(text, newChatId);
      return NextResponse.json(chat);
    }
  } catch (error) {
    console.error('Error processing chat:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const chat = store.getChat(id);
      if (!chat) {
        return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
      }
      return NextResponse.json(chat);
    }

    const chats = store.getAllChats();
    return NextResponse.json(chats);
  } catch (error) {
    console.error('Error fetching chats:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
