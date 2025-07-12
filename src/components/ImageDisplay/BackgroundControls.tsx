
import { Slider } from '@/components/ui/slider';

interface BackgroundControlsProps {
  imageOpacity: number;
  onOpacityChange: (value: number[]) => void;
}

export const BackgroundControls = ({ imageOpacity, onOpacityChange }: BackgroundControlsProps) => {
  return (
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
  );
};
