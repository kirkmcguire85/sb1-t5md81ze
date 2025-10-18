import { useState } from 'react';
import { Moon, Sun, Stars, Sparkles } from 'lucide-react';
import ZodiacSelector from './components/ZodiacSelector';
import HoroscopeReading from './components/HoroscopeReading';
import TarotReading from './components/TarotReading';
import CrystalRecommendations from './components/CrystalRecommendations';
import { zodiacSigns, generateDailyHoroscope, drawTarotCards, getRecommendedCrystals, saveReading } from './lib/readings';
import { Horoscope, TarotCard, Crystal } from './lib/supabase';

export default function App() {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [horoscope, setHoroscope] = useState<Horoscope | null>(null);
  const [tarotCards, setTarotCards] = useState<TarotCard[]>([]);
  const [crystals, setCrystals] = useState<Crystal[]>([]);
  const [loading, setLoading] = useState(false);
  const [showReading, setShowReading] = useState(false);

  const handleSelectSign = async (sign: string) => {
    setSelectedSign(sign);
    setLoading(true);
    setShowReading(false);

    try {
      const [horoscopeData, tarotData, crystalData] = await Promise.all([
        generateDailyHoroscope(sign),
        drawTarotCards(3),
        getRecommendedCrystals(sign),
      ]);

      setHoroscope(horoscopeData);
      setTarotCards(tarotData);
      setCrystals(crystalData);

      await saveReading(sign, tarotData, crystalData);

      setTimeout(() => {
        setShowReading(true);
      }, 500);
    } catch (error) {
      console.error('Error fetching reading:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetReading = () => {
    setSelectedSign(null);
    setShowReading(false);
    setHoroscope(null);
    setTarotCards([]);
    setCrystals([]);
  };

  const zodiacInfo = selectedSign ? zodiacSigns.find(z => z.id === selectedSign) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InN0YXJzIiB4PSIwIiB5PSIwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxjaXJjbGUgY3g9IjEiIGN5PSIxIiByPSIxIiBmaWxsPSJyZ2JhKDI1MSwgMTkxLCAzNiwgMC4zKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzdGFycykiLz48L3N2Zz4=')] opacity-30" />

      <div className="relative z-10">
        <header className="text-center py-12 px-4">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Moon className="w-12 h-12 text-amber-400 animate-float" />
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text
                         bg-gradient-to-r from-amber-200 via-rose-300 to-amber-200
                         text-shadow-glow">
              Cosmic Divination
            </h1>
            <Sun className="w-12 h-12 text-amber-400 animate-float" style={{ animationDelay: '1s' }} />
          </div>
          <p className="text-xl md:text-2xl text-slate-300 mb-2 flex items-center justify-center gap-2">
            <Stars className="w-6 h-6 text-amber-500" />
            <span>Daily Horoscope, Tarot & Crystal Wisdom</span>
            <Stars className="w-6 h-6 text-amber-500" />
          </p>
          <p className="text-slate-400 text-lg italic max-w-2xl mx-auto">
            Embrace the ancient mysteries. Let the celestial energies illuminate your path through the cosmic tapestry of existence.
          </p>
        </header>

        <main className="pb-16">
          {!showReading ? (
            <div className="animate-fade-in">
              <ZodiacSelector
                selectedSign={selectedSign}
                onSelectSign={handleSelectSign}
              />
            </div>
          ) : null}

          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <Sparkles className="w-20 h-20 text-amber-400 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
                </div>
              </div>
              <p className="mt-6 text-2xl text-amber-200 font-semibold animate-pulse">
                Consulting the cosmic forces...
              </p>
              <p className="text-slate-400 mt-2">
                The universe prepares your sacred reading
              </p>
            </div>
          )}

          {showReading && horoscope && zodiacInfo && (
            <div className="space-y-16 animate-fade-in">
              <div className="text-center mb-8">
                <button
                  onClick={resetReading}
                  className="px-6 py-3 bg-gradient-to-r from-amber-600 to-rose-600
                           text-white font-semibold rounded-lg
                           hover:from-amber-500 hover:to-rose-500
                           transition-all duration-300 shadow-lg hover:shadow-xl
                           hover:scale-105 border border-amber-500/50"
                >
                  Choose Different Sign
                </button>
              </div>

              <section>
                <HoroscopeReading horoscope={horoscope} zodiacName={zodiacInfo.name} />
              </section>

              <div className="w-full max-w-6xl mx-auto px-4">
                <div className="h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
              </div>

              <section>
                <TarotReading cards={tarotCards} />
              </section>

              <div className="w-full max-w-6xl mx-auto px-4">
                <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
              </div>

              <section>
                <CrystalRecommendations crystals={crystals} />
              </section>

              <div className="text-center mt-12">
                <div className="inline-block bg-gradient-to-br from-amber-900/40 to-rose-900/40
                               border border-amber-500/30 rounded-lg p-8 max-w-3xl">
                  <Stars className="w-10 h-10 text-amber-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-amber-200 mb-4">
                    Words of Cosmic Encouragement
                  </h3>
                  <p className="text-slate-300 text-lg leading-relaxed mb-4">
                    You are a divine being of infinite light, woven from the very fabric of the cosmos.
                    Trust in your journey, for every challenge is an invitation to awaken deeper magic within.
                  </p>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    The universe conspires in your favor. You are protected, guided, and deeply loved
                    by forces beyond the veil. Walk your path with courage, knowing you are never alone.
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-3 text-amber-400">
                    <span className="text-2xl">✧</span>
                    <span className="text-lg font-semibold">Blessed be</span>
                    <span className="text-2xl">✧</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={resetReading}
                  className="px-8 py-4 bg-gradient-to-r from-amber-600 to-rose-600
                           text-white text-lg font-semibold rounded-lg
                           hover:from-amber-500 hover:to-rose-500
                           transition-all duration-300 shadow-lg hover:shadow-2xl
                           hover:scale-105 border border-amber-500/50"
                >
                  Begin New Reading
                </button>
              </div>
            </div>
          )}
        </main>

        <footer className="text-center py-8 px-4 text-slate-500 text-sm">
          <p>May the stars illuminate your path and the moon guide your dreams</p>
        </footer>
      </div>
    </div>
  );
}
