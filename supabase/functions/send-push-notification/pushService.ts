/**
 * pushService.ts — Expo Push API Communication
 *
 * Sends push notifications through the Expo Push API.
 * Handles message construction, automatic batching (100 per request),
 * and returns delivery tickets for tracking.
 */

const EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";
const BATCH_SIZE = 100; // Expo recommends max 100 per request

/** Shape of a single Expo push message. */
interface ExpoPushMessage {
  to: string;
  title: string;
  body: string;
  data?: Record<string, unknown>;
  sound?: "default" | null;
  channelId?: string;
}

/** Shape of a single ticket in the Expo response. */
export interface ExpoPushTicket {
  status: "ok" | "error";
  id?: string;
  message?: string;
  details?: Record<string, unknown>;
}

/** Result from sending a batch of notifications. */
export interface PushResult {
  ticketCount: number;
  tickets: ExpoPushTicket[];
}