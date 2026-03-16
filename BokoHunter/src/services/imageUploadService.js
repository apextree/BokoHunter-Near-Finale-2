import { supabase } from '../../supabase.js';

const BUCKET_NAME = 'post-images';

function generateFileName(extension = 'jpg') {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 10);
  return `${timestamp}_${random}.${extension}`;
}
async function uriToBlob(uri) {
  const response = await fetch(uri);
  return await response.blob();
}

// Uploads a local image to the Supabase `post-images` bucket.
// @param {string} uri - Local file URI (e.g. from expo-camera or expo-media-library).
// @returns {Promise<{success: true, publicUrl: string} | {success: false, error: string}>}
// Resolves with a public URL on success, or an error message on failure.

export async function uploadImage(uri) {
  let blob;
  try {
    blob = await uriToBlob(uri);
    const fileName = generateFileName('jpg');
    const filePath = `uploads/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, blob, {
        contentType: 'image/jpeg',
        upsert: false,
      });

    if (uploadError) {
      return { success: false, error: uploadError.message };
    }

    const { data: urlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
    return { success: true, publicUrl: urlData.publicUrl };
  } catch (error) {
    return { success: false, error: error.message };
  } finally {
    if (blob && typeof blob.close === 'function') {
      blob.close();
    }
  }
}
