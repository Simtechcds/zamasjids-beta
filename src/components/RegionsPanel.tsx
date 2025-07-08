
import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RegionsPanelProps {
  allRegions: string[];
  visibleRegions: string[];
  currentLocation: string;
  salaahData: any;
  onClose: () => void;
  onToggleRegion: (region: string) => void;
  onSetDefault: (region: string) => void;
  defaultRegion: string;
}

export const RegionsPanel = ({ 
  allRegions,
  visibleRegions,
  currentLocation,
  salaahData,
  onClose,
  onToggleRegion,
  onSetDefault,
  defaultRegion
}: RegionsPanelProps) => {
  return (
    <div className="absolute inset-0 z-30 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Region Settings</h2>
          <Button 
            onClick={onClose}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
        
        <div className="space-y-4">
          {allRegions.map((region) => {
            const isVisible = visibleRegions.includes(region);
            const isDefault = region === defaultRegion;
            const canToggle = !isDefault;
            
            return (
              <div 
                key={region}
                className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10"
              >
                <div className="flex items-center space-x-3">
                  <div 
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                      isVisible 
                        ? 'bg-amber-500 border-amber-500' 
                        : 'border-white/30 hover:border-white/50'
                    } ${!canToggle ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={() => canToggle && onToggleRegion(region)}
                  >
                    {isVisible && <Check className="w-4 h-4 text-slate-950" />}
                  </div>
                  <span className="text-white font-medium">{salaahData[region]?.name || region}</span>
                  {isDefault && (
                    <span className="bg-amber-500/20 text-amber-300 px-2 py-1 rounded-full text-xs font-medium">
                      Default
                    </span>
                  )}
                </div>
                
                {!isDefault && (
                  <Button
                    onClick={() => onSetDefault(region)}
                    variant="ghost"
                    size="sm"
                    className="text-white/60 hover:text-white hover:bg-white/10"
                  >
                    Set Default
                  </Button>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
          <p className="text-amber-300 text-sm">
            <strong>Note:</strong> At least one region must remain visible as the default. 
            You can change which region is the default by clicking "Set Default".
          </p>
        </div>
      </div>
    </div>
  );
};
