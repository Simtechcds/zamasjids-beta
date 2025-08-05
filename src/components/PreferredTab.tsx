
import { Star, ArrowRight, Calendar, Trash2 } from 'lucide-react';
import { MasjidCard } from './MasjidCard';
import { Button } from './ui/button';
import { Masjid } from '@/hooks/useMasjidData';
import { clearAllFavorites } from '@/utils/favoritesStorage';
import { toast } from '@/hooks/use-toast';

interface PreferredTabProps {
  masjids: Masjid[];
  onToggleFavorite: (id: number) => void;
  onSwitchToMasjids: () => void;
}

export const PreferredTab = ({ masjids, onToggleFavorite, onSwitchToMasjids }: PreferredTabProps) => {
  const handleClearAllFavorites = () => {
    clearAllFavorites();
    
    // Update all masjids to unfavorite them
    masjids.forEach(masjid => {
      if (masjid.isFavorite) {
        onToggleFavorite(masjid.id);
      }
    });
    
    toast({
      title: "🧹 Favorites Cleared",
      description: "All your favorite masjids have been removed.",
    });
  };

  if (masjids.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-8 mb-6">
          <Star className="w-16 h-16 text-red-700 stroke-black stroke-2" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-3">
          No Preferred Masjids Yet
        </h3>
        
        <p className="text-white/80 mb-2 max-w-md">
          Start building your personal masjid collection by favoriting the ones you visit regularly
        </p>
        
        <p className="text-white/70 mb-4 max-w-md">
          Click the star icon on any masjid card to add it to your favorites
        </p>

        <div className="bg-emerald-50/80 backdrop-blur-md border border-emerald-200 rounded-xl p-4 mb-6 max-w-md">
          <div className="flex items-center gap-2 text-emerald-700 text-sm">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">Your favorites are automatically saved</span>
          </div>
          <p className="text-emerald-600 text-xs mt-1">
            They'll be here when you return, even after closing your browser
          </p>
        </div>
        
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
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-red-700 fill-current" />
                Your Preferred Masjids
              </h3>
              <p className="text-white/80">
                {masjids.length} masjid{masjids.length !== 1 ? 's' : ''} saved in your collection
              </p>
            </div>
            
            {masjids.length > 0 && (
              <Button
                onClick={handleClearAllFavorites}
                variant="outline"
                size="sm"
                className="bg-red-500/10 text-red-100 hover:bg-red-500/20 hover:text-white border-red-500/30 hover:border-red-400/50 transition-all duration-300"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>

          <div className="mt-3 p-3 bg-emerald-50/60 backdrop-blur-md border border-emerald-200/50 rounded-lg">
            <div className="flex items-center gap-2 text-emerald-700 text-sm">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">Auto-saved to your device</span>
            </div>
            <p className="text-emerald-600 text-xs mt-1">
              Your favorites persist across browser sessions and page refreshes
            </p>
          </div>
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
