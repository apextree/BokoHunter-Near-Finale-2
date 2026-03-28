import { supabase } from '../../supabase.js';

/**
 * Inserts a single row into the `photos` table.
 *
 * @param {{ user_id: string, image_url: string, description?: string, timestamp: string }} photoData
 * @returns {Promise<{ success: true, data: object } | { success: false, error: string }>}
 */
export async function createPhotoRecord(photoData) {
  const { user_id, image_url, description, timestamp } = photoData;

  const { data, error } = await supabase
    .from('photos')
    .insert([{ user_id, image_url, description, timestamp }])
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, data };
}
