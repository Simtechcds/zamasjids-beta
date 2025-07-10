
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
  const [refreshKey, setRefreshKey] = useState(0); // Force re-render when image changes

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
    // Force refresh to apply changes
    setRefreshKey(prev => prev + 1);
  };

  const handleImageSelect = (index: number) => {
    console.log('MasjidSection - Image select handler called with index:', index);
    backgroundManager.handleImageSelect(index);
    
    // Apply changes immediately without waiting
    const newImage = backgroundManager.allAvailableImages[index];
    if (newImage) {
      console.log('MasjidSection - Immediately applying image:', newImage);
      // Force immediate re-render
      setRefreshKey(prev => prev + 1);
      
      // Update background images array immediately
      const updatedImages = [...backgroundManager.allAvailableImages];
      setBackgroundImages(updatedImages);
    }
  };

  const handleOpacityChange = (value: number[]) => {
    backgroundManager.handleOpacityChange(value);
    
    // Apply opacity changes immediately
    console.log('MasjidSection - Immediately applying opacity:', value[0]);
    setRefreshKey(prev => prev + 1);
  };

  // Get current background image based on active tab
  const currentBackgroundImage = backgroundManager.getCurrentBackgroundImage();

  return (
    <section 
      key={refreshKey} // Force re-render when image changes
      className="relative min-h-screen bg-white"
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
            onImageSelect={handleImageSelect}
            onImageUpload={backgroundManager.handleImageUpload}
            onOpacityChange={handleOpacityChange}
          />
        </div>
      )}
    </section>
  );
};
