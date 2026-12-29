import { createFileRoute } from "@tanstack/react-router";
import { AiChatbotPage } from "@/components/ai-chatbot-page";
import { chatbotMeta } from "@/lib/ai/chatbot-meta";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services_/ai-chatbot-development")({
  component: AiChatbotPage,
  head: () =>
    pageHead({
      title: "AI Chatbot Development for Websites & WhatsApp | Adilflow",
      description:
        "Custom AI chatbots for your website, WhatsApp, Instagram and Messenger. They capture leads, take bookings and answer from your docs. Get a custom quote.",
      path: chatbotMeta.path,
    }),
});
