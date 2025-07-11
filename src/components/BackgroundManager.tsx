import { useState, useCallback } from 'react';

interface BackgroundManagerProps {
  backgroundImages: string[];
  setBackgroundImages: (images: string[]) => void;
}

export const BackgroundManager = ({ 
  backgroundImages, 
  setBackgroundImages
}: BackgroundManagerProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageOpacity, setImageOpacity] = useState(60);
  const [customImages, setCustomImages] = useState<string[]>([]);

  const defaultImages = [
    '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png',
    '/lovable-uploads/8deb0f12-7736-449e-b0e8-f41b6c03051a.png',
    '/lovable-uploads/f61032b9-dfe3-422a-a226-ed9086a8f72e.png',
    '/lovable-uploads/2818c1f9-e0ff-409b-9d71-fd32e78b0a51.png',
    '/lovable-uploads/30e5484e-0aaf-406f-8aa4-76e8c3994bcd.png',
    '/lovable-uploads/a859de5e-52e3-44f0-b3ef-fe7cba33e734.png',
    '/lovable-uploads/3d4d201f-ecac-40f8-b831-369e01ed1511.png'
  ];

  const allAvailableImages = [...defaultImages, ...customImages];

  const getCurrentBackgroundImage = () => {
    return allAvailableImages[currentImageIndex] || defaultImages[0];
  };

  const handleImageSelect = useCallback((index: number) => {
    setCurrentImageIndex(index);
    setBackgroundImages([...allAvailableImages]);
  }, [allAvailableImages, setBackgroundImages]);

  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          setCustomImages(prev => {
            const updated = [...prev, newImage];
            const allUpdated = [...defaultImages, ...updated];
            setBackgroundImages(allUpdated);
            return updated;
          });
        };
        reader.readAsDataURL(file);
      });
    }
  }, [defaultImages, setBackgroundImages]);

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
            const allUpdated = [...defaultImages, ...updated];
            setBackgroundImages(allUpdated);
            return updated;
          });
        };
        reader.readAsDataURL(file);
      }
    });
  }, [defaultImages, setBackgroundImages]);

  const handleOpacityChange = useCallback((value: number[]) => {
    setImageOpacity(value[0]);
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
