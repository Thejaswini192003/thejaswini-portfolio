import type { Metadata } from "next";
import { AssistantChat } from "@/components/assistant/chat";

export const metadata: Metadata = {
  title: "AI Assistant",
  description: "Ask questions about Thejaswini's experience, projects, and skills.",
};

export default function AssistantPage() {
  return <AssistantChat />;
}
