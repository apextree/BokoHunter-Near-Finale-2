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

    // Download and encode all 3 images in parallel
    const geminiImageParts = await Promise.all(
      images.map((img: { image_url: string }) => fetchAndEncodeImage(img.image_url))
    );

    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`;

    const geminiResponse = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: "Analyze these photos taken at a college campus right now. Determine what spontaneous event is happening. Reply STRICTLY with a JSON object containing a 'title' (max 4 words, e.g., 'Impromptu Volleyball') and a 'type' (must be one of: 'social', 'sports', 'photo', 'club'). Do not include markdown formatting or backticks." },
            ...geminiImageParts
          ]
        }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json" 
        }
      })
    });

    const geminiData = await geminiResponse.json();
    const resultText = geminiData.candidates[0].content.parts[0].text;
    const eventDetails = JSON.parse(resultText);

    return new Response(JSON.stringify({ success: true, status: 'scaffolded' }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error) {
    console.error('Spontaneous Event Error:', error);
    const { error: insertError } = await supabaseAdmin
      .from('globalEvents')
      .insert({
        title: eventDetails.title,
        type: eventDetails.type,
        coords: originCoords, 
        start_time: new Date().toISOString(), 
        points_reward: 100 
      });

    if (insertError) throw insertError;

    return new Response(JSON.stringify({ success: true, event: eventDetails }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200,
    });
  }
});