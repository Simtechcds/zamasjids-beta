import { MapPin, Star, Calendar, Navigation } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Masjid } from '@/hooks/useMasjidData';
import { openDirections, hasLocationData } from '@/services/locationService';

interface MasjidCardProps {
  masjid: Masjid;
  onToggleFavorite: (id: number) => void;
  selectedPrayer?: string | null;
  selectedTime?: string | null;
}

export const MasjidCard = ({ masjid, onToggleFavorite, selectedPrayer, selectedTime }: MasjidCardProps) => {
  const prayerColors = {
    fajr: { 
      gradient: 'from-[#2A3B29]/80 to-[#3B4D3A]/80', 
      muted: 'from-[#2A3B29]/80 to-[#3B4D3A]/80',
      text: 'text-white'
    },
    dhuhr: { 
      gradient: 'from-[#6B5D42]/80 to-[#8C7C58]/80', 
      muted: 'from-[#6B5D42]/80 to-[#8C7C58]/80',
      text: 'text-white'
    },
    asr: { 
      gradient: 'from-[#6B453C]/80 to-[#875F52]/80', 
      muted: 'from-[#6B453C]/80 to-[#875F52]/80',
      text: 'text-white'
    },
    isha: { 
      gradient: 'from-[#3A2F3F]/80 to-[#4B4155]/80', 
      muted: 'from-[#3A2F3F]/80 to-[#4B4155]/80',
      text: 'text-white'
    },
    jumuah: { 
      gradient: 'from-[#415A77]/80 to-[#5A7A9B]/80', 
      muted: 'from-[#415A77]/80 to-[#5A7A9B]/80',
      text: 'text-white'
    }
  };

  // Fixed province badge colors - light backgrounds with dark text
  const getProvinceBadgeStyle = (province: string) => {
    const provinceColors = {
      'Lusaka': 'bg-emerald-100 text-emerald-900 border-emerald-200 font-semibold',
      'Eastern': 'bg-red-100 text-red-900 border-red-200 font-semibold',
      'Southern': 'bg-blue-100 text-blue-900 border-blue-200 font-semibold',
      'Copperbelt': 'bg-amber-100 text-amber-900 border-amber-200 font-semibold',
      'Central': 'bg-purple-100 text-purple-900 border-purple-200 font-semibold',
      'Northern': 'bg-teal-100 text-teal-900 border-teal-200 font-semibold',
      'Luapula': 'bg-indigo-100 text-indigo-900 border-indigo-200 font-semibold',
      'North-Western': 'bg-rose-100 text-rose-900 border-rose-200 font-semibold',
      'Western': 'bg-cyan-100 text-cyan-900 border-cyan-200 font-semibold',
      'Muchinga': 'bg-violet-100 text-violet-900 border-violet-200 font-semibold'
    };
    
    return provinceColors[province as keyof typeof provinceColors] || 'bg-gray-100 text-gray-900 border-gray-200 font-semibold';
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 hover:shadow-lg relative overflow-hidden">
      {/* Horizontal Right Edge Ribbon for Jumuah with LIVE indicator - positioned lower */}
      {masjid.hasJumuah && masjid.jumuahTime && (
        <div className="absolute top-20 -right-2 z-10">
          <div className="relative">
            <div className={`text-white px-4 py-2 text-xs font-bold shadow-lg ${
              masjid.isLiveJumuah ? 'bg-green-600' : 'bg-[#415A77]'
            }`}>
              <div className="flex items-center gap-1 whitespace-nowrap">
                <Calendar className="w-3 h-3" />
                <span>
                  {masjid.isLiveJumuah && <span className="text-green-200 mr-1">LIVE</span>}
                  Jumuah {masjid.jumuahTime}
                </span>
              </div>
            </div>
            {/* Ribbon arrow pointing left */}
            <div className={`absolute top-0 -left-2 w-0 h-0 border-t-[16px] border-t-transparent border-b-[16px] border-b-transparent border-r-[8px] ${
              masjid.isLiveJumuah ? 'border-r-green-600' : 'border-r-[#415A77]'
            }`}></div>
            {/* Ribbon fold on right */}
            <div className={`absolute top-0 -right-1 w-0 h-0 border-l-[8px] border-t-[16px] border-t-transparent border-b-[16px] border-b-transparent ${
              masjid.isLiveJumuah ? 'border-l-green-800' : 'border-l-[#2d4356]'
            }`}></div>
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-2 flex-1">
          <MapPin className="w-4 h-4 text-slate-600 mt-1 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1">
              {masjid.name}
            </h3>
            <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-3 py-1 mb-3">
              <p className="text-sm text-slate-700 leading-tight font-medium">
                {masjid.area && `${masjid.area}, `}{masjid.city}
              </p>
            </div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge 
                variant="outline" 
                className={`text-xs border-2 ${getProvinceBadgeStyle(masjid.province)}`}
              >
                {masjid.province} Province
              </Badge>
            </div>
          </div>
        </div>
        <button
          onClick={() => onToggleFavorite(masjid.id)}
          className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200 flex-shrink-0"
        >
          <Star 
            className={`w-5 h-5 transition-colors duration-200 ${masjid.isFavorite 
              ? 'fill-red-700 text-red-700' 
              : 'text-red-700 hover:text-red-800 stroke-black stroke-2'
            }`}
          />
        </button>
      </div>

      {/* Prayer Times Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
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

      {/* Get Directions Button */}
      {hasLocationData(masjid.mapsUrl, masjid.name) && (
        <Button
          onClick={() => openDirections(masjid.mapsUrl, masjid.name, masjid.area, masjid.city, masjid.province)}
          variant="outline"
          size="sm"
          className="w-full bg-white/10 border-white/20 text-slate-700 hover:bg-white/20 hover:text-slate-800 transition-all duration-200"
        >
          <Navigation className="w-4 h-4 mr-2" />
          Get Directions
        </Button>
      )}
    </div>
  );
};
