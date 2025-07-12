
import { Check } from 'lucide-react';

interface ImageGridProps {
  backgroundImages: string[];
  currentImageIndex: number;
  onImageSelect: (index: number) => void;
}

export const ImageGrid = ({ backgroundImages, currentImageIndex, onImageSelect }: ImageGridProps) => {
  return (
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
  );
};
