export type MessageRole = "user" | "assistant" | "system";

export interface WebSource {
  title: string;
  snippet?: string;
  url?: string;
  source?: string;
}

export interface ChatAttachment {
  type: "image" | "file";
  name: string;
  size?: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  author: string;
  role?: MessageRole;
  text: string;
  createdAt: string;
  liked?: boolean | null;
  model?: string;
  webSources?: WebSource[];
  attachment?: ChatAttachment;
  imageUrl?: string;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
  model?: string;
}
