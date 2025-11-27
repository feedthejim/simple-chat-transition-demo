'use client';

import Link from 'next/link';
import { useChat } from '../context/ChatContext';

export default function Sidebar() {
  const { chats } = useChat();

  return (
    <div className="w-64 bg-zinc-900 h-screen flex flex-col border-r border-zinc-700">
      <div className="p-4 border-b border-zinc-700 space-y-2">
        <Link href="/">
          <button className="w-full px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-white transition-colors flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
              <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
            </svg>
            Home
          </button>
        </Link>
        <Link href="/">
          <button className="w-full px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-white transition-colors">
            + New Chat
          </button>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {chats.map((chat) => (
          <Link key={chat.id} href={`/${chat.id}`}>
            <div className="p-3 mb-1 rounded-lg hover:bg-zinc-800 cursor-pointer transition-colors text-zinc-300 hover:text-white truncate">
              {chat.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
