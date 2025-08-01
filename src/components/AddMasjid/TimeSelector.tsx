
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TimeSelectorProps {
  prayer: string;
  label: string;
  onTimeChange: (prayer: string, type: 'hour' | 'minute', value: string) => void;
}

const TIME_RESTRICTIONS = {
  fajr: { hours: ['04', '05', '06'] },
  dhuhr: { hours: ['12', '13'] },
  asr: { hours: ['16', '17'] },
  isha: { hours: ['18', '19', '20'] },
  jumuah: { hours: ['12', '13', '14'] }
};

const generateMinutes = () => {
  const minutes = [];
  for (let i = 0; i < 60; i++) {
    minutes.push(i.toString().padStart(2, '0'));
  }
  return minutes;
};

export const TimeSelector = ({ prayer, label, onTimeChange }: TimeSelectorProps) => {
  const restrictions = TIME_RESTRICTIONS[prayer as keyof typeof TIME_RESTRICTIONS];
  const minutes = generateMinutes();
  
  return (
    <div className="w-full">
      <Label className="text-white mb-2 block text-sm">{label}</Label>
      <div className="flex gap-2 items-center">
        <Select onValueChange={(value) => onTimeChange(prayer, 'hour', value)}>
          <SelectTrigger className="bg-white/10 border-white/20 text-white flex-1 min-w-0">
            <SelectValue placeholder="HH" />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-white/20">
            {restrictions.hours.map((hour) => (
              <SelectItem key={hour} value={hour} className="text-white hover:bg-white/10 focus:bg-white/10">
                {hour}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-white text-lg font-bold">:</span>
        <Select onValueChange={(value) => onTimeChange(prayer, 'minute', value)}>
          <SelectTrigger className="bg-white/10 border-white/20 text-white flex-1 min-w-0">
            <SelectValue placeholder="MM" />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-white/20 max-h-48">
            {minutes.map((minute) => (
              <SelectItem key={minute} value={minute} className="text-white hover:bg-white/10 focus:bg-white/10">
                {minute}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
