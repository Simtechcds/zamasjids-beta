import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WelcomeHeader } from '@/components/WelcomeHeader';
import { MasjidSection } from '@/components/MasjidSection';
import { MasjidContent } from '@/components/MasjidContent';
import { Footer } from '@/components/Footer';
import { BackgroundImageDisplay } from '@/components/BackgroundImageDisplay';
import { BackgroundManager } from '@/components/BackgroundManager';
import { SearchBar } from '@/components/SearchBar';
import { ProvinceFilter } from '@/components/ProvinceFilter';
import { MasjidTabs } from '@/components/MasjidTabs';
import { useMasjidData } from '@/hooks/useMasjidData';
import { useSearch } from '@/hooks/useSearch';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();
  const { masjids, isLoading, error, toggleFavorite, isOffline } = useMasjidData();
  const { 
    filteredMasjids, 
    selectedProvince,
    handleSearch, 
    handleProvinceSelect,
    isSearching, 
    isFiltering,
    resultCount 
  } = useSearch(masjids);

  // Background images state - same as in Index.tsx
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
  
  const [activeTab, setActiveTab] = useState('MASJIDS');
  
  // Filter state for prayer times
  const [selectedPrayer, setSelectedPrayer] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleDoubleClick = () => {
    // Handle double click if needed
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Filter handlers
  const handleFilterChange = (prayer: string, time: string) => {
    console.log(`🔄 Filter changed: ${prayer} at ${time}`);
    setSelectedPrayer(prayer);
    setSelectedTime(time);
  };

  const handleClearFilter = () => {
    console.log('🔄 Clearing filters');
    setSelectedPrayer(null);
    setSelectedTime(null);
  };

  const handleTimeBlockSelect = (prayer: string, time: string) => {
    console.log(`⏰ Time block selected: ${prayer} at ${time}`);
    setActiveTab('FILTER'); // Switch to filter tab when time is selected
    handleFilterChange(prayer, time);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative flex flex-col">
      {/* Navigation Button */}
      <div className="fixed top-6 left-6 z-50">
        <Button
          onClick={() => navigate('/')}
          variant="outline"
          className="bg-white/90 backdrop-blur-md border-white/30 text-slate-700 hover:bg-white hover:text-slate-800 shadow-lg"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Times
        </Button>
      </div>

      {/* Single Background Image for Entire Page */}
      <BackgroundImageDisplay
        backgroundImage={backgroundManager.getCurrentBackgroundImage()}
        imageOpacity={backgroundManager.imageOpacity}
        onDragOver={handleDragOver}
        onDrop={backgroundManager.handleDrop}
      />

      {/* All Content with Same Background */}
      <div className="flex-1 container mx-auto px-4 py-16 relative z-20">
        <WelcomeHeader />
        
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar onSearch={handleSearch} />
        </div>
        
        {/* Province Filter */}
        <ProvinceFilter 
          masjids={masjids}
          selectedProvince={selectedProvince}
          onProvinceSelect={handleProvinceSelect}
        />
        
        {/* Tabs Section */}
        <div className="mb-8">
          <MasjidTabs 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
          />
        </div>
        
        {/* Tab Content */}
        <div className="mt-8">
          <MasjidContent
            activeTab={activeTab}
            isLoading={isLoading}
            error={error}
            masjids={filteredMasjids}
            allMasjids={masjids}
            selectedPrayer={selectedPrayer}
            selectedTime={selectedTime}
            onFilterChange={handleFilterChange}
            onClearFilter={handleClearFilter}
            onToggleFavorite={toggleFavorite as any}
            onSwitchToMasjids={() => setActiveTab('MASJIDS')}
            onTimeBlockSelect={handleTimeBlockSelect}
            isOffline={isOffline}
            isSearching={isSearching}
            isFiltering={isFiltering}
            searchResultCount={resultCount}
          />
        </div>
      </div>
        
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Welcome;