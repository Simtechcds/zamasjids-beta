
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';

interface PrayerAccordionProps {
  selectedPrayer: string | null;
  selectedTime: string | null;
  onFilterChange: (prayer: string, time: string) => void;
}

export const PrayerAccordion = ({ selectedPrayer, selectedTime, onFilterChange }: PrayerAccordionProps) => {
  const [expandedPrayer, setExpandedPrayer] = useState<string | null>(null);

  const prayers = [
    { name: 'fajr', label: 'Fajr', baseTime: '05:15', color: 'from-green-700 to-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
    { name: 'dhuhr', label: 'Dhuhr', baseTime: '12:45', color: 'from-yellow-500 to-yellow-400', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' },
    { name: 'asr', label: 'Asr', baseTime: '16:15', color: 'from-orange-500 to-orange-400', bgColor: 'bg-orange-50', borderColor: 'border-orange-200' },
    { name: 'isha', label: 'Isha', baseTime: '19:45', color: 'from-indigo-600 to-indigo-500', bgColor: 'bg-indigo-50', borderColor: 'border-indigo-200' }
  ];

  const generateTimeOptions = (baseTime: string) => {
    const [hours, minutes] = baseTime.split(':').map(Number);
    const times = [];
    
    // Generate times ±15 minutes in 5-minute increments
    for (let offset = -15; offset <= 15; offset += 5) {
      const totalMinutes = hours * 60 + minutes + offset;
      const newHours = Math.floor(totalMinutes / 60);
      const newMinutes = totalMinutes % 60;
      
      if (newHours >= 0 && newHours < 24) {
        times.push(`${newHours.toString().padStart(2, '0')}:${newMinutes.toString().padStart(2, '0')}`);
      }
    }
    
    return times;
  };

  const handlePrayerClick = (prayerName: string) => {
    setExpandedPrayer(expandedPrayer === prayerName ? null : prayerName);
  };

  const handleTimeClick = (prayer: string, time: string) => {
    onFilterChange(prayer, time);
  };

  return (
    <div className="space-y-2">
      {prayers.map((prayer) => {
        const isExpanded = expandedPrayer === prayer.name;
        const timeOptions = generateTimeOptions(prayer.baseTime);
        
        return (
          <div key={prayer.name} className="border border-white/20 rounded-lg overflow-hidden">
            {/* Prayer Header */}
            <button
              onClick={() => handlePrayerClick(prayer.name)}
              className={`w-full p-4 text-left flex items-center justify-between bg-gradient-to-r ${prayer.color} text-white font-semibold hover:opacity-90 transition-opacity duration-200`}
            >
              <span>{prayer.label}</span>
              {isExpanded ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>

            {/* Time Options */}
            {isExpanded && (
              <div className={`${prayer.bgColor} p-3`}>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2">
                  {timeOptions.map((time) => (
                    <button
                      key={time}
                      onClick={() => handleTimeClick(prayer.name, time)}
                      className={`
                        px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all duration-200
                        ${selectedPrayer === prayer.name && selectedTime === time
                          ? `bg-gradient-to-r ${prayer.color} text-white ${prayer.borderColor} shadow-md`
                          : `bg-white text-slate-700 ${prayer.borderColor} hover:${prayer.bgColor} hover:shadow-sm`
                        }
                      `}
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
  );
};
