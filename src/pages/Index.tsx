
import { useState } from 'react';
import { SalaahHeader } from '@/components/SalaahHeader';
import { LocationButtons } from '@/components/LocationButtons';
import { ImagePanel } from '@/components/ImagePanel';
import { RegionsPanel } from '@/components/RegionsPanel';
import { ProTip } from '@/components/ProTip';

import { MasjidSection } from '@/components/MasjidSection';
import { Footer } from '@/components/Footer';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';
import { BackgroundManager } from '@/components/BackgroundManager';

const Index = () => {
  const { prayerTimes, isLoading } = usePrayerTimes();
  const [currentLocation, setCurrentLocation] = useState('lusaka');
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [showRegionsPanel, setShowRegionsPanel] = useState(false);

  const defaultImages = [
    '/lovable-uploads/8deb0f12-7736-449e-b0e8-f41b6c03051a.png',
    '/lovable-uploads/f61032b9-dfe3-422a-a226-ed9086a8f72e.png',
    '/lovable-uploads/2818c1f9-e0ff-409b-9d71-fd32e78b0a51.png',
    '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png',
    '/lovable-uploads/30e5484e-0aaf-406f-8aa4-76e8c3994bcd.png',
    '/lovable-uploads/e73fbac1-490f-4bc0-86ec-7767e6641088.png'
  ];

  const [backgroundImages, setBackgroundImages] = useState(defaultImages);
  
  const backgroundManager = BackgroundManager({
    backgroundImages,
    setBackgroundImages
  });

  const allRegions = Object.keys(prayerTimes);
  const [visibleRegions, setVisibleRegions] = useState<string[]>(allRegions);
  const [defaultRegion, setDefaultRegion] = useState('lusaka');
  const currentData = prayerTimes[currentLocation as keyof typeof prayerTimes];

  const handleDoubleClick = () => {
    setShowImagePanel(!showImagePanel);
  };

  const handleRegionsDoubleClick = () => {
    setShowRegionsPanel(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    backgroundManager.handleDrop(e);
  };

  const handleToggleRegion = (region: string) => {
    if (region === defaultRegion) return;
    
    setVisibleRegions(prev => 
      prev.includes(region) 
        ? prev.filter(r => r !== region)
        : [...prev, region]
    );
  };

  const handleSetDefault = (region: string) => {
    setDefaultRegion(region);
    if (!visibleRegions.includes(region)) {
      setVisibleRegions(prev => [...prev, region]);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amber-400 mx-auto mb-4"></div>
          <p className="text-xl text-amber-400">Loading Zambia Times...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
        <SalaahHeader 
          currentData={currentData}
          backgroundImage={backgroundManager.getCurrentBackgroundImage()}
          imageOpacity={backgroundManager.imageOpacity}
          onDoubleClick={handleDoubleClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onOpacityChange={backgroundManager.handleOpacityChange}
          onTimeBlockClick={(prayer, time) => {
            // Scroll to masjid section when time block is clicked
            const masjidSection = document.querySelector('[data-masjid-section]');
            if (masjidSection) {
              masjidSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        />

      <LocationButtons
        currentLocation={currentLocation}
        onLocationChange={setCurrentLocation}
        salaahData={prayerTimes}
        onRegionsDoubleClick={handleRegionsDoubleClick}
        visibleRegions={visibleRegions}
      />

      <ProTip />

        <div data-masjid-section>
          <MasjidSection 
            backgroundImages={backgroundImages} 
            setBackgroundImages={setBackgroundImages}
            onTimeBlockClick={(prayer, time) => {
              // Handle time block selection from masjid section
              console.log('Time block selected:', prayer, time);
            }}
          />
        </div>

      
      <Footer />

      {showImagePanel && (
        <ImagePanel
          backgroundImages={backgroundManager.allAvailableImages}
          currentImageIndex={backgroundManager.currentImageIndex}
          imageOpacity={backgroundManager.imageOpacity}
          onClose={() => setShowImagePanel(false)}
          onImageSelect={backgroundManager.handleImageSelect}
          onImageUpload={backgroundManager.handleImageUpload}
          onOpacityChange={backgroundManager.handleOpacityChange}
        />
      )}

      {showRegionsPanel && (
        <RegionsPanel
          allRegions={allRegions}
          visibleRegions={visibleRegions}
          currentLocation={currentLocation}
          salaahData={prayerTimes}
          onClose={() => setShowRegionsPanel(false)}
          onToggleRegion={handleToggleRegion}
          onSetDefault={handleSetDefault}
          defaultRegion={defaultRegion}
        />
      )}
    </div>
  );
};

export default Index;
