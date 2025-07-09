
import { PrayerAccordion } from './PrayerAccordion';
import { MasjidCard } from './MasjidCard';
import { Button } from './ui/button';
import { X } from 'lucide-react';
import { Masjid } from '@/hooks/useMasjidData';

interface FilterTabProps {
  masjids: Masjid[];
  allMasjids: Masjid[];
  selectedPrayer: string | null;
  selectedTime: string | null;
  onFilterChange: (prayer: string, time: string) => void;
  onClearFilter: () => void;
  onToggleFavorite: (id: number) => void;
}

export const FilterTab = ({ 
  masjids, 
  allMasjids,
  selectedPrayer, 
  selectedTime, 
  onFilterChange, 
  onClearFilter, 
  onToggleFavorite 
}: FilterTabProps) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Left Sidebar - Prayer Accordion */}
      <div className="lg:w-80 flex-shrink-0">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800">Filter by Prayer</h3>
            {selectedPrayer && selectedTime && (
              <Button
                onClick={onClearFilter}
                variant="ghost"
                size="sm"
                className="text-slate-600 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
          
          <PrayerAccordion 
            selectedPrayer={selectedPrayer}
            selectedTime={selectedTime}
            onFilterChange={onFilterChange}
            masjids={allMasjids}
          />
        </div>
      </div>

      {/* Right Content Area - Filtered Results */}
      <div id="filter-results" className="flex-1">
        <div className="mb-6">
          {selectedPrayer && selectedTime ? (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-slate-800 capitalize">
                {selectedPrayer} Prayer at {selectedTime}
              </h3>
              <p className="text-slate-600">
                Showing {masjids.length} masjid{masjids.length !== 1 ? 's' : ''}
              </p>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-slate-800">
                Select a prayer time to filter masjids
              </h3>
              <p className="text-slate-600">
                Choose from the prayer options on the left
              </p>
            </div>
          )}
        </div>

        {selectedPrayer && selectedTime ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
            {masjids.map((masjid) => (
              <MasjidCard 
                key={masjid.id} 
                masjid={masjid} 
                onToggleFavorite={onToggleFavorite}
                selectedPrayer={selectedPrayer}
                selectedTime={selectedTime}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">
              Select a prayer and time to see matching masjids
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
