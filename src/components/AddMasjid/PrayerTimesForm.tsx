
import { Clock } from 'lucide-react';
import { TimeSelector } from './TimeSelector';

interface PrayerTimesFormProps {
  onTimeChange: (prayer: string, type: 'hour' | 'minute', value: string) => void;
}

export const PrayerTimesForm = ({ onTimeChange }: PrayerTimesFormProps) => {
  return (
    <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
      <h3 className="text-lg font-semibold text-amber-300 mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5" />
        Prayer Times
      </h3>
      
      {/* Mobile: 2x2 grid, Tablet/Desktop: 4 columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <TimeSelector prayer="fajr" label="Fajr" onTimeChange={onTimeChange} />
        <TimeSelector prayer="dhuhr" label="Dhuhr" onTimeChange={onTimeChange} />
        <TimeSelector prayer="asr" label="Asr" onTimeChange={onTimeChange} />
        <TimeSelector prayer="isha" label="Isha" onTimeChange={onTimeChange} />
      </div>
    </div>
  );
};
