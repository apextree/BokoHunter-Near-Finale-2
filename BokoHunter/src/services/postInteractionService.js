import { supabase } from '../../supabase.js';

export async function toggleLike(postId, userId) {
  const { data: existing, error: fetchError } = await supabase
    .from('likes')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .maybeSingle();

  if (fetchError) {
    return { success: false, error: fetchError.message };
  }

  if (existing) {
    const { error: deleteError } = await supabase
      .from('likes')
      .delete()
      .eq('id', existing.id);

    if (deleteError) return { success: false, error: deleteError.message };
    return { success: true, liked: false };
  }

  const { error: insertError } = await supabase
    .from('likes')
    .insert([{ post_id: postId, user_id: userId }]);

  if (insertError) return { success: false, error: insertError.message };
  return { success: true, liked: true };
}

