
import { Upload, Camera } from 'lucide-react';

interface UploadSectionProps {
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const UploadSection = ({ onImageUpload }: UploadSectionProps) => {
  return (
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
  );
};
