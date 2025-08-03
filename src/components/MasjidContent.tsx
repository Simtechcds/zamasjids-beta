
import { MasjidsTab } from './MasjidsTab';
import { FilterTab } from './FilterTab';
import { PreferredTab } from './PreferredTab';
import { Masjid } from '@/hooks/useMasjidData';

interface MasjidContentProps {
  activeTab: string;
  isLoading: boolean;
  error: string | null;
  masjids: Masjid[];
  allMasjids: Masjid[]; // Add this to maintain reference to all masjids
  selectedPrayer: string | null;
  selectedTime: string | null;
  onFilterChange: (prayer: string, time: string) => void;
  onClearFilter: () => void;
  onToggleFavorite: (id: number) => void;
  onSwitchToMasjids: () => void;
  onTimeBlockSelect?: (prayer: string, time: string) => void;
  isOffline?: boolean;
  isSearching?: boolean;
  isFiltering?: boolean;
  searchResultCount?: number;
}

export const MasjidContent = ({ 
  activeTab, 
  isLoading, 
  error, 
  masjids, 
  allMasjids,
  selectedPrayer, 
  selectedTime, 
  onFilterChange, 
  onClearFilter, 
  onToggleFavorite, 
  onSwitchToMasjids,
  onTimeBlockSelect,
  isOffline = false,
  isSearching = false,
  searchResultCount = 0
}: MasjidContentProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
          <p className="text-slate-700 font-medium text-lg">Loading Zambia Masjid Times...</p>
          <p className="text-slate-600 text-sm mt-2">Fetching prayer schedules from API</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="bg-red-50/80 backdrop-blur-md border border-red-200 rounded-xl p-8 text-center">
          <p className="text-red-700 font-medium">Error: {error}</p>
          <p className="text-red-600 text-sm mt-2">
            {isOffline ? 'You are offline - using cached data' : 'Using fallback data while we resolve the issue'}
          </p>
        </div>
      </div>
    );
  }

  // Show offline indicator
  if (isOffline && masjids.length > 0) {
    return (
      <div className="space-y-4">
        <div className="bg-blue-50/80 backdrop-blur-md border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-blue-700 font-medium">📴 Offline Mode</p>
          <p className="text-blue-600 text-sm">Using cached masjid data</p>
        </div>
        {renderTabContent()}
      </div>
    );
  }

  // Show search results indicator
  if (isSearching) {
    return (
      <div className="space-y-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-center">
          <p className="text-slate-800 font-medium">
            🔍 Search Results: {searchResultCount} masjid{searchResultCount !== 1 ? 's' : ''} found
          </p>
        </div>
        {renderTabContent()}
      </div>
    );
  }

  function renderTabContent() {
    const filteredMasjids = selectedPrayer && selectedTime 
      ? masjids.filter(masjid => {
          // Same filtering logic as in FilterTab for consistency
          const prayerTime = selectedPrayer === 'jumuah' 
            ? masjid.jumuahTime 
            : masjid.prayerTimes[selectedPrayer as keyof typeof masjid.prayerTimes];
          return prayerTime === selectedTime;
        })
      : masjids;

    const favoriteMasjids = masjids.filter(masjid => masjid.isFavorite);

    switch (activeTab) {
      case 'MASJIDS':
        return <MasjidsTab masjids={masjids} onToggleFavorite={onToggleFavorite} />;
      case 'FILTER':
        return (
          <FilterTab 
            masjids={filteredMasjids}
            allMasjids={allMasjids}
            selectedPrayer={selectedPrayer}
            selectedTime={selectedTime}
            onFilterChange={onFilterChange}
            onClearFilter={onClearFilter}
            onToggleFavorite={onToggleFavorite}
            onTimeBlockSelect={onTimeBlockSelect}
          />
        );
      case 'PREFERRED':
        return (
          <PreferredTab 
            masjids={favoriteMasjids} 
            onToggleFavorite={onToggleFavorite} 
            onSwitchToMasjids={onSwitchToMasjids} 
          />
        );
      default:
        return <MasjidsTab masjids={masjids} onToggleFavorite={onToggleFavorite} />;
    }
  }

  return renderTabContent();
};
