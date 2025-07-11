
import { MapPin, Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface BasicInfoFormProps {
  formData: {
    name: string;
    province: string;
    city: string;
    whatsapp: string;
  };
  availableCities: string[];
  onInputChange: (field: string, value: string) => void;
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

export const BasicInfoForm = ({ formData, availableCities, onInputChange }: BasicInfoFormProps) => {
  return (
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
            onChange={(e) => onInputChange('name', e.target.value)}
            placeholder="e.g., Masjid Al-Noor"
            className="bg-white/10 border-white/20 text-white placeholder-white/50"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="province" className="text-white mb-2 block">Province *</Label>
          <Select onValueChange={(value) => onInputChange('province', value)}>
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
          <Select onValueChange={(value) => onInputChange('city', value)} disabled={!formData.province}>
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
            onChange={(e) => onInputChange('whatsapp', e.target.value)}
            placeholder="+260 xxx xxx xxx"
            className="bg-white/10 border-white/20 text-white placeholder-white/50"
          />
        </div>
      </div>
    </div>
  );
};
