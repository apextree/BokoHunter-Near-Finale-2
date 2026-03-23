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