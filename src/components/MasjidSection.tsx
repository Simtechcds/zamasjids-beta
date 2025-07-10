
import { useState } from 'react';
import { WelcomeHeader } from './WelcomeHeader';
import { MasjidTabs } from './MasjidTabs';
import { MasjidContent } from './MasjidContent';
import { ImagePanel } from './ImagePanel';
import { BackgroundImageDisplay } from './BackgroundImageDisplay';
import { BackgroundManager } from './BackgroundManager';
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
  const [showImagePanel, setShowImagePanel] = useState(false);

  const backgroundManager = BackgroundManager({ 
    backgroundImages, 
    setBackgroundImages, 
    activeTab 
  });

  const handleDoubleClick = () => {
    console.log('MasjidSection - Double click detected, toggling image panel');
    setShowImagePanel(!showImagePanel);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleFilterChange = (prayer: string, time: string) => {
    setSelectedPrayer(prayer);
    setSelectedTime(time);
  };

  const handleClearFilter = () => {
    setSelectedPrayer(null);
    setSelectedTime(null);
  };

  const handleImagePanelClose = () => {
    console.log('MasjidSection - Closing image panel');
    setShowImagePanel(false);
  };

  // Get current background image based on active tab
  const currentBackgroundImage = backgroundManager.getCurrentBackgroundImage();

  return (
    <section 
      className="relative min-h-screen bg-white transition-all duration-700 ease-out"
      onDoubleClick={handleDoubleClick}
    >
      <BackgroundImageDisplay
        backgroundImage={currentBackgroundImage}
        imageOpacity={backgroundManager.imageOpacity}
        onDragOver={handleDragOver}
        onDrop={backgroundManager.handleDrop}
      />

      <div className="container mx-auto px-4 py-16 relative z-20">
        <WelcomeHeader />
        
        <div className="mt-12">
          <MasjidTabs 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
          />
          
          <div className="mt-8">
            <MasjidContent
              activeTab={activeTab}
              isLoading={isLoading}
              error={error}
              masjids={masjids}
              selectedPrayer={selectedPrayer}
              selectedTime={selectedTime}
              onFilterChange={handleFilterChange}
              onClearFilter={handleClearFilter}
              onToggleFavorite={toggleFavorite}
              onSwitchToMasjids={() => setActiveTab('MASJIDS')}
            />
          </div>
        </div>
      </div>

      {showImagePanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <ImagePanel
            backgroundImages={backgroundManager.allAvailableImages}
            currentImageIndex={backgroundManager.currentImageIndex}
            imageOpacity={backgroundManager.imageOpacity}
            onClose={handleImagePanelClose}
            onImageSelect={backgroundManager.handleImageSelect}
            onImageUpload={backgroundManager.handleImageUpload}
            onOpacityChange={backgroundManager.handleOpacityChange}
          />
        </div>
      )}
    </section>
  );
};
