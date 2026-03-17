/**
 * index.ts — Edge Function Entry Point
 *
 * Supabase Edge Function for dispatching push notifications.
 * Accepts a POST request, validates the payload, fetches the
 * relevant Expo push tokens, and sends the notifications.
 */

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

import { validateRequest } from "./validator.ts";
import { getTokensByUserIds, getAllTokens } from "./tokenRepository.ts";
import { sendPushNotifications } from "./pushService.ts";

Deno.serve(async (req: Request): Promise<Response> => {
  // ── Only accept POST ──────────────────────────────────────────────
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed. Use POST." }),
      { status: 405, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    // ── 1. Parse & validate ───────────────────────────────────────
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON in request body." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const validation = validateRequest(rawBody);
    if (!validation.valid || !validation.payload) {
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const { title, body, data, targetUserIds } = validation.payload;
});
