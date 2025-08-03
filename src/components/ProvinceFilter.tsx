import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Masjid } from '@/hooks/useMasjidData';
import { Filter } from 'lucide-react';

interface ProvinceFilterProps {
  masjids: Masjid[];
  selectedProvince: string | null;
  onProvinceSelect: (province: string | null) => void;
}

export const ProvinceFilter = ({ masjids, selectedProvince, onProvinceSelect }: ProvinceFilterProps) => {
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
      <div className="flex items-center gap-4">
        {/* Filters Button */}
        <Button
          variant="outline"
          className="bg-slate-700/80 border-slate-600/50 text-slate-300 hover:bg-slate-600/80 hover:text-white px-6 py-3 rounded-2xl font-medium"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
        
        {/* Province Filter Pills */}
        <div className="flex flex-wrap gap-2 flex-1">
          <Button
            onClick={() => onProvinceSelect(null)}
            variant="ghost"
            className={`px-4 py-2 rounded-2xl transition-all duration-200 ${
              selectedProvince === null
                ? 'bg-slate-600/80 text-white border border-slate-500/50'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60'
            }`}
          >
            All
            <Badge variant="secondary" className="ml-2 bg-slate-600/50 text-slate-200 text-xs">
              {masjids.length}
            </Badge>
          </Button>

          {provinces.map((province) => (
            <Button
              key={province}
              onClick={() => onProvinceSelect(province)}
              variant="ghost"
              className={`px-4 py-2 rounded-2xl transition-all duration-200 ${
                selectedProvince === province
                  ? 'bg-slate-600/80 text-white border border-slate-500/50'
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60'
              }`}
            >
              {province}
              <Badge 
                variant="secondary" 
                className="ml-2 bg-slate-600/50 text-slate-200 text-xs"
              >
                {provinceStats[province]}
              </Badge>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};