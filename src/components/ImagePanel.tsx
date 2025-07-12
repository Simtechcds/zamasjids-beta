
import { Button } from '@/components/ui/button';
import { ImageGrid } from './ImageDisplay/ImageGrid';
import { BackgroundControls } from './ImageDisplay/BackgroundControls';
import { UploadSection } from './ImageDisplay/UploadSection';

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
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-4 md:p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto border border-white/20">
      {/* Header - Mobile optimized */}
      <div className="flex flex-col mb-6">
        {/* Background Settings Text - Centered on mobile */}
        <div className="text-center md:text-left mb-4">
          <h2 className="text-xl md:text-2xl font-bold text-white">Background Settings</h2>
        </div>
        
        {/* Apply Button - Centered on mobile, right-aligned on desktop */}
        <div className="flex justify-center md:justify-end">
          <Button 
            onClick={onClose}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 w-full md:w-auto max-w-xs md:max-w-none"
          >
            Apply Changes
          </Button>
        </div>
      </div>
      
      <div className="space-y-6">
        <ImageGrid 
          backgroundImages={backgroundImages}
          currentImageIndex={currentImageIndex}
          onImageSelect={onImageSelect}
        />

        <BackgroundControls 
          imageOpacity={imageOpacity}
          onOpacityChange={onOpacityChange}
        />

        <UploadSection onImageUpload={onImageUpload} />
      </div>
    </div>
  );
};
