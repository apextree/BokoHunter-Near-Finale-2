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


export async function fetchLikeStatus(postId, userId) {
  const { count, error: countError } = await supabase
    .from('likes')
    .select('id', { count: 'exact', head: true })
    .eq('post_id', postId);

  if (countError) return { success: false, error: countError.message };

  const { data: userLike, error: userError } = await supabase
    .from('likes')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .maybeSingle();

  if (userError) return { success: false, error: userError.message };

  return { success: true, count: count ?? 0, likedByUser: !!userLike };
}

export async function addComment(postId, userId, content) {
  const { data, error } = await supabase
    .from('comments')
    .insert([{ post_id: postId, user_id: userId, content }])
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data };
}


export async function fetchComments(postId) {
  const { data, error } = await supabase
    .from('comments')
    .select('id, content, created_at, user_id')
    .eq('post_id', postId)
    .order('created_at', { ascending: false });

  if (error) return { success: false, error: error.message };
  return { success: true, data };
}


export async function fetchCommentCount(postId) {
  const { count, error } = await supabase
    .from('comments')
    .select('id', { count: 'exact', head: true })
    .eq('post_id', postId);

  if (error) return { success: false, error: error.message };
  return { success: true, count: count ?? 0 };
}
