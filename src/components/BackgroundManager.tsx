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
  const [imageOpacity, setImageOpacity] = useState(60);
  const [customImages, setCustomImages] = useState<string[]>([]);

  const defaultImages = [
    '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png', // Day image - index 0
    '/lovable-uploads/8deb0f12-7736-449e-b0e8-f41b6c03051a.png', // index 1
    '/lovable-uploads/f61032b9-dfe3-422a-a226-ed9086a8f72e.png', // index 2
    '/lovable-uploads/2818c1f9-e0ff-409b-9d71-fd32e78b0a51.png', // index 3
    '/lovable-uploads/30e5484e-0aaf-406f-8aa4-76e8c3994bcd.png', // index 4
    '/lovable-uploads/a859de5e-52e3-44f0-b3ef-fe7cba33e734.png'  // PREFERRED Waterfall image - index 5
  ];

  const allAvailableImages = [...defaultImages, ...customImages];

  const getCurrentBackgroundImage = () => {
    console.log('BackgroundManager - getCurrentBackgroundImage called');
    console.log('BackgroundManager - activeTab:', activeTab);
    console.log('BackgroundManager - currentImageIndex:', currentImageIndex);
    
    if (activeTab === 'PREFERRED') {
      // Use waterfall image (index 5) for preferred view - INSTANT LOAD
      const waterfallImage = defaultImages[5];
      console.log('BackgroundManager - Using waterfall image for PREFERRED:', waterfallImage);
      // Force immediate background update
      setTimeout(() => {
        const header = document.querySelector('.salaah-header');
        if (header) {
          (header as HTMLElement).style.backgroundImage = `url('${waterfallImage}')`;
        }
      }, 0);
      return waterfallImage;
    } else if (activeTab === 'MASJIDS' || activeTab === 'FILTER') {
      // Use day image (index 0) for masjid and filter views
      const dayImage = defaultImages[0];
      console.log('BackgroundManager - Using day image for MASJIDS/FILTER:', dayImage);
      return dayImage;
    }
    
    // Default to current selected image from panel
    const selectedImage = allAvailableImages[currentImageIndex] || defaultImages[0];
    console.log('BackgroundManager - Using selected image:', selectedImage);
    return selectedImage;
  };

  const handleImageSelect = useCallback((index: number) => {
    console.log('BackgroundManager - Image selected, index:', index);
    console.log('BackgroundManager - Available images:', allAvailableImages.length);
    setCurrentImageIndex(index);
    
    // Force immediate background update
    setTimeout(() => {
      const header = document.querySelector('.salaah-header');
      if (header) {
        const selectedImage = allAvailableImages[index];
        (header as HTMLElement).style.backgroundImage = `url('${selectedImage}')`;
        console.log('🖼️ Background updated to:', selectedImage);
      }
    }, 0);
    
    // Force update of background images array to trigger re-render
    const updatedImages = [...allAvailableImages];
    setBackgroundImages(updatedImages);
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
          console.log('BackgroundManager - Added custom image via upload');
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
          console.log('BackgroundManager - Added custom image via drop');
        };
        reader.readAsDataURL(file);
      }
    });
  }, [defaultImages, setBackgroundImages]);

  const handleOpacityChange = useCallback((value: number[]) => {
    const newOpacity = value[0];
    console.log('BackgroundManager - Opacity changed to:', newOpacity);
    setImageOpacity(newOpacity);
    
    // Force immediate opacity update
    setTimeout(() => {
      const overlay = document.querySelector('.background-overlay');
      if (overlay) {
        (overlay as HTMLElement).style.background = `linear-gradient(135deg, rgba(0,0,0,${newOpacity/100}) 0%, rgba(0,0,0,${newOpacity/100 * 0.7}) 100%)`;
        console.log('🔧 Opacity updated to:', newOpacity);
      }
    }, 0);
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