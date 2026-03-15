import { supabase } from '../../supabase.js';

const BUCKET_NAME = 'post-images';

async function uriToBlob(uri) {
  const response = await fetch(uri);
  return await response.blob();
}
