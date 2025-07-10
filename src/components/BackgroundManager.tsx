
import { useState } from 'react';

interface BackgroundManagerProps {
  backgroundImages: string[];
  setBackgroundImages: (images: string[]) => void;
  activeTab: string;
}

export const BackgroundManager = ({ 
  backgroundImages, 
  setBackgroundImages, 
  activeTab 
}: BackgroundManagerProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageOpacity, setImageOpacity] = useState(60);

  // Define background images for different tabs
  const masjidViewImage = '/lovable-uploads/e0aef7d3-2149-4ed2-b791-54f6d1b0c99d.png';
  const filterViewImage = '/lovable-uploads/236abdca-4862-4475-9d20-30b093f26be9.png';
  const preferredViewImage = '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png';

  // Get the current background image based on active tab or selected custom image
  const getCurrentBackgroundImage = () => {
    if (backgroundImages.length > 0 && currentImageIndex < backgroundImages.length) {
      return backgroundImages[currentImageIndex];
    }
    
    switch (activeTab) {
      case 'MASJIDS':
        return masjidViewImage;
      case 'FILTER':
        return filterViewImage;
      case 'PREFERRED':
        return preferredViewImage;
      default:
        return masjidViewImage;
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          const updatedImages = [...backgroundImages, newImage];
          setBackgroundImages(updatedImages);
          setCurrentImageIndex(updatedImages.length - 1);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          setBackgroundImages([...backgroundImages, newImage]);
          setCurrentImageIndex(backgroundImages.length);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleImageSelect = (index: number) => {
    setCurrentImageIndex(index);
  };

  const handleOpacityChange = (value: number[]) => {
    setImageOpacity(value[0]);
  };

  // Get all available images for the panel
  const allAvailableImages = backgroundImages.length > 0 
    ? backgroundImages 
    : [masjidViewImage, filterViewImage, preferredViewImage];

  return {
    currentImageIndex,
    imageOpacity,
    getCurrentBackgroundImage,
    handleImageUpload,
    handleDrop,
    handleImageSelect,
    handleOpacityChange,
    allAvailableImages
  };
};
