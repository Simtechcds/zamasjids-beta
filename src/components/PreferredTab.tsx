
import { Heart, ArrowRight } from 'lucide-react';
import { MasjidCard } from './MasjidCard';
import { Button } from './ui/button';
import { Masjid } from '@/hooks/useMasjidData';

interface PreferredTabProps {
  masjids: Masjid[];
  onToggleFavorite: (id: number) => void;
  onSwitchToMasjids: () => void;
}

export const PreferredTab = ({ masjids, onToggleFavorite, onSwitchToMasjids }: PreferredTabProps) => {
  if (masjids.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-8 mb-6">
          <Heart className="w-16 h-16 text-slate-400" />
        </div>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-3">
          No Preferred Masjids Yet
        </h3>
        
        <p className="text-slate-600 mb-2 max-w-md">
          Start building your personal masjid collection by favoriting the ones you visit regularly
        </p>
        
        <p className="text-slate-500 mb-8 max-w-md">
          Click the star icon on any masjid card to add it to your favorites
        </p>
        
        <Button
          onClick={onSwitchToMasjids}
          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Browse Masjids
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
          <h3 className="text-lg font-semibold text-slate-800">
            Your Preferred Masjids
          </h3>
          <p className="text-slate-600">
            {masjids.length} masjid{masjids.length !== 1 ? 's' : ''} in your collection
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {masjids.map((masjid) => (
          <MasjidCard 
            key={masjid.id} 
            masjid={masjid} 
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};
