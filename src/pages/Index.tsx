import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SalaahHeader } from '@/components/SalaahHeader';
import { LocationButtons } from '@/components/LocationButtons';
import { UnifiedControlPanel } from '@/components/UnifiedControlPanel';
import { ProTip } from '@/components/ProTip';
import { AddMasjidTrigger } from '@/components/AddMasjidTrigger';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';
import { BackgroundManager } from '@/components/BackgroundManager';
import { preloadMasjidData } from '@/services/masjidDataService';

const Index = () => {
  const navigate = useNavigate();
  const { prayerTimes, isLoading } = usePrayerTimes();
  const [currentLocation, setCurrentLocation] = useState('lusaka');
  const [showUnifiedPanel, setShowUnifiedPanel] = useState(false);
  
  // Default to regions tab on mobile, background on desktop
  const [activeTab, setActiveTab] = useState<'background' | 'regions'>(() => {
    return window.innerWidth < 768 ? 'regions' : 'background';
  });

  const defaultImages = [
    '/lovable-uploads/8deb0f12-7736-449e-b0e8-f41b6c03051a.png',
    '/lovable-uploads/f61032b9-dfe3-422a-a226-ed9086a8f72e.png',
    '/lovable-uploads/2818c1f9-e0ff-409b-9d71-fd32e78b0a51.png',
    '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png',
    '/lovable-uploads/30e5484e-0aaf-406f-8aa4-76e8c3994bcd.png',
    '/lovable-uploads/452f898f-22cb-4cfc-9bd9-1c9390fb6bfc.png'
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
    setActiveTab(window.innerWidth < 768 ? 'regions' : 'background');
    setShowUnifiedPanel(!showUnifiedPanel);
  };

  const handleRegionsClick = () => {
    setActiveTab('regions');
    setShowUnifiedPanel(true);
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

  // Background preload masjid data on first load of the day
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Force clear cache to ensure updated data is loaded
        const { forceRefreshCache } = await import('@/utils/cacheUtils');
        forceRefreshCache();
        
        await preloadMasjidData();
      } catch (error) {
        console.error('Failed to preload masjid data:', error);
      }
    };

    initializeApp();
  }, []);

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
        onRegionsDoubleClick={handleRegionsClick}
        visibleRegions={visibleRegions}
      />

      <ProTip />
      <AddMasjidTrigger />

      {showUnifiedPanel && (
        <UnifiedControlPanel
          backgroundImages={backgroundManager.allAvailableImages}
          currentImageIndex={backgroundManager.currentImageIndex}
          imageOpacity={backgroundManager.imageOpacity}
          onImageSelect={backgroundManager.handleImageSelect}
          onImageUpload={backgroundManager.handleImageUpload}
          onOpacityChange={backgroundManager.handleOpacityChange}
          allRegions={allRegions}
          visibleRegions={visibleRegions}
          currentLocation={currentLocation}
          salaahData={prayerTimes}
          onToggleRegion={handleToggleRegion}
          onSetDefault={handleSetDefault}
          defaultRegion={defaultRegion}
          onClose={() => setShowUnifiedPanel(false)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      )}
      
      {/* Footer with CLICK FOR MASJID TIMES Button */}
      <footer className="bg-gradient-to-r from-slate-900 to-slate-800 border-t border-amber-400/30 py-4 mt-8">
        <div className="container mx-auto px-4 text-center space-y-3">
          <button 
            onClick={() => navigate('/welcome')}
            className="bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg"
          >
            CLICK FOR MASJID TIMES
          </button>
          <p className="text-slate-300 text-sm">
            © 2025 • <span className="text-amber-400 font-medium">www.zamasjids.com</span> • All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
