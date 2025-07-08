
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
    fajr: 'from-green-800 to-green-700',
    dhuhr: 'from-yellow-600 to-yellow-500', 
    asr: 'from-orange-600 to-orange-500',
    isha: 'from-indigo-700 to-indigo-600'
  };

  const getPrayerStyle = (prayer: string, time: string) => {
    const isSelected = selectedPrayer === prayer && selectedTime === time;
    const baseClasses = `p-3 rounded-lg text-white font-semibold text-center transition-all duration-300`;
    
    if (isSelected) {
      return `${baseClasses} bg-gradient-to-br ${prayerColors[prayer as keyof typeof prayerColors]} shadow-lg transform scale-105`;
    }
    
    return `${baseClasses} bg-gradient-to-br ${prayerColors[prayer as keyof typeof prayerColors]} opacity-70 hover:opacity-90`;
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 hover:shadow-lg transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-slate-600" />
          <div>
            <h3 className="font-bold text-slate-800 text-lg">{masjid.name}</h3>
            <p className="text-slate-600 text-sm">{masjid.location}</p>
          </div>
        </div>
        
        <button
          onClick={() => onToggleFavorite(masjid.id)}
          className="p-2 hover:bg-white/30 rounded-full transition-all duration-200"
          title="Click to favorite this masjid"
        >
          <Star 
            className={`w-6 h-6 transition-colors duration-200 ${
              masjid.isFavorite 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-slate-400 hover:text-yellow-400'
            }`} 
          />
        </button>
      </div>

      {/* Prayer Times Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className={getPrayerStyle('fajr', masjid.prayerTimes.fajr)}>
          <div className="text-sm opacity-90">Fajr</div>
          <div className="text-lg font-bold">{masjid.prayerTimes.fajr}</div>
        </div>
        
        <div className={getPrayerStyle('dhuhr', masjid.prayerTimes.dhuhr)}>
          <div className="text-sm opacity-90">Dhuhr</div>
          <div className="text-lg font-bold">{masjid.prayerTimes.dhuhr}</div>
        </div>
        
        <div className={getPrayerStyle('asr', masjid.prayerTimes.asr)}>
          <div className="text-sm opacity-90">Asr</div>
          <div className="text-lg font-bold">{masjid.prayerTimes.asr}</div>
        </div>
        
        <div className={getPrayerStyle('isha', masjid.prayerTimes.isha)}>
          <div className="text-sm opacity-90">Isha</div>
          <div className="text-lg font-bold">{masjid.prayerTimes.isha}</div>
        </div>
      </div>
    </div>
  );
};
