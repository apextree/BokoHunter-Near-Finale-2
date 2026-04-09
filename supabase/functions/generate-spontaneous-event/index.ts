import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

async function fetchAndEncodeImage(url: string) {
  const response = await fetch(url);
  const arrayBuffer = await response.arrayBuffer();
  const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
  
  const mimeType = url.toLowerCase().endsWith('png') ? 'image/png' : 'image/jpeg';
  
  return {
    inlineData: {
      data: base64,
      mimeType: mimeType
    }
  };
}

serve(async (req) => {
  try {
    // Parse the incoming payload from the Database Trigger
    const { lat, lng } = await req.json();

    // Initialize the Supabase Client with Service Role Key
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );
    
    // Construct the PostGIS Point
    const originCoords = `SRID=4326;POINT(${lng} ${lat})`;

    const { data: images, error: rpcError } = await supabaseAdmin.rpc('get_nearby_images', {
      origin_coords: originCoords,
      radius_meters: 50,
      limit_count: 3
    });

    if (rpcError || !images || images.length === 0) {
      throw new Error("Failed to fetch nearby images");
    }

    // 5. Download and encode all 3 images in parallel
    const geminiImageParts = await Promise.all(
      images.map((img: { image_url: string }) => fetchAndEncodeImage(img.image_url))
    );

    return new Response(JSON.stringify({ success: true, status: 'scaffolded' }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error) {
    console.error('Spontaneous Event Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});