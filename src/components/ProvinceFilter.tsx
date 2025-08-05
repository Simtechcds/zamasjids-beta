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
          className="w-full flex items-center justify-between text-white hover:bg-white/10 rounded-xl p-3 mb-3 group transition-all duration-300 hover:shadow-lg"
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Provinces</span>
            <Badge variant="secondary" className="bg-white/10 text-white text-xs border border-white/20 transition-all duration-300 group-hover:bg-white/15 group-hover:border-white/30">
              {selectedProvince ? `${provinceStats[selectedProvince]} in ${selectedProvince}` : `${masjids.length} total`}
            </Badge>
          </div>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isRegionsOpen ? 'rotate-180' : ''}`} />
        </Button>
        
        {/* Province Filter Pills - Collapsible */}
        {isRegionsOpen && (
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => onProvinceSelect(null)}
              variant="ghost"
              className={`group relative px-4 py-2.5 rounded-xl transition-all duration-300 border overflow-hidden ${
                selectedProvince === null
                  ? 'bg-gradient-to-r from-emerald-500/20 to-emerald-400/15 text-white border-emerald-400/40 shadow-lg shadow-emerald-500/20 backdrop-blur-sm'
                  : 'bg-white/5 text-white/70 border-white/10 hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 hover:text-white hover:border-white/20 hover:shadow-md hover:shadow-white/10 hover:backdrop-blur-sm'
              }`}
            >
              <span className="font-medium">All</span>
                <Badge 
                  variant="secondary" 
                  className={`ml-2 text-xs border transition-all duration-300 ${
                    selectedProvince === null
                      ? 'bg-emerald-400/20 text-emerald-900 border-emerald-400/30 font-medium'
                      : 'bg-white/10 text-black border-white/20 group-hover:bg-white/15 group-hover:text-black group-hover:border-white/25'
                  }`}
                >
                {masjids.length}
              </Badge>
            </Button>

            {provinces.map((province) => (
              <Button
                key={province}
                onClick={() => onProvinceSelect(province)}
                variant="ghost"
                className={`group relative px-4 py-2.5 rounded-xl transition-all duration-300 border overflow-hidden ${
                  selectedProvince === province
                    ? 'bg-gradient-to-r from-emerald-500/20 to-emerald-400/15 text-white border-emerald-400/40 shadow-lg shadow-emerald-500/20 backdrop-blur-sm'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 hover:text-white hover:border-white/20 hover:shadow-md hover:shadow-white/10 hover:backdrop-blur-sm'
                }`}
              >
                <span className="font-medium">{province}</span>
                <Badge 
                  variant="secondary" 
                  className={`ml-2 text-xs border transition-all duration-300 ${
                    selectedProvince === province
                      ? 'bg-emerald-400/20 text-emerald-900 border-emerald-400/30 font-medium'
                      : 'bg-white/10 text-black border-white/20 group-hover:bg-white/15 group-hover:text-black group-hover:border-white/25'
                  }`}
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