
import { useState } from 'react';
import { X, Plus, MapPin, Clock, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface AddMasjidPanelProps {
  onClose: () => void;
}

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

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
    onClose();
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
                <Input
                  id="province"
                  value={formData.province}
                  onChange={(e) => handleInputChange('province', e.target.value)}
                  placeholder="e.g., Lusaka"
                  className="bg-white/10 border-white/20 text-white placeholder-white/50"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="city" className="text-white mb-2 block">City/Town *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="e.g., Chilanga"
                  className="bg-white/10 border-white/20 text-white placeholder-white/50"
                  required
                />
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

          {/* Prayer Times */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-amber-300 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Prayer Times
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="fajr" className="text-white mb-2 block">Fajr</Label>
                <Input
                  id="fajr"
                  type="time"
                  value={formData.fajr}
                  onChange={(e) => handleInputChange('fajr', e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
              
              <div>
                <Label htmlFor="dhuhr" className="text-white mb-2 block">Dhuhr</Label>
                <Input
                  id="dhuhr"
                  type="time"
                  value={formData.dhuhr}
                  onChange={(e) => handleInputChange('dhuhr', e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
              
              <div>
                <Label htmlFor="asr" className="text-white mb-2 block">Asr</Label>
                <Input
                  id="asr"
                  type="time"
                  value={formData.asr}
                  onChange={(e) => handleInputChange('asr', e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
              
              <div>
                <Label htmlFor="isha" className="text-white mb-2 block">Isha</Label>
                <Input
                  id="isha"
                  type="time"
                  value={formData.isha}
                  onChange={(e) => handleInputChange('isha', e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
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
