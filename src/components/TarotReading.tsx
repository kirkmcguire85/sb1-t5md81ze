import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { TarotCard } from '../lib/supabase';

interface TarotReadingProps {
  cards: TarotCard[];
}

export default function TarotReading({ cards }: TarotReadingProps) {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const positions = ['Past', 'Present', 'Future'];

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
          <h2 className="text-4xl font-bold text-amber-200">
            Tarot Divination
          </h2>
          <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
        </div>
        <p className="text-slate-300 text-lg">
          Three cards reveal the threads of fate woven through time
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-10">
        {cards.map((card, index) => {
          const isFlipped = flippedCards.has(index);
          return (
            <div key={card.id} className="flex flex-col items-center">
              <h3 className="text-xl font-bold text-amber-300 mb-4">
                {positions[index]}
              </h3>

              <div
                onClick={() => toggleCard(index)}
                className="relative w-full aspect-[2/3] cursor-pointer group"
                style={{ perspective: '1000px' }}
              >
                <div
                  className={`
                    relative w-full h-full transition-all duration-700
                    ${isFlipped ? 'rotate-y-180' : ''}
                  `}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div
                    className="absolute inset-0 rounded-lg backface-hidden
                               bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900
                               border-2 border-amber-500/50 flex items-center justify-center
                               shadow-2xl shadow-amber-500/20"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="text-center p-6">
                      <div className="text-6xl mb-4 opacity-50">🌙</div>
                      <div className="text-amber-400 text-sm font-semibold">
                        Click to Reveal
                      </div>
                    </div>
                  </div>

                  <div
                    className="absolute inset-0 rounded-lg backface-hidden rotate-y-180
                               bg-gradient-to-br from-amber-900/40 to-rose-900/40
                               border-2 border-amber-500/70 p-6 overflow-y-auto
                               shadow-2xl shadow-amber-500/30"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="h-full flex flex-col">
                      <h4 className="text-2xl font-bold text-amber-100 mb-2 text-center">
                        {card.name}
                      </h4>
                      <p className="text-sm text-amber-300 mb-4 text-center italic">
                        {card.suit}
                      </p>

                      <div className="flex-1 space-y-3">
                        <div>
                          <h5 className="text-sm font-bold text-amber-200 mb-1">
                            Upright Meaning:
                          </h5>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {card.upright_meaning}
                          </p>
                        </div>

                        <div>
                          <h5 className="text-sm font-bold text-amber-200 mb-1">
                            Reversed Meaning:
                          </h5>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {card.reversed_meaning}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1 pt-2">
                          {card.keywords.slice(0, 4).map((keyword, i) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-1 bg-slate-800/60 text-amber-300
                                       rounded-full border border-amber-900/50"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {!isFlipped && (
                <p className="text-sm text-slate-400 mt-4 text-center">
                  Click the card to reveal your destiny
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-slate-800/50 rounded-lg p-6 border border-amber-900/30 text-center">
        <p className="text-slate-300 italic text-lg leading-relaxed">
          "The cards speak truths that echo through the chambers of your soul.
          Listen with your heart, and the path shall illuminate."
        </p>
      </div>
    </div>
  );
}
