
import { useState } from 'react';
import { SalaahHeader } from '@/components/SalaahHeader';
import { LocationButtons } from '@/components/LocationButtons';
import { ImagePanel } from '@/components/ImagePanel';
import { RegionsPanel } from '@/components/RegionsPanel';
import { ProTip } from '@/components/ProTip';

import { MasjidSection } from '@/components/MasjidSection';
import { Footer } from '@/components/Footer';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';

const Index = () => {
  const { prayerTimes, isLoading } = usePrayerTimes();
  const [currentLocation, setCurrentLocation] = useState('lusaka');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [showRegionsPanel, setShowRegionsPanel] = useState(false);
  const [customImages, setCustomImages] = useState<string[]>([]);
  const [imageOpacity, setImageOpacity] = useState(80);

  const allRegions = Object.keys(prayerTimes);
  const [visibleRegions, setVisibleRegions] = useState<string[]>(allRegions);
  const [defaultRegion, setDefaultRegion] = useState('lusaka');

  const defaultImages = [
    '/lovable-uploads/8deb0f12-7736-449e-b0e8-f41b6c03051a.png',
    '/lovable-uploads/f61032b9-dfe3-422a-a226-ed9086a8f72e.png',
    '/lovable-uploads/2818c1f9-e0ff-409b-9d71-fd32e78b0a51.png',
    '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png',
    '/lovable-uploads/30e5484e-0aaf-406f-8aa4-76e8c3994bcd.png',
    '/lovable-uploads/e73fbac1-490f-4bc0-86ec-7767e6641088.png'
  ];

  const [backgroundImages, setBackgroundImages] = useState(defaultImages);

  const currentData = prayerTimes[currentLocation as keyof typeof prayerTimes];

  const handleDoubleClick = () => {
    setShowImagePanel(!showImagePanel);
  };

  const handleRegionsDoubleClick = () => {
    setShowRegionsPanel(true);
  };

  const handleImageSelect = (index: number) => {
    setCurrentImageIndex(index);
    // Force re-render to update background
    const newImages = [...backgroundImages];
    setBackgroundImages(newImages);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = e.target?.result as string;
          setCustomImages(prev => [...prev, newImage]);
          setBackgroundImages(prev => [...prev, newImage]);
        };
        reader.readAsDataURL(file);
      });
    }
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
          setCustomImages(prev => [...prev, newImage]);
          setBackgroundImages(prev => [...prev, newImage]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleOpacityChange = (value: number[]) => {
    setImageOpacity(value[0]);
  };

  const handleToggleRegion = (region: string) => {
    if (region === defaultRegion) return; // Cannot toggle default region
    
    setVisibleRegions(prev => 
      prev.includes(region) 
        ? prev.filter(r => r !== region)
        : [...prev, region]
    );
  };

  const handleSetDefault = (region: string) => {
    setDefaultRegion(region);
    // Ensure the new default region is visible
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
        backgroundImage={backgroundImages[currentImageIndex]}
        imageOpacity={imageOpacity}
        onDoubleClick={handleDoubleClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onOpacityChange={handleOpacityChange}
      />

      <LocationButtons
        currentLocation={currentLocation}
        onLocationChange={setCurrentLocation}
        salaahData={prayerTimes}
        onRegionsDoubleClick={handleRegionsDoubleClick}
        visibleRegions={visibleRegions}
      />

      <ProTip />

      <MasjidSection 
        backgroundImages={backgroundImages}
        setBackgroundImages={setBackgroundImages}
      />

      
      <Footer />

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
