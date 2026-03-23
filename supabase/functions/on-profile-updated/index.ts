/**
 * on-profile-updated — Supabase Edge Function (Webhook Adapter)
 *
 * Triggered automatically by a Supabase Database Webhook whenever a row in
 * the `profiles` table is updated. Detects when a user's expo_push_token
 * transitions from null to a real value (first-time app open), and sends
 * them a targeted welcome push notification via the Expo Push API.
 *
 * Webhook config: Database → Webhooks → on-profile-updated
 *   Table: profiles | Event: UPDATE
 *
 * Template: copy this file to on-<table>-<event>/index.ts and replace the
 * business logic to trigger notifications from any other table.
 */

import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { sendPushNotifications } from "../send-push-notification/pushService.ts";

interface WebhookPayload {
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  schema: string;
  record: Record<string, unknown>;
  old_record: Record<string, unknown>;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  let payload: WebhookPayload;
  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid JSON payload." }, 400);
  }

  const { type, record, old_record } = payload;

  if (type !== "UPDATE") {
    return json({ skipped: true, reason: "Not an UPDATE event." }, 200);
  }

  const oldToken = old_record?.expo_push_token;
  const newToken = record?.expo_push_token;
  const userId = record?.id as string | undefined;

  const isFirstTokenRegistration =
    (oldToken === null || oldToken === undefined || oldToken === "") &&
    typeof newToken === "string" &&
    newToken.length > 0;

  if (!isFirstTokenRegistration || !userId) {
    return json({ skipped: true, reason: "No token transition detected." }, 200);
  }

  console.log(`[on-profile-updated] New token registered for user: ${userId}. Sending welcome notification.`);

  try {
    const result = await sendPushNotifications(
      [newToken as string],
      "Welcome to BokoHunter! 🎯",
      "You're all set. Start hunting for spots around campus!",
      { type: "GO_TO_EVENT" }
    );

    console.log(`[on-profile-updated] Welcome notification sent. Tickets: ${result.ticketCount}`);
    return json({ success: true, ticketCount: result.ticketCount }, 200);

  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[on-profile-updated] Unhandled error:", message);
    return json({ error: message }, 500);
  }
});

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
