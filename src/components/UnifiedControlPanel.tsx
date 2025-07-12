
import { X, Image, MapPin, Check, Upload, Camera, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

interface UnifiedControlPanelProps {
  // Background settings
  backgroundImages: string[];
  currentImageIndex: number;
  imageOpacity: number;
  onImageSelect: (index: number) => void;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onOpacityChange: (value: number[]) => void;
  
  // Region settings
  allRegions: string[];
  visibleRegions: string[];
  currentLocation: string;
  salaahData: any;
  onToggleRegion: (region: string) => void;
  onSetDefault: (region: string) => void;
  defaultRegion: string;
  
  // Panel control
  onClose: () => void;
  activeTab: 'background' | 'regions';
  onTabChange: (tab: 'background' | 'regions') => void;
}

export const UnifiedControlPanel = ({ 
  backgroundImages,
  currentImageIndex,
  imageOpacity,
  onImageSelect,
  onImageUpload,
  onOpacityChange,
  allRegions,
  visibleRegions,
  currentLocation,
  salaahData,
  onToggleRegion,
  onSetDefault,
  defaultRegion,
  onClose,
  activeTab,
  onTabChange
}: UnifiedControlPanelProps) => {
  const { toast } = useToast();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Default to regions tab on mobile
    if (window.innerWidth < 768 && activeTab === 'background') {
      onTabChange('regions');
    }
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleApplyChanges = () => {
    toast({
      title: "Changes Applied",
      description: "Your header settings have been updated successfully.",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-4 md:p-8 max-w-4xl w-full max-h-[85vh] overflow-y-auto border border-white/20 shadow-2xl">
        {/* Header - Mobile optimized */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 md:mb-6">
          <div className="flex justify-between items-center mb-4 md:mb-0">
            <h2 className="text-xl md:text-2xl font-bold text-white">Header Settings</h2>
            <Button 
              onClick={onClose}
              variant="ghost"
              className="text-white hover:bg-white/20 rounded-full p-2 md:hidden"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>
          
          {/* Apply Changes Button - Mobile positioned */}
          {isMobile && (
            <Button
              onClick={handleApplyChanges}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-medium px-4 py-2 w-full mb-4"
            >
              <Save className="w-4 h-4 mr-2" />
              Apply Changes
            </Button>
          )}
          
          {/* Close button for desktop */}
          <Button 
            onClick={onClose}
            variant="ghost"
            className="text-white hover:bg-white/20 rounded-full p-2 hidden md:block"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
        
        {/* Tab Navigation - Mobile optimized */}
        <div className="flex mb-6 md:mb-8 bg-white/5 rounded-2xl p-1">
          <button
            onClick={() => onTabChange('background')}
            className={`flex-1 flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 py-2 md:py-3 px-3 md:px-6 rounded-xl font-medium transition-all duration-300 ${
              activeTab === 'background' 
                ? 'bg-amber-500/20 text-amber-300 shadow-lg' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Image className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-xs md:text-sm">Background</span>
          </button>
          <button
            onClick={() => onTabChange('regions')}
            className={`flex-1 flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 py-2 md:py-3 px-3 md:px-6 rounded-xl font-medium transition-all duration-300 ${
              activeTab === 'regions' 
                ? 'bg-amber-500/20 text-amber-300 shadow-lg' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <MapPin className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-xs md:text-sm">Regions</span>
          </button>
        </div>

        {/* Background Tab Content */}
        {activeTab === 'background' && (
          <div className="space-y-6">
            {/* Image Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {backgroundImages.map((image, index) => (
                <div 
                  key={index}
                  className={`relative cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                    currentImageIndex === index ? 'border-amber-400 ring-2 ring-amber-400/50' : 'border-white/20 hover:border-white/40'
                  }`}
                  onClick={() => onImageSelect(index)}
                >
                  <img 
                    src={image} 
                    alt={`Background ${index + 1}`}
                    className="w-full h-24 md:h-32 object-cover"
                  />
                  {currentImageIndex === index && (
                    <div className="absolute inset-0 bg-amber-400/20 flex items-center justify-center">
                      <Check className="w-6 h-6 md:w-8 md:h-8 text-amber-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Background Intensity Control */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20">
              <div className="text-center mb-4">
                <h3 className="text-white text-base md:text-lg font-semibold">Background Intensity</h3>
                <p className="text-white/60 text-xs md:text-sm">Recommended: 70-80% for best readability</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-white/60 text-xs md:text-sm">Light</span>
                <Slider
                  value={[imageOpacity]}
                  onValueChange={onOpacityChange}
                  max={100}
                  min={20}
                  step={5}
                  className="flex-1"
                />
                <span className="text-white/60 text-xs md:text-sm">Strong</span>
              </div>
              <div className="text-center mt-3">
                <span className="text-amber-300 text-sm font-medium">{imageOpacity}%</span>
              </div>
            </div>

            {/* Upload Section */}
            <div className="flex flex-col gap-4">
              <label className="bg-white/10 border-2 border-dashed border-white/30 rounded-xl p-6 md:p-8 text-center cursor-pointer hover:bg-white/20 transition-all duration-300">
                <Upload className="w-6 h-6 md:w-8 md:h-8 text-amber-400 mx-auto mb-2" />
                <span className="text-white font-medium text-sm md:text-base">Upload Images</span>
                <input 
                  type="file" 
                  multiple 
                  accept="image/*" 
                  onChange={onImageUpload}
                  className="hidden"
                />
              </label>
              
              <div className="bg-white/10 border-2 border-dashed border-white/30 rounded-xl p-6 md:p-8 text-center">
                <Camera className="w-6 h-6 md:w-8 md:h-8 text-amber-400 mx-auto mb-2" />
                <span className="text-white font-medium text-sm md:text-base">Drop Images Here</span>
              </div>
            </div>
          </div>
        )}

        {/* Regions Tab Content */}
        {activeTab === 'regions' && (
          <div className="space-y-3 md:space-y-4">
            {allRegions.map((region) => {
              const isVisible = visibleRegions.includes(region);
              const isDefault = region === defaultRegion;
              const canToggle = !isDefault;
              
              return (
                <div 
                  key={region}
                  className="flex items-center justify-between p-3 md:p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div 
                      className={`w-5 h-5 md:w-6 md:h-6 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                        isVisible 
                          ? 'bg-amber-500 border-amber-500' 
                          : 'border-white/30 hover:border-white/50'
                      } ${!canToggle ? 'opacity-50 cursor-not-allowed' : ''}`}
                      onClick={() => canToggle && onToggleRegion(region)}
                    >
                      {isVisible && <Check className="w-3 h-3 md:w-4 md:h-4 text-slate-950" />}
                    </div>
                    <span className="text-white font-medium text-sm md:text-base">{salaahData[region]?.name || region}</span>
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
                      className="text-white/60 hover:text-white hover:bg-white/10 text-xs md:text-sm"
                    >
                      Set Default
                    </Button>
                  )}
                </div>
              );
            })}
            
            <div className="mt-4 md:mt-6 p-3 md:p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <p className="text-amber-300 text-xs md:text-sm">
                <strong>Note:</strong> At least one region must remain visible as the default. 
                You can change which region is the default by clicking "Set Default".
              </p>
            </div>
          </div>
        )}

        {/* Apply Changes Button - Desktop only */}
        {!isMobile && (
          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="flex gap-4 justify-end">
              <Button
                onClick={onClose}
                variant="ghost"
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                Cancel
              </Button>
              <Button
                onClick={handleApplyChanges}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-medium px-6"
              >
                <Save className="w-4 h-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
