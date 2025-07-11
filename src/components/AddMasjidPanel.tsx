import { useState } from 'react';
import { X, Plus, MapPin, Clock, Phone, Send, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface AddMasjidPanelProps {
  onClose: () => void;
}

const PROVINCES_CITIES = {
  'Central Province': ['Kabwe', 'Kapiri Mposhi', 'Serenje', 'Mkushi', 'Chibombo', 'Mumbwa', 'Itezhi-Tezhi', 'Luano', 'Ngabwe'],
  'Copperbelt Province': ['Ndola', 'Kitwe', 'Chingola', 'Mufulira', 'Luanshya', 'Kalulushi', 'Chililabombwe', 'Lufwanyama', 'Masaiti'],
  'Eastern Province': ['Chipata', 'Lundazi', 'Katete', 'Petauke', 'Sinda', 'Chadiza', 'Nyimba', 'Mambwe', 'Vubwi'],
  'Luapula Province': ['Mansa', 'Samfya', 'Kawambwa', 'Nchelenge', 'Mwense', 'Milenge', 'Chembe', 'Chiengi'],
  'Lusaka Province': ['Lusaka', 'Chongwe', 'Kafue', 'Luangwa', 'Chilanga', 'Rufunsa'],
  'Muchinga Province': ['Chinsali', 'Mpika', 'Isoka', 'Nakonde', 'Mafinga', 'Shiwang\'andu', 'Kanchibiya'],
  'Northern Province': ['Kasama', 'Mbala', 'Mpulungu', 'Mporokoso', 'Luwingu', 'Chilubi', 'Nsama', 'Lunte'],
  'North-Western Province': ['Solwezi', 'Mufumbwe', 'Zambezi', 'Kasempa', 'Kabompo', 'Mwinilunga', 'Manyinga', 'Ikeleng\'i', 'Chavuma'],
  'Southern Province': ['Choma', 'Livingstone', 'Mazabuka', 'Monze', 'Kalomo', 'Siavonga', 'Gwembe', 'Namwala', 'Sinazongwe', 'Kazungula', 'Zimba', 'Pemba'],
  'Western Province': ['Mongu', 'Senanga', 'Kaoma', 'Lukulu', 'Sesheke', 'Kalabo', 'Shangombo', 'Nalolo', 'Mwandi', 'Limulunga', 'Mitete', 'Sikongo']
};

const TIME_RESTRICTIONS = {
  fajr: { hours: ['04', '05', '06'] },
  dhuhr: { hours: ['12', '13'] },
  asr: { hours: ['16', '17'] },
  isha: { hours: ['18', '19', '20'] }
};

const generateMinutes = () => {
  const minutes = [];
  for (let i = 0; i < 60; i++) {
    minutes.push(i.toString().padStart(2, '0'));
  }
  return minutes;
};

export const AddMasjidPanel = ({ onClose }: AddMasjidPanelProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    province: '',
    city: '',
    whatsapp: '',
    fajr: '',
    dhuhr: '',
    asr: '',
    isha: ''
  });

  const [availableCities, setAvailableCities] = useState<string[]>([]);
  const [timeInputs, setTimeInputs] = useState({
    fajr: { hour: '', minute: '' },
    dhuhr: { hour: '', minute: '' },
    asr: { hour: '', minute: '' },
    isha: { hour: '', minute: '' }
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'province') {
      const cities = PROVINCES_CITIES[value as keyof typeof PROVINCES_CITIES] || [];
      setAvailableCities(cities);
      setFormData(prev => ({ ...prev, city: '' })); // Reset city when province changes
    }
  };

  const handleTimeChange = (prayer: string, type: 'hour' | 'minute', value: string) => {
    setTimeInputs(prev => ({
      ...prev,
      [prayer]: { ...prev[prayer as keyof typeof prev], [type]: value }
    }));
    
    // Update the formatted time in formData
    const currentTime = timeInputs[prayer as keyof typeof timeInputs];
    const hour = type === 'hour' ? value : currentTime.hour;
    const minute = type === 'minute' ? value : currentTime.minute;
    
    if (hour && minute) {
      setFormData(prev => ({ ...prev, [prayer]: `${hour}:${minute}` }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.province || !formData.city) {
      toast({
        title: "Missing Information",
        description: "Please fill in at least the masjid name, province, and city.",
        variant: "destructive"
      });
      return;
    }

    // Show success message
    toast({
      title: "Masjid Submitted Successfully! 🕌",
      description: `${formData.name} has been submitted for review and will be added to our directory soon.`,
    });

    // Reset form and close
    setFormData({
      name: '', province: '', city: '', whatsapp: '',
      fajr: '', dhuhr: '', asr: '', isha: ''
    });
    setTimeInputs({
      fajr: { hour: '', minute: '' },
      dhuhr: { hour: '', minute: '' },
      asr: { hour: '', minute: '' },
      isha: { hour: '', minute: '' }
    });
    setAvailableCities([]);
    onClose();
  };

  const TimeSelector = ({ prayer, label }: { prayer: string, label: string }) => {
    const restrictions = TIME_RESTRICTIONS[prayer as keyof typeof TIME_RESTRICTIONS];
    const minutes = generateMinutes();
    
    return (
      <div className="w-full">
        <Label className="text-white mb-2 block text-sm">{label}</Label>
        <div className="flex gap-2 items-center">
          <Select onValueChange={(value) => handleTimeChange(prayer, 'hour', value)}>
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
          <Select onValueChange={(value) => handleTimeChange(prayer, 'minute', value)}>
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/20 p-2 rounded-xl">
              <Plus className="w-6 h-6 text-amber-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Add New Masjid</h2>
          </div>
          <Button 
            onClick={onClose}
            variant="ghost"
            className="text-white hover:bg-white/20 rounded-full p-2"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-amber-300 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Basic Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-white mb-2 block">Masjid Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Masjid Al-Noor"
                  className="bg-white/10 border-white/20 text-white placeholder-white/50"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="province" className="text-white mb-2 block">Province *</Label>
                <Select onValueChange={(value) => handleInputChange('province', value)}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select Province" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/20">
                    {Object.keys(PROVINCES_CITIES).map((province) => (
                      <SelectItem key={province} value={province} className="text-white hover:bg-white/10 focus:bg-white/10">
                        {province}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="city" className="text-white mb-2 block">City/Town *</Label>
                <Select onValueChange={(value) => handleInputChange('city', value)} disabled={!formData.province}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder={formData.province ? "Select City/Town" : "Select Province First"} />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/20">
                    {availableCities.map((city) => (
                      <SelectItem key={city} value={city} className="text-white hover:bg-white/10 focus:bg-white/10">
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="whatsapp" className="text-white mb-2 block flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  WhatsApp Number
                </Label>
                <Input
                  id="whatsapp"
                  value={formData.whatsapp}
                  onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                  placeholder="+260 xxx xxx xxx"
                  className="bg-white/10 border-white/20 text-white placeholder-white/50"
                />
              </div>
            </div>
          </div>

          {/* Prayer Times - Mobile-optimized layout */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-amber-300 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Prayer Times
            </h3>
            
            {/* Mobile: 2x2 grid, Tablet/Desktop: 4 columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <TimeSelector prayer="fajr" label="Fajr" />
              <TimeSelector prayer="dhuhr" label="Dhuhr" />
              <TimeSelector prayer="asr" label="Asr" />
              <TimeSelector prayer="isha" label="Isha" />
            </div>
          </div>

          {/* Submit Section */}
          <div className="flex gap-4 justify-end pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="ghost"
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-medium px-8"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Masjid
            </Button>
          </div>
        </form>

        <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
          <p className="text-amber-300 text-sm">
            <strong>Note:</strong> Your submission will be reviewed and added to our directory within 24-48 hours. 
            We may contact you via WhatsApp if additional information is needed.
          </p>
        </div>
      </div>
    </div>
  );
};
