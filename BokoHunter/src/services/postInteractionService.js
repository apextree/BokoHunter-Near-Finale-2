import { supabase } from '../../supabase.js';

export async function toggleLike(postId, currentlyLiked) {
  if (currentlyLiked) {
    const { data: target, error: findError } = await supabase
      .from('likes')
      .select('id')
      .eq('post_id', postId)
      .is('user_id', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (findError) return { success: false, error: findError.message };
    if (!target) return { success: true, liked: false };

    const { error: deleteError } = await supabase
      .from('likes')
      .delete()
      .eq('id', target.id);

    if (deleteError) return { success: false, error: deleteError.message };
    return { success: true, liked: false };
  }

  const { error: insertError } = await supabase
    .from('likes')
    .insert([{ post_id: postId, user_id: null }]);

  if (insertError) return { success: false, error: insertError.message };
  return { success: true, liked: true };
}

export async function fetchLikeCount(postId) {
  const { count, error } = await supabase
    .from('likes')
    .select('id', { count: 'exact', head: true })
    .eq('post_id', postId);

  if (error) return { success: false, error: error.message };
  return { success: true, count: count ?? 0 };
}

export async function addComment(postId, content) {
  const { data, error } = await supabase
    .from('comments')
    .insert([{ post_id: postId, user_id: null, content }])
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data };
}

export async function fetchComments(postId) {
  const { data, error } = await supabase
    .from('comments')
    .select('id, content, created_at')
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
