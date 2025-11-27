import { Suspense } from "react";
import ChatPageClient, { ChatLoadingFallback } from "./ChatPage";

export default async function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ChatLoadingFallback />}>
      <ChatPageContent params={params} />
    </Suspense>
  );
}

async function getChatData(chatId: string) {
  return Promise.resolve(null);
}

async function ChatPageContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Add 3 second delay on the server to show loading state
  // await new Promise((resolve) => setTimeout(resolve, 3000));
  // instead of a delay, what if we transitioned immediately and were loading data here

  const chatId = (await params).id;
  const chatData = await getChatData(chatId);

  const { id } = await params;
  return <ChatPageClient chatId={id} chatData={chatData} />;
}
