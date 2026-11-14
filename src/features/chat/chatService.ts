"use client";

import { HubConnection } from "@microsoft/signalr";
import { createSignalRConnection } from "@/lib/signalRClient";
import { ChatMessage } from "@/types/chat";

export class ChatService {
  private connection: HubConnection | null = null;

  async init(hubUrl: string, onMessage: (message: ChatMessage) => void) {
    this.connection = createSignalRConnection(hubUrl);

    this.connection.on("ReceiveMessage", (message: ChatMessage) => {
      onMessage(message);
    });

    await this.connection.start();
  }

  async sendMessage(message: string) {
    if (!this.connection) {
      throw new Error("SignalR connection has not been initialized.");
    }

    await this.connection.invoke("SendMessage", message);
  }

  async dispose() {
    await this.connection?.stop();
    this.connection = null;
  }
}
