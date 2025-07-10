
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
  onTimeBlockSelect?: (prayer: string, time: string) => void;
}

export const FilterTab = ({ 
  masjids, 
  allMasjids, 
  selectedPrayer, 
  selectedTime, 
  onFilterChange, 
  onClearFilter, 
  onToggleFavorite,
  onTimeBlockSelect
}: FilterTabProps) => {
  console.log('FilterTab - masjids count:', masjids.length);
  console.log('FilterTab - selectedPrayer:', selectedPrayer);
  console.log('FilterTab - selectedTime:', selectedTime);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Left Sidebar - Prayer Accordion */}
      <div className="w-full md:w-80 md:flex-shrink-0">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-6">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-lg md:text-xl font-bold text-slate-800">Filter by Prayer</h3>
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
            masjids={allMasjids}
            selectedPrayer={selectedPrayer}
            selectedTime={selectedTime}
            onFilterChange={(prayer, time) => {
              onFilterChange(prayer, time);
              onTimeBlockSelect?.(prayer, time);
            }}
          />
        </div>
      </div>

      {/* Right Content Area - Filtered Results */}
      <div className="flex-1 min-w-0">
        <div className="mb-4 md:mb-6">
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
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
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
          <div className="text-center py-8 md:py-12">
            <p className="text-slate-500 text-lg">
              Select a prayer and time to see matching masjids
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
