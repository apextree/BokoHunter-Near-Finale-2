import { getUserId } from '../utils/authWrapper';

export async function fetchFriendships() {
  const userId = await getUserId();
  console.log('[socialService] fetchFriendships called for user:', userId);
  // TODO: Query Supabase `friendships` table filtered by userId
  return { success: true, data: [] };
}

export async function sendDirectMessage() {
  const userId = await getUserId();
  console.log('[socialService] sendDirectMessage called for user:', userId);
  // TODO: Insert into Supabase `messages` table with sender_id = userId
  return { success: true, data: null };
}
