// This file is a placeholder for SignalR hub server logic.
// In a production deployment, the hub should be hosted in a Node server
// or an Azure Functions / ASP.NET Core backend that supports SignalR.

export class ChatHub {
  // TODO: implement hub methods and connection lifecycle
  public async sendMessage(message: string) {
    return { status: "sent", message };
  }
}
