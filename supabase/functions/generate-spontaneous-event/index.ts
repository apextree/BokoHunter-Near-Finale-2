import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // Allows requests from any app/website
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Helper function to download an image URL and convert it to Base64 for Gemini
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

Deno.serve(async (req) => {

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { 
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }, 
      status: 405 
    });
  }

  try {
    const { lat, lng } = await req.json();

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const originCoords = `SRID=4326;POINT(${lng} ${lat})`;

    const { data: images, error: rpcError } = await supabaseAdmin.rpc('get_nearby_images', {
      origin_coords: originCoords,
      radius_meters: 50,
      limit_count: 3
    });

    if (rpcError || !images || images.length === 0) {
      throw new Error("Failed to fetch nearby images");
    }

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

    if (!geminiData.candidates || geminiData.candidates.length === 0) {
      console.error("Gemini API Error or Safety Block:", JSON.stringify(geminiData));
      throw new Error("AI analysis failed. The images may have triggered a safety filter or the API is unavailable.");
    }

 
    const resultText = geminiData.candidates[0].content.parts[0].text;

    let eventDetails;
    try {
      eventDetails = JSON.parse(resultText);
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", resultText);
      throw new Error("AI returned malformed data.");
    }


    const { data: newDbEvent, error: insertError } = await supabaseAdmin
      .from('global_events_formatted')
      .insert({
        title: eventDetails.title,
        type: eventDetails.type,
        coords: originCoords, 
        start_time: new Date().toISOString(), 
        points_reward: 100 
      })
      .select()
      .single();

    if (insertError) throw insertError;

    // Return the final success response
    return new Response(JSON.stringify({ success: true, eventDetails: newDbEvent }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error) {
    console.error('Spontaneous Event Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});