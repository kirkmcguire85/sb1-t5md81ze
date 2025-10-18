import { zodiacSigns } from '../lib/readings';

interface ZodiacSelectorProps {
  selectedSign: string | null;
  onSelectSign: (sign: string) => void;
}

export default function ZodiacSelector({ selectedSign, onSelectSign }: ZodiacSelectorProps) {
  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-200 mb-3 tracking-wide">
          Choose Your Celestial Sign
        </h2>
        <p className="text-slate-300 text-lg">
          Let the stars guide your journey through the cosmic realm
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {zodiacSigns.map((sign) => (
          <button
            key={sign.id}
            onClick={() => onSelectSign(sign.id)}
            className={`
              group relative overflow-hidden rounded-lg p-6 transition-all duration-300
              ${selectedSign === sign.id
                ? 'bg-gradient-to-br from-amber-600/40 to-rose-900/40 scale-105 shadow-2xl shadow-amber-500/50'
                : 'bg-slate-800/50 hover:bg-slate-700/50 hover:scale-105'
              }
              border border-amber-900/30 hover:border-amber-500/50
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 via-rose-500/0 to-amber-400/0
                          group-hover:from-amber-400/10 group-hover:via-rose-500/10 group-hover:to-amber-400/10
                          transition-all duration-500" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="text-5xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {sign.symbol}
              </div>
              <h3 className="text-xl font-bold text-amber-100 mb-1">
                {sign.name}
              </h3>
              <p className="text-xs text-slate-400 mb-2">
                {sign.dates}
              </p>
              <span className="text-xs px-3 py-1 rounded-full bg-slate-900/50 text-amber-300 border border-amber-900/50">
                {sign.element}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
