import { supabase } from '../../supabase.js';
import { uploadImage } from './imageUploadService.js';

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

/**
 * Orchestrates the full post submission: uploads the image to storage,
 * then inserts the metadata into the `photos` table.
 * The DB record is only created if the storage upload succeeds.
 *
 * @param {string} uri - Local image file URI.
 * @param {{ user_id: string, description?: string }} metadata
 * @returns {Promise<{ success: true, data: object } | { success: false, error: string }>}
 */
export async function submitPost(uri, metadata) {
  const uploadResult = await uploadImage(uri);

  if (!uploadResult.success) {
    return { success: false, error: uploadResult.error };
  }

  const photoData = {
    user_id: metadata.user_id,
    image_url: uploadResult.publicUrl,
    description: metadata.description ?? null,
    timestamp: new Date().toISOString(),
  };

  return createPhotoRecord(photoData);
}
