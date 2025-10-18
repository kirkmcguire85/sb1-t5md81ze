import { Gem } from 'lucide-react';
import { Crystal } from '../lib/supabase';

interface CrystalRecommendationsProps {
  crystals: Crystal[];
}

const elementSymbols: Record<string, string> = {
  Fire: '🔥',
  Water: '💧',
  Earth: '🌿',
  Air: '💨',
  Spirit: '✨',
};

const chakraColors: Record<string, string> = {
  'Root': 'from-red-600 to-red-800',
  'Sacral': 'from-orange-600 to-orange-800',
  'Solar Plexus': 'from-yellow-600 to-yellow-800',
  'Heart': 'from-green-600 to-green-800',
  'Throat': 'from-blue-600 to-blue-800',
  'Third Eye': 'from-indigo-600 to-purple-800',
  'Crown': 'from-purple-600 to-pink-800',
};

export default function CrystalRecommendations({ crystals }: CrystalRecommendationsProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Gem className="w-8 h-8 text-emerald-400 animate-pulse" />
          <h2 className="text-4xl font-bold text-amber-200">
            Sacred Crystal Allies
          </h2>
          <Gem className="w-8 h-8 text-emerald-400 animate-pulse" />
        </div>
        <p className="text-slate-300 text-lg">
          Harness these crystalline energies aligned with your celestial essence
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {crystals.map((crystal) => (
          <div
            key={crystal.id}
            className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm
                       rounded-lg overflow-hidden border border-amber-900/30
                       hover:border-amber-500/50 hover:scale-105 transition-all duration-300
                       shadow-xl hover:shadow-2xl hover:shadow-amber-500/20"
          >
            <div className={`h-32 bg-gradient-to-br ${chakraColors[crystal.chakra] || 'from-slate-700 to-slate-800'}
                           flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
              <div className="relative z-10 text-center">
                <Gem className="w-16 h-16 text-white/90 mx-auto mb-2" />
                <div className="text-2xl">{elementSymbols[crystal.element] || '✨'}</div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-amber-100 mb-3 text-center">
                {crystal.name}
              </h3>

              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-semibold text-amber-300 mb-1 flex items-center gap-2">
                    <span>✧</span> Mystical Properties
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {crystal.properties}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="text-center p-2 bg-slate-800/50 rounded border border-amber-900/30">
                    <div className="text-xs text-amber-400 font-semibold mb-1">Chakra</div>
                    <div className="text-xs text-slate-300">{crystal.chakra}</div>
                  </div>
                  <div className="text-center p-2 bg-slate-800/50 rounded border border-amber-900/30">
                    <div className="text-xs text-amber-400 font-semibold mb-1">Element</div>
                    <div className="text-xs text-slate-300">{crystal.element}</div>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-xs text-amber-400 font-semibold mb-2">
                    Color Energy: {crystal.color}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 rounded-lg p-6
                      border border-emerald-500/30">
        <h3 className="text-xl font-bold text-amber-200 mb-3 text-center">
          Working with Your Crystals
        </h3>
        <div className="space-y-2 text-slate-300 text-sm leading-relaxed">
          <p>
            <span className="text-amber-400 font-semibold">✦</span> Hold your crystal during meditation to amplify its healing vibrations
          </p>
          <p>
            <span className="text-amber-400 font-semibold">✦</span> Place under your pillow for prophetic dreams and spiritual guidance
          </p>
          <p>
            <span className="text-amber-400 font-semibold">✦</span> Carry with you as a talisman to maintain energetic alignment throughout the day
          </p>
          <p>
            <span className="text-amber-400 font-semibold">✦</span> Cleanse regularly under moonlight to restore their potent energies
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-slate-400 italic text-lg">
          "Crystals are the Earth's whispered secrets, solidified starlight waiting to awaken your inner magic."
        </p>
      </div>
    </div>
  );
}
