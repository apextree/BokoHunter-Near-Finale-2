import { supabase } from '../../supabase.js';

export const savePushToken = async (userId, token) => {
  // Guard clause to prevent empty requests or RLS crashes
  if (!userId || !token) {
    console.warn("Missing userId or token. Skipping Supabase sync.");
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('profiles') 
      .update({ 
        id: userId, 
        expo_push_token: token 
      }, { 
        onConflict: 'id' 
      })
      .eq('id', userId);

    if (error) throw error;

    console.log('✅ Token UPSERTED to Supabase for user:', userId);
    return data;
  } catch (error) {
    console.error('❌ Error saving push token to Supabase:', error.message);
    return null; 
  }
};