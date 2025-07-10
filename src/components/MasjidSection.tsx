
import { useState } from 'react';
import { WelcomeHeader } from './WelcomeHeader';
import { MasjidTabs } from './MasjidTabs';
import { MasjidsTab } from './MasjidsTab';
import { FilterTab } from './FilterTab';
import { PreferredTab } from './PreferredTab';
import { ImagePanel } from './ImagePanel';
import { useMasjidData } from '@/hooks/useMasjidData';

interface MasjidSectionProps {
  backgroundImages: string[];
  setBackgroundImages: (images: string[]) => void;
}

export const MasjidSection = ({ backgroundImages, setBackgroundImages }: MasjidSectionProps) => {
  const { masjids, isLoading, error, toggleFavorite } = useMasjidData();
  const [activeTab, setActiveTab] = useState('MASJIDS');
  const [selectedPrayer, setSelectedPrayer] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageOpacity, setImageOpacity] = useState(60); // Set to 60%
  const [showImagePanel, setShowImagePanel] = useState(false);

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

  const handleDoubleClick = () => {
    setShowImagePanel(!showImagePanel);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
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
          setCurrentImageIndex(backgroundImages.length); // Select the new image
        };
        reader.readAsDataURL(file);
      }
    });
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
          setCurrentImageIndex(updatedImages.length - 1); // Select the new image
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleImageSelect = (index: number) => {
    setCurrentImageIndex(index);
  };

  const handleOpacityChange = (value: number[]) => {
    setImageOpacity(value[0]);
  };

  const handleFilterChange = (prayer: string, time: string) => {
    setSelectedPrayer(prayer);
    setSelectedTime(time);
  };

  const handleClearFilter = () => {
    setSelectedPrayer(null);
    setSelectedTime(null);
  };

  const filteredMasjids = selectedPrayer && selectedTime 
    ? masjids.filter(masjid => masjid.prayerTimes[selectedPrayer as keyof typeof masjid.prayerTimes] === selectedTime)
    : masjids;

  const favoriteMasjids = masjids.filter(masjid => masjid.isFavorite);

  const renderActiveTab = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-16">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
            <p className="text-slate-700 font-medium text-lg">Loading Zambia Masjid Times...</p>
            <p className="text-slate-600 text-sm mt-2">Fetching prayer schedules for all regions</p>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center py-16">
          <div className="bg-red-50/80 backdrop-blur-md border border-red-200 rounded-xl p-8 text-center">
            <p className="text-red-700 font-medium">Error: {error}</p>
            <p className="text-red-600 text-sm mt-2">Using sample data while we resolve the issue</p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'MASJIDS':
        return <MasjidsTab masjids={masjids} onToggleFavorite={toggleFavorite} />;
      case 'FILTER':
        return (
          <FilterTab 
            masjids={filteredMasjids}
            allMasjids={masjids}
            selectedPrayer={selectedPrayer}
            selectedTime={selectedTime}
            onFilterChange={handleFilterChange}
            onClearFilter={handleClearFilter}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'PREFERRED':
        return <PreferredTab masjids={favoriteMasjids} onToggleFavorite={toggleFavorite} onSwitchToMasjids={() => setActiveTab('MASJIDS')} />;
      default:
        return <MasjidsTab masjids={masjids} onToggleFavorite={toggleFavorite} />;
    }
  };

  // Get all available images for the panel
  const allAvailableImages = backgroundImages.length > 0 
    ? backgroundImages 
    : [masjidViewImage, filterViewImage, preferredViewImage];

  return (
    <section 
      className="relative min-h-screen bg-white transition-all duration-700 ease-out"
      onDoubleClick={handleDoubleClick}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Background image with improved quality */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-white/10 z-10"></div>
        <img 
          src={getCurrentBackgroundImage()} 
          alt="Zambia landscape"
          className="w-full h-full object-cover object-center transition-opacity duration-500"
          style={{ 
            opacity: imageOpacity / 100,
            imageRendering: 'crisp-edges'
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-20">
        <WelcomeHeader />
        
        <div className="mt-12">
          <MasjidTabs 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
          />
          
          <div className="mt-8">
            {renderActiveTab()}
          </div>
        </div>
      </div>

      {showImagePanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <ImagePanel
            backgroundImages={allAvailableImages}
            currentImageIndex={currentImageIndex}
            imageOpacity={imageOpacity}
            onClose={() => setShowImagePanel(false)}
            onImageSelect={handleImageSelect}
            onImageUpload={handleImageUpload}
            onOpacityChange={handleOpacityChange}
          />
        </div>
      )}
    </section>
  );
};
