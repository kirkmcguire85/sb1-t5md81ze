import { supabase, TarotCard, Crystal } from './supabase';

export const zodiacSigns = [
  { id: 'aries', name: 'Aries', symbol: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire' },
  { id: 'taurus', name: 'Taurus', symbol: '♉', dates: 'Apr 20 - May 20', element: 'Earth' },
  { id: 'gemini', name: 'Gemini', symbol: '♊', dates: 'May 21 - Jun 20', element: 'Air' },
  { id: 'cancer', name: 'Cancer', symbol: '♋', dates: 'Jun 21 - Jul 22', element: 'Water' },
  { id: 'leo', name: 'Leo', symbol: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire' },
  { id: 'virgo', name: 'Virgo', symbol: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth' },
  { id: 'libra', name: 'Libra', symbol: '♎', dates: 'Sep 23 - Oct 22', element: 'Air' },
  { id: 'scorpio', name: 'Scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21', element: 'Water' },
  { id: 'sagittarius', name: 'Sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire' },
  { id: 'capricorn', name: 'Capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth' },
  { id: 'aquarius', name: 'Aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18', element: 'Air' },
  { id: 'pisces', name: 'Pisces', symbol: '♓', dates: 'Feb 19 - Mar 20', element: 'Water' },
];

const horoscopeTemplates = {
  general: [
    "The cosmic energies align in your favor today. Trust your intuition as you navigate the mystical currents.",
    "Today's celestial configuration brings profound insights. The universe whispers secrets to those who listen.",
    "Powerful energies surround you. Embrace the transformation that beckons from beyond the veil.",
    "The stars speak of new beginnings. Allow the cosmic dance to guide your path forward.",
    "Divine synchronicities await. Keep your third eye open to the magical opportunities presenting themselves.",
  ],
  love: [
    "Your heart chakra radiates with celestial light. Love manifests in unexpected and beautiful ways.",
    "Venus dances through your sphere, bringing passionate connections and deep soul recognition.",
    "The universe conspires to unite kindred spirits. Open your heart to cosmic romance.",
    "Emotional depth and vulnerability unlock the gates to profound connection today.",
    "Your aura glows with magnetic energy, drawing loving vibrations into your sacred space.",
  ],
  career: [
    "Your manifesting powers reach peak potency. Speak your ambitions into the cosmic void and watch them materialize.",
    "The universe rewards bold action. Trust your inner wisdom to guide professional decisions.",
    "Planetary alignments favor ambitious endeavors. Your creative energy flows with divine inspiration.",
    "Success energies swirl around your endeavors. Stay grounded while reaching for the stars.",
    "Your professional path illuminates with clarity. The ancestors guide your career ascension.",
  ],
  wellness: [
    "Ground yourself in earth energy. Connect with nature to rebalance your sacred vessel.",
    "Your physical form channels divine light. Honor your body as the temple it truly is.",
    "Cleanse your aura and release stagnant energies. Renewal beckons from the cosmic realm.",
    "Listen to your body's ancient wisdom. Rest, restore, and realign with lunar rhythms.",
    "Vitality flows through your energy centers. Embrace practices that nourish mind, body, and spirit.",
  ],
};

export async function generateDailyHoroscope(zodiacSign: string) {
  const today = new Date().toISOString().split('T')[0];

  const { data: existing } = await supabase
    .from('daily_horoscopes')
    .select('*')
    .eq('zodiac_sign', zodiacSign)
    .eq('date', today)
    .maybeSingle();

  if (existing) {
    return existing;
  }

  const random = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
  const luckyNumbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 99) + 1).map(String);

  const { data: newHoroscope } = await supabase
    .from('daily_horoscopes')
    .insert({
      zodiac_sign: zodiacSign,
      date: today,
      general_reading: random(horoscopeTemplates.general),
      love: random(horoscopeTemplates.love),
      career: random(horoscopeTemplates.career),
      wellness: random(horoscopeTemplates.wellness),
      lucky_numbers: luckyNumbers,
    })
    .select()
    .single();

  return newHoroscope;
}

export async function drawTarotCards(count: number = 3): Promise<TarotCard[]> {
  const { data: allCards } = await supabase
    .from('tarot_cards')
    .select('*');

  if (!allCards || allCards.length === 0) return [];

  const shuffled = [...allCards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export async function getRecommendedCrystals(zodiacSign: string): Promise<Crystal[]> {
  const { data: crystals } = await supabase
    .from('crystals')
    .select('*');

  if (!crystals) return [];

  const matching = crystals.filter(
    c => c.zodiac_affinity.includes(zodiacSign) || c.zodiac_affinity.includes('all')
  );

  const shuffled = matching.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

export async function saveReading(zodiacSign: string, tarotCards: TarotCard[], crystals: Crystal[]) {
  await supabase.from('user_readings').insert({
    zodiac_sign: zodiacSign,
    reading_date: new Date().toISOString().split('T')[0],
    tarot_cards_drawn: tarotCards,
    crystals_recommended: crystals,
  });
}
