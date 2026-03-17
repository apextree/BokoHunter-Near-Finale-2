/**
 * tokenRepository.ts — Token Fetching
 *
 * Queries the Supabase `profiles` table for Expo push tokens.
 * Supports both targeted fetching (specific user IDs) and
 * broadcast fetching (all users with a stored token).
 */

import { createClient, SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";

/** Shape of a row returned from the profiles query. */
interface ProfileRow {
  id: string;
  expo_push_token: string;
}