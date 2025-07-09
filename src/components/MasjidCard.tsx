
import { MapPin, Star } from 'lucide-react';
import { Badge } from './ui/badge';
import { Masjid } from '@/hooks/useMasjidData';

interface MasjidCardProps {
  masjid: Masjid;
  onToggleFavorite: (id: number) => void;
  selectedPrayer?: string | null;
  selectedTime?: string | null;
}

export const MasjidCard = ({ masjid, onToggleFavorite, selectedPrayer, selectedTime }: MasjidCardProps) => {
  const prayerColors = {
    fajr: { 
      gradient: 'from-emerald-700 to-emerald-800', 
      muted: 'from-emerald-600/80 to-emerald-700/80',
      text: 'text-white'
    },
    dhuhr: { 
      gradient: 'from-amber-600 to-amber-700', 
      muted: 'from-amber-500/80 to-amber-600/80',
      text: 'text-white'
    },
    asr: { 
      gradient: 'from-orange-600 to-orange-700', 
      muted: 'from-orange-500/80 to-orange-600/80',
      text: 'text-white'
    },
    isha: { 
      gradient: 'from-indigo-700 to-indigo-800', 
      muted: 'from-indigo-600/80 to-indigo-700/80',
      text: 'text-white'
    }
  };

  // Fixed province badge colors with proper contrast and visibility
  const getProvinceBadgeStyle = (province: string) => {
    const provinceColors = {
      'Lusaka': 'bg-emerald-500 text-white border-emerald-600 font-semibold shadow-sm',
      'Eastern': 'bg-red-500 text-white border-red-600 font-semibold shadow-sm',
      'Southern': 'bg-blue-500 text-white border-blue-600 font-semibold shadow-sm',
      'Copperbelt': 'bg-amber-500 text-white border-amber-600 font-semibold shadow-sm',
      'Central': 'bg-purple-500 text-white border-purple-600 font-semibold shadow-sm',
      'Northern': 'bg-teal-500 text-white border-teal-600 font-semibold shadow-sm',
      'Luapula': 'bg-indigo-500 text-white border-indigo-600 font-semibold shadow-sm',
      'North-Western': 'bg-rose-500 text-white border-rose-600 font-semibold shadow-sm',
      'Western': 'bg-cyan-500 text-white border-cyan-600 font-semibold shadow-sm',
      'Muchinga': 'bg-violet-500 text-white border-violet-600 font-semibold shadow-sm'
    };
    
    return provinceColors[province as keyof typeof provinceColors] || 'bg-gray-500 text-white border-gray-600 font-semibold shadow-sm';
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 hover:shadow-lg">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-2 flex-1">
          <MapPin className="w-4 h-4 text-slate-600 mt-1 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1">
              {masjid.name}
            </h3>
            <p className="text-sm text-slate-600 leading-tight mb-2">
              {masjid.area && `${masjid.area}, `}{masjid.city}
            </p>
            <Badge 
              variant="outline" 
              className={`text-xs border-2 ${getProvinceBadgeStyle(masjid.province)}`}
            >
              {masjid.province} Province
            </Badge>
          </div>
        </div>
        <button
          onClick={() => onToggleFavorite(masjid.id)}
          className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200 flex-shrink-0"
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
                  ? `bg-gradient-to-r ${colors.gradient} ${colors.text} border-white/30 shadow-md` 
                  : `bg-gradient-to-r ${colors.muted} ${colors.text} border-transparent hover:border-white/20`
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
