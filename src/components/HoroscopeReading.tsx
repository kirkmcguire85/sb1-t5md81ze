import { Sparkles, Heart, Briefcase, Flower2 } from 'lucide-react';
import { Horoscope } from '../lib/supabase';

interface HoroscopeReadingProps {
  horoscope: Horoscope;
  zodiacName: string;
}

export default function HoroscopeReading({ horoscope, zodiacName }: HoroscopeReadingProps) {
  const sections = [
    {
      icon: Sparkles,
      title: 'Cosmic Overview',
      content: horoscope.general_reading,
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      icon: Heart,
      title: 'Love & Relationships',
      content: horoscope.love,
      gradient: 'from-rose-500 to-pink-500',
    },
    {
      icon: Briefcase,
      title: 'Career & Purpose',
      content: horoscope.career,
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Flower2,
      title: 'Wellness & Spirit',
      content: horoscope.wellness,
      gradient: 'from-emerald-500 to-teal-500',
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-amber-200 mb-2">
          Your Daily Divination
        </h2>
        <p className="text-xl text-slate-300">
          {zodiacName} - {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-amber-900/30
                         hover:border-amber-500/50 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full bg-gradient-to-br ${section.gradient}
                               shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-amber-100 mb-3">
                    {section.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-lg">
                    {section.content}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        <div className="bg-gradient-to-br from-amber-900/30 to-rose-900/30 rounded-lg p-6
                        border border-amber-500/30 text-center">
          <h3 className="text-2xl font-bold text-amber-200 mb-3">
            Lucky Numbers
          </h3>
          <div className="flex justify-center gap-4 flex-wrap">
            {horoscope.lucky_numbers.map((num, idx) => (
              <div
                key={idx}
                className="w-14 h-14 rounded-full bg-slate-800/80 border-2 border-amber-500/50
                         flex items-center justify-center text-xl font-bold text-amber-200
                         shadow-lg shadow-amber-500/20 hover:scale-110 transition-transform duration-300"
              >
                {num}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-slate-400 italic text-lg">
          "Trust the wisdom of the cosmos, for it flows through you."
        </p>
      </div>
    </div>
  );
}
