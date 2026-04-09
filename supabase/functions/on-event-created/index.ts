/**
 * on-event-created — Edge Function Entry Point
 *
 * Supabase Database Webhook handler. Triggered automatically when a new
 * row is inserted into the `global_events` table. Parses the webhook
 * payload and broadcasts a push notification to all registered users.
 */

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed. Use POST." }),
      { status: 405, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const body = await req.json();
    const record = body?.record;

    if (!record) {
      return new Response(
        JSON.stringify({ error: "No record found in webhook payload." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    console.log("[on-event-created] New event received:", record);

    // TODO (BA-159): Parse event details and construct notification payload
    // TODO (BA-160): Fetch push tokens and dispatch via Expo Push API
    // TODO (BA-161): Add deep-linking data for Map tab routing

    return new Response(
      JSON.stringify({
        success: true,
        message: "Webhook received. Notification dispatch pending implementation.",
        event: record,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("[on-event-created] Error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
