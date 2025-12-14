export const ChatEvents = {
  // Client -> Server
  SEND_MESSAGE: "send_message",
  TYPING: "typing",
  STOP_TYPING: "stop_typing",

  // Server -> Client
  NEW_MESSAGE: "new_message",
  ERROR: "error",
} as const;

