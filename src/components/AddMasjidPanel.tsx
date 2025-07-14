
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { AddMasjidHeader } from './AddMasjid/AddMasjidHeader';
import { BasicInfoForm } from './AddMasjid/BasicInfoForm';
import { TabbedPrayerTimesForm } from './AddMasjid/TabbedPrayerTimesForm';
import { AddMasjidFooter } from './AddMasjid/AddMasjidFooter';
import { Badge } from '@/components/ui/badge';
import { submitMasjidData } from '@/services/masjidSubmissionService';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const [additionalData, setAdditionalData] = useState({
    expiryDates: {} as Record<string, string>,
    yearlyTimes: [] as Array<{id: number, dateRange: string, prayer: string, time: string}>,
    useYearlySchedule: false
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'province') {
      const cities = PROVINCES_CITIES[value as keyof typeof PROVINCES_CITIES] || [];
      setAvailableCities(cities);
      setFormData(prev => ({ ...prev, city: '' }));
    }
  };

  const handleTimeChange = (prayer: string, type: 'hour' | 'minute', value: string) => {
    setTimeInputs(prev => ({
      ...prev,
      [prayer]: { ...prev[prayer as keyof typeof prev], [type]: value }
    }));
    
    const currentTime = timeInputs[prayer as keyof typeof timeInputs];
    const hour = type === 'hour' ? value : currentTime.hour;
    const minute = type === 'minute' ? value : currentTime.minute;
    
    if (hour && minute) {
      setFormData(prev => ({ ...prev, [prayer]: `${hour}:${minute}` }));
    }
  };

  const handleAdditionalDataChange = (data: any) => {
    console.log('Additional data change:', data);
    
    if (data.type === 'expiry') {
      setAdditionalData(prev => ({
        ...prev,
        expiryDates: { ...prev.expiryDates, [data.prayer]: data.date }
      }));
    } else if (data.type === 'yearly') {
      setAdditionalData(prev => ({
        ...prev,
        yearlyTimes: data.data || []
      }));
    } else if (data.type === 'useYearlySchedule') {
      setAdditionalData(prev => ({
        ...prev,
        useYearlySchedule: data.value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('🚀 Form submission started');
    console.log('📋 Form data:', formData);
    console.log('📅 Additional data:', additionalData);
    
    if (!formData.name || !formData.province || !formData.city) {
      console.warn('⚠️ Missing required fields');
      toast({
        title: "Missing Information",
        description: "Please fill in at least the masjid name, province, and city.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare submission data structure
      const submissionData = {
        basicInfo: formData,
        additionalFeatures: additionalData
      };
      
      console.log('📋 Complete submission data:', JSON.stringify(submissionData, null, 2));
      console.log('🔄 Starting API submission...');

      // Submit to API
      const result = await submitMasjidData(submissionData);

      console.log('✅ API submission completed');
      console.log('📨 API Result:', result);

      // Show professional success message with badge
      toast({
        title: "🕌 Submission Successful",
        description: (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600">
                Under Review
              </Badge>
            </div>
            <span>{formData.name} has been submitted for review. After verification, it will be added to the site. We'll reach out if we need any additional information.</span>
          </div>
        ),
      });

      // Reset form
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
      setAdditionalData({
        expiryDates: {},
        yearlyTimes: [],
        useYearlySchedule: false
      });
      setAvailableCities([]);
      onClose();

    } catch (error: any) {
      console.error('💥 Submission failed with error:', error);
      
      toast({
        title: "Submission Error",
        description: `Failed to submit: ${error.message}. Check the browser console for detailed logs.`,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
      console.log('🏁 Submission process completed');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl">
        <AddMasjidHeader onClose={onClose} />

        <form onSubmit={handleSubmit} className="space-y-6">
          <BasicInfoForm 
            formData={formData}
            availableCities={availableCities}
            onInputChange={handleInputChange}
          />

          <TabbedPrayerTimesForm 
            onTimeChange={handleTimeChange}
            onDataChange={handleAdditionalDataChange}
          />

          <AddMasjidFooter 
            onCancel={onClose} 
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        </form>
      </div>
    </div>
  );
};
