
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
  const { masjids, toggleFavorite } = useMasjidData();
  const [activeTab, setActiveTab] = useState('MASJIDS');
  const [selectedPrayer, setSelectedPrayer] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageOpacity, setImageOpacity] = useState(80);
  const [showImagePanel, setShowImagePanel] = useState(false);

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
          setBackgroundImages([...backgroundImages, newImage]);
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
    switch (activeTab) {
      case 'MASJIDS':
        return <MasjidsTab masjids={masjids} onToggleFavorite={toggleFavorite} />;
      case 'FILTER':
        return (
          <FilterTab 
            masjids={filteredMasjids}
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

  return (
    <section 
      className="relative min-h-screen bg-white transition-all duration-700 ease-out"
      onDoubleClick={handleDoubleClick}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-white/60 z-10 backdrop-blur-[0.5px]"></div>
        <img 
          src={backgroundImages[currentImageIndex]} 
          alt="Background"
          className="w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: imageOpacity / 100 }}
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
        <ImagePanel
          backgroundImages={backgroundImages}
          currentImageIndex={currentImageIndex}
          imageOpacity={imageOpacity}
          onClose={() => setShowImagePanel(false)}
          onImageSelect={handleImageSelect}
          onImageUpload={handleImageUpload}
          onOpacityChange={handleOpacityChange}
        />
      )}
    </section>
  );
};
