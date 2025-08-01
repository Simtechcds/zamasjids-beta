
import { useState } from 'react';
import { Clock, Calendar, CalendarDays } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TimeSelector } from './TimeSelector';

interface TabbedPrayerTimesFormProps {
  onTimeChange: (prayer: string, type: 'hour' | 'minute', value: string) => void;
  onDataChange: (data: any) => void;
}

const PRAYER_THEMES = {
  fajr: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-300', accent: 'bg-blue-500' },
  dhuhr: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-300', accent: 'bg-amber-500' },
  asr: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-300', accent: 'bg-orange-500' },
  isha: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-300', accent: 'bg-purple-500' },
  jumuah: { bg: 'bg-teal-500/10', border: 'border-teal-500/30', text: 'text-teal-300', accent: 'bg-teal-500' }
};

export const TabbedPrayerTimesForm = ({ onTimeChange, onDataChange }: TabbedPrayerTimesFormProps) => {
  const [useYearlyTimes, setUseYearlyTimes] = useState(false);
  const [expiryDates, setExpiryDates] = useState({
    fajr: '',
    dhuhr: '',
    asr: '',
    isha: ''
  });
  const [jumuahTime, setJumuahTime] = useState('');
  const [yearlyTimes, setYearlyTimes] = useState([
    { id: 1, dateRange: '', prayer: 'fajr', time: '' }
  ]);

  const handleExpiryChange = (prayer: string, date: string) => {
    setExpiryDates(prev => ({ ...prev, [prayer]: date }));
    onDataChange({ type: 'expiry', prayer, date });
  };

  const handleYearlyToggle = (checked: boolean) => {
    setUseYearlyTimes(checked);
    onDataChange({ type: 'useYearlySchedule', value: checked });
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
    const updatedTimes = yearlyTimes.map(entry => 
      entry.id === id ? { ...entry, [field]: value } : entry
    );
    setYearlyTimes(updatedTimes);
    onDataChange({ type: 'yearly', data: updatedTimes });
  };

  const removeYearlyTime = (id: number) => {
    const updatedTimes = yearlyTimes.filter(entry => entry.id !== id);
    setYearlyTimes(updatedTimes);
    onDataChange({ type: 'yearly', data: updatedTimes });
  };

  const getThemeForPrayer = (prayer: string) => {
    return PRAYER_THEMES[prayer as keyof typeof PRAYER_THEMES] || PRAYER_THEMES.fajr;
  };

  return (
    <div className="bg-white/5 rounded-2xl p-4 md:p-6 border border-white/10">
      <h3 className="text-lg font-semibold text-amber-300 mb-4 md:mb-6 flex items-center gap-2">
        <Clock className="w-5 h-5" />
        Salaah Times Configuration
      </h3>
      
      <Tabs defaultValue="fajr" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-white/5 p-1 rounded-lg mb-4 md:mb-6 gap-1 md:gap-0 h-auto md:h-10">
          {Object.entries(PRAYER_THEMES).filter(([prayer]) => prayer !== 'jumuah').map(([prayer, theme]) => (
            <TabsTrigger 
              key={prayer}
              value={prayer}
              className={`${theme.text} data-[state=active]:${theme.bg} data-[state=active]:${theme.border} data-[state=active]:border data-[state=active]:text-white capitalize font-medium text-xs md:text-sm py-2 md:py-1.5`}
            >
              {prayer}
            </TabsTrigger>
          ))}
          <TabsTrigger 
            value="jumuah"
            className="text-teal-300 data-[state=active]:bg-teal-500/10 data-[state=active]:border-teal-500/30 data-[state=active]:border data-[state=active]:text-white capitalize font-medium text-xs md:text-sm py-2 md:py-1.5"
          >
            Jumuah
          </TabsTrigger>
        </TabsList>

        {Object.entries(PRAYER_THEMES).filter(([prayer]) => prayer !== 'jumuah').map(([prayer, theme]) => (
          <TabsContent key={prayer} value={prayer} className="space-y-4">
            <div className={`${theme.bg} ${theme.border} border rounded-xl p-4`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        {/* Jumuah Tab */}
        <TabsContent value="jumuah" className="space-y-4">
          <div className="bg-teal-500/10 border-teal-500/30 border rounded-xl p-4">
            <div className="grid grid-cols-1 gap-4">
              {/* Time Selector */}
              <div>
                <Label className="text-teal-300 mb-2 block font-medium">
                  Jumuah Time
                </Label>
                <TimeSelector 
                  prayer="jumuah" 
                  label="" 
                  onTimeChange={onTimeChange}
                />
              </div>

              {/* Info about no expiry */}
              <div className="bg-teal-500/10 rounded-lg p-3 border border-teal-500/20">
                <p className="text-teal-200 text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Jumuah prayer time is fixed for the entire year and does not require an expiry date.
                </p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Yearly Times Toggle */}
      <div className="mt-6 md:mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <CalendarDays className="w-5 h-5 text-green-400" />
            <div>
              <Label className="text-green-300 font-medium">Yearly Salaah Schedule</Label>
              <p className="text-xs text-white/60 mt-1">Configure different times for different periods of the year</p>
            </div>
          </div>
          <Switch 
            checked={useYearlyTimes}
            onCheckedChange={handleYearlyToggle}
            className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-slate-700"
          />
        </div>

        {useYearlyTimes && (
          <div className="space-y-3 bg-white/5 p-4 rounded-lg border border-white/10">
            <div className="hidden md:grid grid-cols-12 gap-2 text-xs font-medium text-white/70 mb-2">
              <div className="col-span-4">Date Range</div>
              <div className="col-span-2">Prayer</div>
              <div className="col-span-2">Time</div>
              <div className="col-span-1">Actions</div>
            </div>

            {yearlyTimes.map((entry) => {
              const entryTheme = getThemeForPrayer(entry.prayer);
              return (
                <div key={entry.id} className={`space-y-2 md:space-y-0 md:grid md:grid-cols-12 md:gap-2 md:items-end p-3 md:p-2 rounded-lg border ${entryTheme.bg} ${entryTheme.border}`}>
                  <div className="md:col-span-4">
                    <Label className="text-white/70 text-xs mb-1 block md:hidden">Date Range</Label>
                    <Input
                      placeholder="e.g. 1 January - 24 February"
                      value={entry.dateRange}
                      onChange={(e) => updateYearlyTime(entry.id, 'dateRange', e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-white/70 text-xs mb-1 block md:hidden">Prayer</Label>
                    <Select 
                      value={entry.prayer} 
                      onValueChange={(value) => updateYearlyTime(entry.id, 'prayer', value)}
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-white/20 z-50">
                        <SelectItem value="fajr" className="text-white hover:bg-white/10 focus:bg-white/10 focus:text-white">Fajr</SelectItem>
                        <SelectItem value="dhuhr" className="text-white hover:bg-white/10 focus:bg-white/10 focus:text-white">Dhuhr</SelectItem>
                        <SelectItem value="asr" className="text-white hover:bg-white/10 focus:bg-white/10 focus:text-white">Asr</SelectItem>
                        <SelectItem value="isha" className="text-white hover:bg-white/10 focus:bg-white/10 focus:text-white">Isha</SelectItem>
                        <SelectItem value="jumuah" className="text-white hover:bg-white/10 focus:bg-white/10 focus:text-white">Jumuah</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-white/70 text-xs mb-1 block md:hidden">Time</Label>
                    <Input
                      placeholder="e.g. 17:20"
                      value={entry.time}
                      onChange={(e) => updateYearlyTime(entry.id, 'time', e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm"
                    />
                  </div>
                  <div className="md:col-span-1 flex justify-end md:justify-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeYearlyTime(entry.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10 p-2 h-8 w-8"
                    >
                      ×
                    </Button>
                  </div>
                </div>
              );
            })}

            <Button
              type="button"
              onClick={addYearlyTimeEntry}
              variant="outline"
              size="sm"
              className="w-full mt-3 border-white/20 text-white hover:bg-white/10 bg-white/5"
            >
              + Add Entry
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
