
import { useState } from 'react';
import { Clock, Calendar, CalendarDays } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { TimeSelector } from './TimeSelector';

interface TabbedPrayerTimesFormProps {
  onTimeChange: (prayer: string, type: 'hour' | 'minute', value: string) => void;
  onDataChange: (data: any) => void;
}

const PRAYER_THEMES = {
  fajr: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-300', accent: 'bg-blue-500' },
  dhuhr: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-300', accent: 'bg-amber-500' },
  asr: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-300', accent: 'bg-orange-500' },
  isha: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-300', accent: 'bg-purple-500' }
};

export const TabbedPrayerTimesForm = ({ onTimeChange, onDataChange }: TabbedPrayerTimesFormProps) => {
  const [useYearlyTimes, setUseYearlyTimes] = useState(false);
  const [expiryDates, setExpiryDates] = useState({
    fajr: '',
    dhuhr: '',
    asr: '',
    isha: ''
  });
  const [yearlyTimes, setYearlyTimes] = useState([
    { id: 1, dateRange: '', prayer: 'fajr', time: '' }
  ]);

  const handleExpiryChange = (prayer: string, date: string) => {
    setExpiryDates(prev => ({ ...prev, [prayer]: date }));
    onDataChange({ type: 'expiry', prayer, date });
  };

  const addYearlyTimeEntry = () => {
    setYearlyTimes(prev => [...prev, { 
      id: Date.now(), 
      dateRange: '', 
      prayer: 'fajr', 
      time: '' 
    }]);
  };

  const updateYearlyTime = (id: number, field: string, value: string) => {
    setYearlyTimes(prev => prev.map(entry => 
      entry.id === id ? { ...entry, [field]: value } : entry
    ));
    onDataChange({ type: 'yearly', data: yearlyTimes });
  };

  const removeYearlyTime = (id: number) => {
    setYearlyTimes(prev => prev.filter(entry => entry.id !== id));
  };

  return (
    <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
      <h3 className="text-lg font-semibold text-amber-300 mb-6 flex items-center gap-2">
        <Clock className="w-5 h-5" />
        Prayer Times Configuration
      </h3>
      
      <Tabs defaultValue="fajr" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-white/5 p-1 rounded-lg mb-6">
          {Object.entries(PRAYER_THEMES).map(([prayer, theme]) => (
            <TabsTrigger 
              key={prayer}
              value={prayer}
              className={`${theme.text} data-[state=active]:${theme.bg} data-[state=active]:${theme.border} data-[state=active]:border capitalize font-medium`}
            >
              {prayer}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(PRAYER_THEMES).map(([prayer, theme]) => (
          <TabsContent key={prayer} value={prayer} className="space-y-4">
            <div className={`${theme.bg} ${theme.border} border rounded-xl p-4`}>
              <div className="grid md:grid-cols-2 gap-4">
                {/* Time Selector */}
                <div>
                  <Label className={`${theme.text} mb-2 block font-medium`}>
                    {prayer.charAt(0).toUpperCase() + prayer.slice(1)} Time
                  </Label>
                  <TimeSelector 
                    prayer={prayer} 
                    label="" 
                    onTimeChange={onTimeChange}
                  />
                </div>

                {/* Expiry Date */}
                <div>
                  <Label className={`${theme.text} mb-2 block font-medium flex items-center gap-2`}>
                    <Calendar className="w-4 h-4" />
                    Expiry Date
                  </Label>
                  <Input
                    type="date"
                    value={expiryDates[prayer as keyof typeof expiryDates]}
                    onChange={(e) => handleExpiryChange(prayer, e.target.value)}
                    className="bg-white/10 border-white/20 text-white"
                  />
                  <p className="text-xs text-white/60 mt-1">
                    When this prayer time schedule expires
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Yearly Times Toggle */}
      <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <CalendarDays className="w-5 h-5 text-green-400" />
            <div>
              <Label className="text-green-300 font-medium">Yearly Prayer Schedule</Label>
              <p className="text-xs text-white/60">Configure different times for different periods of the year</p>
            </div>
          </div>
          <Switch 
            checked={useYearlyTimes}
            onCheckedChange={setUseYearlyTimes}
            className="data-[state=checked]:bg-green-500"
          />
        </div>

        {useYearlyTimes && (
          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-2 text-xs font-medium text-white/70 mb-2">
              <div className="col-span-5 md:col-span-4">Date Range</div>
              <div className="col-span-3 md:col-span-2">Prayer</div>
              <div className="col-span-3 md:col-span-2">Time</div>
              <div className="col-span-1 md:col-span-1">Actions</div>
            </div>

            {yearlyTimes.map((entry) => (
              <div key={entry.id} className="grid grid-cols-12 gap-2 items-end">
                <div className="col-span-5 md:col-span-4">
                  <Input
                    placeholder="1 Jan - 24 Feb"
                    value={entry.dateRange}
                    onChange={(e) => updateYearlyTime(entry.id, 'dateRange', e.target.value)}
                    className="bg-white/10 border-white/20 text-white text-xs"
                  />
                </div>
                <div className="col-span-3 md:col-span-2">
                  <select
                    value={entry.prayer}
                    onChange={(e) => updateYearlyTime(entry.id, 'prayer', e.target.value)}
                    className="w-full h-10 bg-white/10 border border-white/20 rounded-md text-white text-xs px-2"
                  >
                    <option value="fajr">Fajr</option>
                    <option value="dhuhr">Dhuhr</option>
                    <option value="asr">Asr</option>
                    <option value="isha">Isha</option>
                  </select>
                </div>
                <div className="col-span-3 md:col-span-2">
                  <Input
                    placeholder="17:20"
                    value={entry.time}
                    onChange={(e) => updateYearlyTime(entry.id, 'time', e.target.value)}
                    className="bg-white/10 border-white/20 text-white text-xs"
                  />
                </div>
                <div className="col-span-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeYearlyTime(entry.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10 p-1 h-8 w-8"
                  >
                    ×
                  </Button>
                </div>
              </div>
            ))}

            <Button
              type="button"
              onClick={addYearlyTimeEntry}
              variant="outline"
              size="sm"
              className="w-full mt-3 border-white/20 text-white hover:bg-white/10"
            >
              + Add Entry
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
