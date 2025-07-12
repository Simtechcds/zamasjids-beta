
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
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-0">Background Settings</h2>
        
        {/* Apply Button - Mobile first, then desktop */}
        <Button 
          onClick={onClose}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 w-full md:w-auto"
        >
          Apply Changes
        </Button>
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
