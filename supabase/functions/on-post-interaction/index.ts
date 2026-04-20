interface WebhookPayload {
  type: string;
  table: string;
  record: WebhookRecord;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed. Use POST." }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }
    const payload: WebhookPayload = await req.json();

    // Validate Payload
    if (!payload.table || !payload.record || !payload.record.post_id) {
      return new Response(JSON.stringify({ error: "Invalid payload format. Missing 'table' or 'record.post_id'" }), {
        status: 400, headers: { "Content-Type": "application/json" }
      });
    }
    // Select Strategy 
    let strategy;
    try {
      strategy = getStrategy(payload.table);
    } catch (err) {
      return new Response(JSON.stringify({ error: err instanceof Error ? err.message : "Strategy Error" }), {
        status: 400, headers: { "Content-Type": "application/json" }
      });
    }