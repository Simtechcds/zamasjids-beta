
import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowUp } from 'lucide-react';
import { Button } from './ui/button';
import { Masjid } from '@/hooks/useMasjidData';

interface PrayerAccordionProps {
  selectedPrayer: string | null;
  selectedTime: string | null;
  onFilterChange: (prayer: string, time: string) => void;
  masjids: Masjid[];
}

export const PrayerAccordion = ({ selectedPrayer, selectedTime, onFilterChange, masjids }: PrayerAccordionProps) => {
  const [expandedPrayer, setExpandedPrayer] = useState<string | null>(null);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  const prayers = [
    { 
      name: 'fajr', 
      label: 'Fajr', 
      color: 'from-[#3B4D3A] to-[#566E52]', 
      bgColor: 'bg-[#3B4D3A]/10', 
      borderColor: 'border-[#566E52]/30',
      hoverColor: 'hover:bg-[#3B4D3A]/20'
    },
    { 
      name: 'dhuhr', 
      label: 'Dhuhr', 
      color: 'from-[#8C7C58] to-[#B2A377]', 
      bgColor: 'bg-[#8C7C58]/10', 
      borderColor: 'border-[#B2A377]/30',
      hoverColor: 'hover:bg-[#8C7C58]/20'
    },
    { 
      name: 'asr', 
      label: 'Asr', 
      color: 'from-[#875F52] to-[#A77A6C]', 
      bgColor: 'bg-[#875F52]/10', 
      borderColor: 'border-[#A77A6C]/30',
      hoverColor: 'hover:bg-[#875F52]/20'
    },
    { 
      name: 'isha', 
      label: 'Isha', 
      color: 'from-[#4B4155] to-[#6A5C74]', 
      bgColor: 'bg-[#4B4155]/10', 
      borderColor: 'border-[#6A5C74]/30',
      hoverColor: 'hover:bg-[#4B4155]/20'
    },
    { 
      name: 'jumuah', 
      label: 'Jumuah', 
      color: 'from-[#415A77] to-[#5A7A9B]', 
      bgColor: 'bg-[#415A77]/10', 
      borderColor: 'border-[#5A7A9B]/30',
      hoverColor: 'hover:bg-[#415A77]/20'
    }
  ];

  // Generate unique times for each prayer from actual masjid data
  const getAvailableTimes = (prayerName: string) => {
    const times = new Set<string>();
    if (prayerName === 'jumuah') {
      // For Jumuah, get times from jumuahTime field
      console.log(`🕌 Getting Jumuah times from ${masjids.length} masjids...`);
      const jumuahMasjids = masjids.filter(m => m.jumuahTime);
      console.log(`🕌 Found ${jumuahMasjids.length} masjids with Jumuah times:`);
      jumuahMasjids.forEach(masjid => {
        console.log(`   - ${masjid.name}: ${masjid.jumuahTime}`);
        times.add(masjid.jumuahTime);
      });
      console.log(`🕌 Unique Jumuah times: [${Array.from(times).join(', ')}]`);
    } else {
      // For regular prayers, get times from prayerTimes object
      masjids.forEach(masjid => {
        const time = masjid.prayerTimes[prayerName as keyof typeof masjid.prayerTimes];
        if (time) {
          times.add(time);
        }
      });
    }
    return Array.from(times).sort();
  };

  const handlePrayerClick = (prayerName: string) => {
    setExpandedPrayer(expandedPrayer === prayerName ? null : prayerName);
  };

  const handleTimeClick = (prayer: string, time: string) => {
    onFilterChange(prayer, time);
    
    // On mobile, scroll to results and show back-to-top button
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        const resultsSection = document.getElementById('filter-results');
        if (resultsSection) {
          resultsSection.scrollIntoView({ behavior: 'smooth' });
          setShowScrollToTop(true);
        }
      }, 300);
    }
  };

  const scrollToTop = () => {
    const filterSection = document.getElementById('filter-accordion');
    if (filterSection) {
      filterSection.scrollIntoView({ behavior: 'smooth' });
      setShowScrollToTop(false);
    }
  };

  return (
    <div className="relative">
      <div id="filter-accordion" className="space-y-2">
        {prayers.map((prayer) => {
          const isExpanded = expandedPrayer === prayer.name;
          const availableTimes = getAvailableTimes(prayer.name);
          
          // Only show prayer if there are times available
          if (availableTimes.length === 0) return null;
          
          return (
            <div key={prayer.name} className="border border-white/20 rounded-lg overflow-hidden">
              <button
                onClick={() => handlePrayerClick(prayer.name)}
                className={`w-full p-4 text-left flex items-center justify-between bg-gradient-to-r ${prayer.color} text-white font-semibold hover:opacity-90 transition-opacity duration-200`}
              >
                <span className="flex items-center gap-2">
                  {prayer.label}
                  <span className="text-xs opacity-75">({availableTimes.length} times)</span>
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>

              {isExpanded && (
                <div className={`${prayer.bgColor} p-3`}>
                  <div className="flex flex-col gap-2">
                     {availableTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => handleTimeClick(prayer.name, time)}
                        className={`
                          px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all duration-100
                          ${selectedPrayer === prayer.name && selectedTime === time
                            ? `bg-gradient-to-r ${prayer.color} text-white border-current shadow-md`
                            : `text-slate-700 border-current ${prayer.hoverColor} hover:shadow-sm`
                          }
                        `}
                        style={{
                          borderColor: selectedPrayer === prayer.name && selectedTime === time 
                            ? 'currentColor'
                            : prayer.name === 'fajr' ? '#566E52'
                            : prayer.name === 'dhuhr' ? '#B2A377'
                            : prayer.name === 'asr' ? '#A77A6C'
                            : prayer.name === 'isha' ? '#6A5C74'
                            : '#5A7A9B',
                          backgroundColor: selectedPrayer === prayer.name && selectedTime === time
                            ? undefined
                            : prayer.name === 'fajr' ? '#566E52' + '20'
                            : prayer.name === 'dhuhr' ? '#B2A377' + '20'
                            : prayer.name === 'asr' ? '#A77A6C' + '20'
                            : prayer.name === 'isha' ? '#6A5C74' + '20'
                            : '#5A7A9B' + '20'
                        }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile scroll-to-top button */}
      {showScrollToTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 rounded-full w-12 h-12 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-lg lg:hidden"
          size="sm"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
};
