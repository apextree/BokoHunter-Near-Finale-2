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
