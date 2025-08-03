
import { useState, useRef } from 'react';
import { SearchBar } from './SearchBar';
import { MasjidTabs } from './MasjidTabs';
import { MasjidContent } from './MasjidContent';
import { ImagePanel } from './ImagePanel';
import { BackgroundImageDisplay } from './BackgroundImageDisplay';
import { BackgroundManager } from './BackgroundManager';
import { useMasjidData } from '@/hooks/useMasjidData';
import { useSearch } from '@/hooks/useSearch';
import { ChevronUp } from 'lucide-react';
import { Button } from './ui/button';

interface MasjidSectionProps {
  backgroundImages: string[];
  setBackgroundImages: (images: string[]) => void;
  onTimeBlockClick?: (prayerName: string, time: string) => void;
  // Optional props for when search is handled externally
  masjids?: any[];
  allMasjids?: any[];
  isLoading?: boolean;
  error?: any;
  toggleFavorite?: (id: string | number) => void;
  isOffline?: boolean;
  isSearching?: boolean;
  searchResultCount?: number;
  // Tab management from parent
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export const MasjidSection = ({ 
  backgroundImages, 
  setBackgroundImages, 
  onTimeBlockClick,
  masjids: externalMasjids,
  allMasjids: externalAllMasjids,
  isLoading: externalIsLoading,
  error: externalError,
  toggleFavorite: externalToggleFavorite,
  isOffline: externalIsOffline,
  isSearching: externalIsSearching,
  searchResultCount: externalSearchResultCount,
  activeTab: externalActiveTab,
  onTabChange: externalOnTabChange
}: MasjidSectionProps) => {
  // Use external data if provided, otherwise fetch internally
  const { masjids: internalMasjids, isLoading: internalIsLoading, error: internalError, toggleFavorite: internalToggleFavorite, isOffline: internalIsOffline } = useMasjidData();
  const { filteredMasjids: internalFilteredMasjids, handleSearch, isSearching: internalIsSearching, resultCount: internalResultCount } = useSearch(internalMasjids);
  
  const masjids = externalAllMasjids || internalMasjids;
  const filteredMasjids = externalMasjids || internalFilteredMasjids;
  const isLoading = externalIsLoading !== undefined ? externalIsLoading : internalIsLoading;
  const error = externalError !== undefined ? externalError : internalError;
  const toggleFavorite = externalToggleFavorite || internalToggleFavorite;
  const isOffline = externalIsOffline !== undefined ? externalIsOffline : internalIsOffline;
  const isSearching = externalIsSearching !== undefined ? externalIsSearching : internalIsSearching;
  const resultCount = externalSearchResultCount !== undefined ? externalSearchResultCount : internalResultCount;
  
  const [internalActiveTab, setInternalActiveTab] = useState('MASJIDS');
  const activeTab = externalActiveTab || internalActiveTab;
  const setActiveTab = externalOnTabChange || setInternalActiveTab;
  
  const [selectedPrayer, setSelectedPrayer] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [isSlideDown, setIsSlideDown] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  const backgroundManager = BackgroundManager({ 
    backgroundImages, 
    setBackgroundImages
  });

  const handleDoubleClick = () => {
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
    setIsSlideDown(false);
  };

  const handleTimeBlockSelect = (prayer: string, time: string) => {
    // Only for mobile and only in FILTER tab
    const isMobile = window.innerWidth < 768;
    if (isMobile && activeTab === 'FILTER') {
      setSelectedPrayer(prayer);
      setSelectedTime(time);
      setIsSlideDown(true);
      // Trigger the parent callback for header block selection
      onTimeBlockClick?.(prayer, time);
    }
  };

  const handleSlideUp = () => {
    setIsSlideDown(false);
    // Scroll back to tabs
    tabsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className={`relative min-h-screen bg-white transition-all duration-500 ${isSlideDown ? 'transform translate-y-0' : ''}`}
      onDoubleClick={handleDoubleClick}
    >
      <BackgroundImageDisplay
        backgroundImage={backgroundManager.getCurrentBackgroundImage()}
        imageOpacity={backgroundManager.imageOpacity}
        onDragOver={handleDragOver}
        onDrop={backgroundManager.handleDrop}
      />

      <div className="container mx-auto px-4 py-16 relative z-20">
        
        <div className="mt-12" ref={tabsRef}>
          <MasjidTabs 
            activeTab={activeTab} 
            onTabChange={(tab) => {
              setActiveTab(tab);
              setIsSlideDown(false);
            }}
          />
          
          <div className={`mt-8 transition-all duration-500 ${isSlideDown ? 'transform translate-y-4' : ''}`}>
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
              onToggleFavorite={toggleFavorite}
              onSwitchToMasjids={() => setActiveTab('MASJIDS')}
              onTimeBlockSelect={handleTimeBlockSelect}
              isOffline={isOffline}
              isSearching={isSearching}
              searchResultCount={resultCount}
            />
          </div>
        </div>
        
        {/* Mobile slide up arrow - only visible when slid down */}
        {isSlideDown && (
          <div className="md:hidden fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30">
            <Button
              onClick={handleSlideUp}
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-md border-white/30 text-slate-700 hover:bg-white hover:text-slate-800 rounded-full p-3 shadow-lg animate-bounce"
            >
              <ChevronUp className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>

      {showImagePanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <ImagePanel
            backgroundImages={backgroundManager.allAvailableImages}
            currentImageIndex={backgroundManager.currentImageIndex}
            imageOpacity={backgroundManager.imageOpacity}
            onClose={() => setShowImagePanel(false)}
            onImageSelect={backgroundManager.handleImageSelect}
            onImageUpload={backgroundManager.handleImageUpload}
            onOpacityChange={backgroundManager.handleOpacityChange}
          />
        </div>
      )}
    </section>
  );
};
