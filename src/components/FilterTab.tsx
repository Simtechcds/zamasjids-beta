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

  // Filter masjids based on selected prayer and time
  const filteredMasjids = selectedPrayer && selectedTime
    ? masjids.filter(masjid => {
        if (selectedPrayer === 'jumuah') {
          // For Jumuah, match the specific time
          const matches = masjid.hasJumuah && masjid.jumuahTime === selectedTime;
          if (masjid.name.includes("DA'WAH") || masjid.jumuahTime === "12:55") {
            console.log(`🔍 JUMUAH FILTER DEBUG: ${masjid.name}`);
            console.log(`   hasJumuah: ${masjid.hasJumuah}`);
            console.log(`   jumuahTime: "${masjid.jumuahTime}"`);
            console.log(`   selectedTime: "${selectedTime}"`);
            console.log(`   matches: ${matches}`);
          }
          return matches;
        } else {
          // For regular prayers, match the prayer time
          const masjidTime = masjid.prayerTimes[selectedPrayer as keyof typeof masjid.prayerTimes];
          return masjidTime === selectedTime;
        }
      })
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

  const hasAnyFilters = selectedPrayer || selectedTime;

  const handleClearAllFilters = () => {
    onClearFilter();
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
              <h3 className="text-lg font-semibold text-slate-800 capitalize flex items-center gap-2">
                {selectedPrayer === 'jumuah' && <Calendar className="w-5 h-5 text-[#415A77]" />}
                {selectedPrayer} Prayer at {selectedTime}
              </h3>
              <p className="text-slate-600">
                Showing {filteredMasjids.length} masjid{filteredMasjids.length !== 1 ? 's' : ''}
                {selectedPrayer === 'jumuah' && ' with Jumuah'}
              </p>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-slate-800">
                Select a prayer time
              </h3>
              <p className="text-slate-600">
                Choose from the prayer options on the left
              </p>
            </div>
          )}
        </div>

        {selectedPrayer && selectedTime ? (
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
              Select a prayer and time to see matching masjids
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
