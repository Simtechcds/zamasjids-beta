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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Desktop - Show all visible locations in two rows */}
      <div 
        className="hidden lg:grid grid-cols-6 xl:grid-cols-7 gap-4 justify-center max-w-6xl mx-auto"
        onDoubleClick={onRegionsDoubleClick}
      >
        {allVisibleLocations.map((location) => (
          <Button
            key={location}
            onClick={() => onLocationChange(location)}
            variant="ghost"
            className={`px-6 py-3 rounded-full border-2 transition-all duration-300 text-lg font-medium hover:scale-105 ${
              location === currentLocation 
                ? 'bg-black/20 text-amber-400 border-amber-400' 
                : 'bg-white/10 text-white border-white/30 hover:bg-black/10 hover:border-amber-400 hover:text-amber-400'
            }`}
          >
            {salaahData[location].name}
          </Button>
        ))}
      </div>

      {/* Mobile/Tablet - Show in rows of 3 */}
      <div 
        className="lg:hidden grid grid-cols-3 gap-3 justify-center max-w-lg mx-auto"
        onDoubleClick={onRegionsDoubleClick}
      >
        {otherLocations.map((location) => (
          <Button
            key={location}
            onClick={() => onLocationChange(location)}
            variant="ghost"
            className={`px-4 py-3 rounded-full border-2 transition-all duration-300 font-medium hover:scale-105 bg-white/10 text-white border-white/30 hover:bg-black/10 hover:border-amber-400 hover:text-amber-400 active:bg-black/10 active:border-amber-400 active:text-amber-400 ${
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
