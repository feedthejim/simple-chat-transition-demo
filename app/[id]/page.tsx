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

async function ChatPageContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Add 3 second delay on the server to show loading state
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const { id } = await params;
  return <ChatPageClient chatId={id} />;
}
