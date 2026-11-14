"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HubConnection } from "@microsoft/signalr";
import { createSignalRConnection } from "@/lib/signalRClient";

export function useSignalR(hubUrl: string) {
  const connectionRef = useRef<HubConnection | null>(null);
  const [connected, setConnected] = useState(false);

  const connect = useCallback(async () => {
    if (connectionRef.current) return;

    const connection = createSignalRConnection(hubUrl);
    connectionRef.current = connection;

    connection.on("ReceiveMessage", () => {
      // placeholder
    });

    try {
      await connection.start();
      setConnected(true);
    } catch (error) {
      console.error("SignalR connection failed", error);
    }
  }, [hubUrl]);

  useEffect(() => {
    return () => {
      if (connectionRef.current) {
        connectionRef.current.stop();
      }
    };
  }, []);

  return { connected, connect, connection: connectionRef.current };
}
