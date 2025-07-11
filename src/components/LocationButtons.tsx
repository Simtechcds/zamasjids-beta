
import { Button } from '@/components/ui/button';

interface LocationButtonsProps {
  currentLocation: string;
  onLocationChange: (location: string) => void;
  salaahData: any;
  onRegionsDoubleClick: () => void;
  visibleRegions: string[];
}

export const LocationButtons = ({ 
  currentLocation, 
  onLocationChange, 
  salaahData, 
  onRegionsDoubleClick,
  visibleRegions 
}: LocationButtonsProps) => {
  // Get all locations except the current one for mobile/tablet (show 9 out of 10)
  const otherLocations = Object.keys(salaahData).filter(location => 
    location !== currentLocation && visibleRegions.includes(location)
  );

  // Get all visible locations for desktop
  const allVisibleLocations = Object.keys(salaahData).filter(location => 
    visibleRegions.includes(location)
  );

  // Unified handler for region settings - works on all device sizes
  const handleRegionSettings = () => {
    onRegionsDoubleClick();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Desktop - Show all visible locations */}
      <div 
        className="hidden lg:grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-center"
        onDoubleClick={handleRegionSettings}
      >
        {allVisibleLocations.map((location) => (
          <Button
            key={location}
            onClick={() => onLocationChange(location)}
            onDoubleClick={handleRegionSettings}
            variant="ghost"
            className={`px-6 py-3 rounded-full border-2 transition-all duration-300 text-lg font-medium ${
              location === currentLocation 
                ? 'bg-amber-500/20 text-amber-300 border-amber-400' 
                : 'bg-white/10 text-white border-white/30 hover:bg-white/20 hover:border-white/50'
            }`}
          >
            {salaahData[location].name}
          </Button>
        ))}
      </div>

      {/* Mobile/Tablet - Hide current location, show 3 per row */}
      <div 
        className="lg:hidden grid grid-cols-3 gap-4 justify-center"
        onDoubleClick={handleRegionSettings}
      >
        {otherLocations.map((location) => (
          <Button
            key={location}
            onClick={() => onLocationChange(location)}
            onDoubleClick={handleRegionSettings}
            variant="ghost"
            className={`px-4 py-3 rounded-full border-2 transition-all duration-300 font-medium bg-white/10 text-white border-white/30 hover:bg-white/20 hover:border-white/50 ${
              salaahData[location].name === 'Livingstone' 
                ? 'text-sm md:text-base' // Smaller text for mobile, normal for tablet
                : 'text-base'
            }`}
          >
            {salaahData[location].name}
          </Button>
        ))}
      </div>
    </div>
  );
};
