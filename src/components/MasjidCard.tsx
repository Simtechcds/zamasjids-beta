
import { MapPin, Star } from 'lucide-react';
import { Masjid } from '@/hooks/useMasjidData';

interface MasjidCardProps {
  masjid: Masjid;
  onToggleFavorite: (id: number) => void;
  selectedPrayer?: string | null;
  selectedTime?: string | null;
}

export const MasjidCard = ({ masjid, onToggleFavorite, selectedPrayer, selectedTime }: MasjidCardProps) => {
  const prayerColors = {
    fajr: { gradient: 'from-[#3B4D3A] to-[#566E52]', muted: 'from-[#3B4D3A]/50 to-[#566E52]/50' },
    dhuhr: { gradient: 'from-[#8C7C58] to-[#B2A377]', muted: 'from-[#8C7C58]/50 to-[#B2A377]/50' },
    asr: { gradient: 'from-[#875F52] to-[#A77A6C]', muted: 'from-[#875F52]/50 to-[#A77A6C]/50' },
    isha: { gradient: 'from-[#4B4155] to-[#6A5C74]', muted: 'from-[#4B4155]/50 to-[#6A5C74]/50' }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 hover:shadow-lg">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-slate-600" />
          <div>
            <h3 className="text-lg font-bold text-slate-800">{masjid.name}</h3>
            <p className="text-sm text-slate-600">{masjid.location}</p>
          </div>
        </div>
        <button
          onClick={() => onToggleFavorite(masjid.id)}
          className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200"
        >
          <Star 
            className={`w-5 h-5 ${masjid.isFavorite 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'text-slate-400 hover:text-yellow-400'
            }`}
          />
        </button>
      </div>

      {/* Prayer Times Grid */}
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(masjid.prayerTimes).map(([prayer, time]) => {
          const isSelected = selectedPrayer === prayer && selectedTime === time;
          const colors = prayerColors[prayer as keyof typeof prayerColors];
          
          return (
            <div
              key={prayer}
              className={`
                rounded-lg p-3 text-center transition-all duration-200 border-2
                ${isSelected 
                  ? `bg-gradient-to-r ${colors.gradient} text-white border-white/30 shadow-md` 
                  : `bg-gradient-to-r ${colors.muted} text-slate-700 border-transparent hover:border-white/20`
                }
              `}
            >
              <p className="text-xs font-semibold capitalize mb-1 opacity-90">
                {prayer}
              </p>
              <p className="text-sm font-bold">
                {time}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
