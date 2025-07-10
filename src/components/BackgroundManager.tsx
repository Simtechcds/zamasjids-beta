
import { useState, useCallback } from 'react';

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
  const [imageOpacity, setImageOpacity] = useState(60); // Default 60% opacity
  const [customImages, setCustomImages] = useState<string[]>([]);

  const defaultImages = [
    '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png', // Day image - now 1st/default
    '/lovable-uploads/8deb0f12-7736-449e-b0e8-f41b6c03051a.png',
    '/lovable-uploads/f61032b9-dfe3-422a-a226-ed9086a8f72e.png',
    '/lovable-uploads/2818c1f9-e0ff-409b-9d71-fd32e78b0a51.png',
    '/lovable-uploads/30e5484e-0aaf-406f-8aa4-76e8c3994bcd.png',
    '/lovable-uploads/e73fbac1-490f-4bc0-86ec-7767e6641088.png' // Waterfall image - now 6th
  ];

  const allAvailableImages = [...defaultImages, ...customImages];

  const getCurrentBackgroundImage = () => {
    console.log('BackgroundManager - activeTab:', activeTab);
    console.log('BackgroundManager - currentImageIndex:', currentImageIndex);
    console.log('BackgroundManager - allAvailableImages length:', allAvailableImages.length);
    
    if (activeTab === 'PREFERRED') {
      // Use waterfall image (6th image) for preferred view
      const waterfallImage = allAvailableImages[5] || defaultImages[5];
      console.log('BackgroundManager - Using waterfall image for PREFERRED:', waterfallImage);
      return waterfallImage;
    } else if (activeTab === 'MASJIDS' || activeTab === 'FILTER') {
      // Use day image (1st image) for masjid and filter views
      const dayImage = allAvailableImages[0] || defaultImages[0];
      console.log('BackgroundManager - Using day image for MASJIDS/FILTER:', dayImage);
      return dayImage;
    }
    
    // Default to current selected image
    const selectedImage = allAvailableImages[currentImageIndex] || defaultImages[0];
    console.log('BackgroundManager - Using selected image:', selectedImage);
    return selectedImage;
  };

  const handleImageSelect = useCallback((index: number) => {
    console.log('BackgroundManager - Image selected:', index);
    setCurrentImageIndex(index);
  }, []);

  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          setCustomImages(prev => {
            const updated = [...prev, newImage];
            console.log('BackgroundManager - Added custom image, total custom images:', updated.length);
            return updated;
          });
          const updatedImages = [...backgroundImages, newImage];
          setBackgroundImages(updatedImages);
          console.log('BackgroundManager - Updated background images, total:', updatedImages.length);
        };
        reader.readAsDataURL(file);
      });
    }
  }, [backgroundImages, setBackgroundImages]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          setCustomImages(prev => {
            const updated = [...prev, newImage];
            console.log('BackgroundManager - Dropped custom image, total custom images:', updated.length);
            return updated;
          });
          const updatedImages = [...backgroundImages, newImage];
          setBackgroundImages(updatedImages);
          console.log('BackgroundManager - Updated background images after drop, total:', updatedImages.length);
        };
        reader.readAsDataURL(file);
      }
    });
  }, [backgroundImages, setBackgroundImages]);

  const handleOpacityChange = useCallback((value: number[]) => {
    const newOpacity = value[0];
    console.log('BackgroundManager - Opacity changed to:', newOpacity);
    setImageOpacity(newOpacity);
  }, []);

  return {
    currentImageIndex,
    imageOpacity,
    customImages,
    allAvailableImages,
    getCurrentBackgroundImage,
    handleImageSelect,
    handleImageUpload,
    handleDrop,
    handleOpacityChange
  };
};
