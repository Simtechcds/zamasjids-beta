
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { AddMasjidHeader } from './AddMasjid/AddMasjidHeader';
import { BasicInfoForm } from './AddMasjid/BasicInfoForm';
import { PrayerTimesForm } from './AddMasjid/PrayerTimesForm';
import { AddMasjidFooter } from './AddMasjid/AddMasjidFooter';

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl">
        <AddMasjidHeader onClose={onClose} />

        <form onSubmit={handleSubmit} className="space-y-6">
          <BasicInfoForm 
            formData={formData}
            availableCities={availableCities}
            onInputChange={handleInputChange}
          />

          <PrayerTimesForm onTimeChange={handleTimeChange} />

          <AddMasjidFooter onCancel={onClose} onSubmit={handleSubmit} />
        </form>
      </div>
    </div>
  );
};
