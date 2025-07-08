
import { Upload, Camera, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface ImagePanelProps {
  backgroundImages: string[];
  currentImageIndex: number;
  imageOpacity: number;
  onClose: () => void;
  onImageSelect: (index: number) => void;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onOpacityChange: (value: number[]) => void;
}

export const ImagePanel = ({ 
  backgroundImages, 
  currentImageIndex, 
  imageOpacity,
  onClose, 
  onImageSelect, 
  onImageUpload,
  onOpacityChange
}: ImagePanelProps) => {
  return (
    <div className="absolute inset-0 z-30 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Background Images</h2>
          <Button 
            onClick={onClose}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <Check className="w-6 h-6" />
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {backgroundImages.map((image, index) => (
            <div 
              key={index}
              className={`relative cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                currentImageIndex === index ? 'border-amber-400 ring-2 ring-amber-400/50' : 'border-white/20 hover:border-white/40'
              }`}
              onClick={() => onImageSelect(index)}
            >
              <img 
                src={image} 
                alt={`Background ${index + 1}`}
                className="w-full h-32 object-cover"
              />
            </div>
          ))}
        </div>

        {/* Background Intensity Control */}
        <div className="mb-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="text-center mb-4">
            <h3 className="text-white text-lg font-semibold">Background Intensity</h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/60 text-sm">Lite</span>
            <Slider
              value={[imageOpacity]}
              onValueChange={onOpacityChange}
              max={100}
              min={20}
              step={10}
              className="flex-1"
            />
            <span className="text-white/60 text-sm">Strong</span>
          </div>
          <div className="text-center mt-3">
            <span className="text-amber-300 text-sm font-medium">{imageOpacity}%</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <label className="flex-1 bg-white/10 border-2 border-dashed border-white/30 rounded-xl p-8 text-center cursor-pointer hover:bg-white/20 transition-all duration-300">
            <Upload className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <span className="text-white font-medium">Upload Images</span>
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              onChange={onImageUpload}
              className="hidden"
            />
          </label>
          
          <div className="flex-1 bg-white/10 border-2 border-dashed border-white/30 rounded-xl p-8 text-center">
            <Camera className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <span className="text-white font-medium">Drop Images Here</span>
          </div>
        </div>
      </div>
    </div>
  );
};
