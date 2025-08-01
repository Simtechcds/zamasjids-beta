import { PrayerAccordion } from './PrayerAccordion';
import { MasjidCard } from './MasjidCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Calendar } from 'lucide-react';
import { Masjid } from '@/hooks/useMasjidData';
import { useEffect, useRef, useState } from 'react';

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
  const resultsRef = useRef<HTMLDivElement>(null);
  const [showJumuahOnly, setShowJumuahOnly] = useState(false);

  // Apply Jumuah filter
  const filteredMasjids = showJumuahOnly 
    ? masjids.filter(masjid => masjid.hasJumuah)
    : masjids;

  // Mobile slide-down effect when time block is selected
  useEffect(() => {
    if (selectedPrayer && selectedTime && resultsRef.current) {
      // Check if mobile view (screen width < 768px)
      const isMobile = window.innerWidth < 768;
      
      if (isMobile) {
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }, 300); // Small delay to allow content to render
      }
    }
  }, [selectedPrayer, selectedTime]);

  const hasAnyFilters = selectedPrayer || selectedTime || showJumuahOnly;

  const handleClearAllFilters = () => {
    onClearFilter();
    setShowJumuahOnly(false);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Left Sidebar - Prayer Accordion */}
      <div className="w-full md:w-80 md:flex-shrink-0">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-6">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-lg md:text-xl font-bold text-slate-800">Filter by Prayer</h3>
            {hasAnyFilters && (
              <Button
                onClick={handleClearAllFilters}
                variant="ghost"
                size="sm"
                className="text-slate-600 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>

          {/* Jumuah Filter Toggle */}
          <div className="mb-4 p-3 bg-white/5 rounded-lg border border-white/10">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={showJumuahOnly}
                onChange={(e) => setShowJumuahOnly(e.target.checked)}
                className="w-4 h-4 text-amber-600 bg-white/10 border-white/20 rounded focus:ring-amber-500"
              />
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-medium text-slate-800">Show Jumuah Only</span>
              </div>
            </label>
            {showJumuahOnly && (
              <Badge variant="outline" className="mt-2 text-xs bg-amber-100 text-amber-900 border-amber-300">
                {allMasjids.filter(m => m.hasJumuah).length} masjids have Jumuah
              </Badge>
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
      <div className="flex-1 min-w-0" ref={resultsRef}>
        <div className="mb-4 md:mb-6">
          {selectedPrayer && selectedTime ? (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-slate-800 capitalize">
                {selectedPrayer} Prayer at {selectedTime}
              </h3>
              <p className="text-slate-600">
                Showing {filteredMasjids.length} masjid{filteredMasjids.length !== 1 ? 's' : ''}
                {showJumuahOnly && ' with Jumuah'}
              </p>
            </div>
          ) : showJumuahOnly ? (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-600" />
                Masjids with Jumuah
              </h3>
              <p className="text-slate-600">
                Showing {filteredMasjids.length} masjid{filteredMasjids.length !== 1 ? 's' : ''} that have Jumuah prayers
              </p>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-slate-800">
                Select a prayer time or filter option
              </h3>
              <p className="text-slate-600">
                Choose from the prayer options on the left or filter by Jumuah
              </p>
            </div>
          )}
        </div>

        {(selectedPrayer && selectedTime) || showJumuahOnly ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
            {filteredMasjids.map((masjid) => (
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
              Select a prayer and time to see matching masjids, or filter by Jumuah
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
