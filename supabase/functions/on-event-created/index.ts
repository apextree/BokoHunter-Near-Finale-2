/**
 * on-event-created — Edge Function Entry Point
 *
 * Supabase Database Webhook handler. Triggered automatically when a new
 * row is inserted into the `global_events` table. Parses the webhook
 * payload and broadcasts a push notification to all registered users.
 */

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

