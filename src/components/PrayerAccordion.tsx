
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
    { name: 'fajr', label: 'Fajr', baseTime: '05:15', color: 'from-green-800 to-green-700' },
    { name: 'dhuhr', label: 'Dhuhr', baseTime: '12:45', color: 'from-yellow-600 to-yellow-500' },
    { name: 'asr', label: 'Asr', baseTime: '16:15', color: 'from-orange-600 to-orange-500' },
    { name: 'isha', label: 'Isha', baseTime: '19:45', color: 'from-indigo-700 to-indigo-600' }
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
              <div className="bg-white/5 p-2 space-y-1">
                {timeOptions.map((time) => (
                  <Button
                    key={time}
                    onClick={() => handleTimeClick(prayer.name, time)}
                    variant="ghost"
                    className={`w-full justify-start text-slate-700 hover:bg-white/20 ${
                      selectedPrayer === prayer.name && selectedTime === time
                        ? `bg-gradient-to-r ${prayer.color} text-white hover:bg-gradient-to-r hover:${prayer.color}`
                        : ''
                    }`}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
