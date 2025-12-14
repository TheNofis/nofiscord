export const PresenceEvents = {
  // Client -> Server
  UPDATE_STATUS: "update_status",

  // Server -> Client
  USER_STATUS_CHANGED: "user_status_changed",
  ERROR: "error",
} as const;

