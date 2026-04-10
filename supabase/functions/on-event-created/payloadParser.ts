/**
 * payloadParser.ts — Webhook Payload Parser
 *
 * Validates the Supabase Database Webhook payload and extracts
 * the event fields the notification pipeline needs.
 */

// ── Types ────────────────────────────────────────────────────────────

/** Fields extracted from the webhook's `record` object. */
export interface EventRecord {
  title: string;
  location: string;
  /** Preserve the full row so downstream processors can extend. */
  raw: Record<string, unknown>;
}

export interface ParseSuccess {
  ok: true;
  event: EventRecord;
}

export interface ParseFailure {
  ok: false;
  error: string;
}