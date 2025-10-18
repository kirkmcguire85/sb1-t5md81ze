import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface TarotCard {
  id: string;
  name: string;
  suit: string;
  upright_meaning: string;
  reversed_meaning: string;
  keywords: string[];
  image_description: string;
}

export interface Crystal {
  id: string;
  name: string;
  properties: string;
  zodiac_affinity: string[];
  chakra: string;
  element: string;
  color: string;
}

export interface Horoscope {
  id: string;
  zodiac_sign: string;
  date: string;
  general_reading: string;
  love: string;
  career: string;
  wellness: string;
  lucky_numbers: string[];
}
