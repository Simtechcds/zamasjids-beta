import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Masjid } from '@/hooks/useMasjidData';
import { Filter, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface ProvinceFilterProps {
  masjids: Masjid[];
  selectedProvince: string | null;
  onProvinceSelect: (province: string | null) => void;
}

export const ProvinceFilter = ({ masjids, selectedProvince, onProvinceSelect }: ProvinceFilterProps) => {
  const [isRegionsOpen, setIsRegionsOpen] = useState(false);
  
  // Get unique provinces and their counts
  const provinceStats = masjids.reduce((acc, masjid) => {
    const province = masjid.province.trim();
    acc[province] = (acc[province] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const provinces = Object.keys(provinceStats).sort();

  const getProvinceColor = (province: string) => {
    switch (province) {
      case 'Lusaka':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30 hover:bg-emerald-500/30';
      case 'Eastern':
        return 'bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30';
      case 'Southern':
        return 'bg-amber-500/20 text-amber-300 border-amber-400/30 hover:bg-amber-500/30';
      case 'Central':
        return 'bg-purple-500/20 text-purple-300 border-purple-400/30 hover:bg-purple-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-400/30 hover:bg-slate-500/30';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-xl">
        {/* Regions Toggle Header */}
        <Button
          onClick={() => setIsRegionsOpen(!isRegionsOpen)}
          variant="ghost"
          className="w-full flex items-center justify-between text-white hover:bg-gray-200 hover:text-black rounded-xl p-3 mb-3 group"
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Provinces</span>
            <Badge variant="secondary" className="bg-slate-600/50 text-slate-200 text-xs group-hover:bg-gray-200 group-hover:text-black transition-colors duration-200">
              {selectedProvince ? `${provinceStats[selectedProvince]} in ${selectedProvince}` : `${masjids.length} total`}
            </Badge>
          </div>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isRegionsOpen ? 'rotate-180' : ''}`} />
        </Button>
        
        {/* Province Filter Pills - Collapsible */}
        {isRegionsOpen && (
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => onProvinceSelect(null)}
              variant="ghost"
              className={`px-4 py-2 rounded-xl transition-all duration-200 ${
                selectedProvince === null
                  ? 'bg-black/10 text-white border border-white/30'
                  : 'bg-slate-600/40 text-slate-300 hover:bg-black/10 hover:text-white'
              }`}
            >
              All
              <Badge variant="secondary" className="ml-2 bg-slate-500/50 text-slate-200 text-xs">
                {masjids.length}
              </Badge>
            </Button>

            {provinces.map((province) => (
              <Button
                key={province}
                onClick={() => onProvinceSelect(province)}
                variant="ghost"
                className={`px-4 py-2 rounded-xl transition-all duration-200 ${
                  selectedProvince === province
                    ? 'bg-black/10 text-white border border-white/30'
                    : 'bg-slate-600/40 text-slate-300 hover:bg-black/10 hover:text-white'
                }`}
              >
                {province}
                <Badge 
                  variant="secondary" 
                  className="ml-2 bg-slate-500/50 text-slate-200 text-xs"
                >
                  {provinceStats[province]}
                </Badge>
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};