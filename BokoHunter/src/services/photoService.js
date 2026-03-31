import { supabase } from '../../supabase.js';
import { uploadImage } from './imageUploadService.js';

/**
 * Inserts a single row into the `photos` table.
 *
 * @param {{ user_id: string, image_url: string, timestamp: string, event_id?: string, latitude?: number, longitude?: number }} photoData
 * @returns {Promise<{ success: true, data: object } | { success: false, error: string }>}
 */
export async function createPhotoRecord(photoData) {
  const { user_id, image_url, timestamp, event_id, latitude, longitude } = photoData;

  const row = { user_id, image_url, timestamp };
  if (event_id) row.event_id = event_id;
  if (latitude != null) row.latitude = latitude;
  if (longitude != null) row.longitude = longitude;

  const { data, error } = await supabase
    .from('photos')
    .insert([row])
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, data };
}

/**
 * Inserts a single row into the `posts` table, linking to an existing photo.
 *
 * @param {{ photo_id: string, title: string, description?: string, tags?: string[] }} postData
 * @returns {Promise<{ success: true, data: object } | { success: false, error: string }>}
 */
export async function createPostRecord(postData) {
  const { photo_id, title, description, tags } = postData;

  const { data, error } = await supabase
    .from('posts')
    .insert([{ photo_id, title, description: description || null, tags: tags || [] }])
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, data };
}

/**
 * Orchestrates the full post submission:
 *   1. Upload image to Supabase Storage.
 *   2. Insert a row into `photos` with the public URL.
 *   3. Insert a row into `posts` linking to the new photo.
 * Each step only proceeds if the previous one succeeds.
 *
 * @param {string} uri - Local image file URI.
 * @param {{ user_id: string, title: string, description?: string, tags?: string[], event_id?: string, latitude?: number, longitude?: number }} metadata
 * @returns {Promise<{ success: true, data: { photo: object, post: object } } | { success: false, error: string }>}
 */
export async function submitPost(uri, metadata) {
  const uploadResult = await uploadImage(uri);
  if (!uploadResult.success) {
    return { success: false, error: uploadResult.error };
  }

  const photoResult = await createPhotoRecord({
    user_id: metadata.user_id,
    image_url: uploadResult.publicUrl,
    timestamp: new Date().toISOString(),
    event_id: metadata.event_id,
    latitude: metadata.latitude,
    longitude: metadata.longitude,
  });
  if (!photoResult.success) {
    return { success: false, error: photoResult.error };
  }

  const postResult = await createPostRecord({
    photo_id: photoResult.data.id,
    title: metadata.title,
    description: metadata.description,
    tags: metadata.tags,
  });
  if (!postResult.success) {
    return { success: false, error: postResult.error };
  }

  return { success: true, data: { photo: photoResult.data, post: postResult.data } };
}
