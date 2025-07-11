
interface PrayerTimesGridProps {
  currentData: any;
  onTimeBlockClick?: (prayerName: string, time: string) => void;
}

// Updated prayer names to include Zawal and Sunset in the sequence
const prayerNames = ['Fajr', 'Sunrise', 'Ishraq', 'Zawal', 'Dhuhr', 'Asr (S)', 'Asr (H)', 'Sunset', 'Maghrib', 'Isha'];

// Helper function to add minutes to time string
const addMinutesToTime = (timeString: string, minutes: number): string => {
  const [hours, mins] = timeString.split(':').map(Number);
  const totalMinutes = hours * 60 + mins + minutes;
  const newHours = Math.floor(totalMinutes / 60) % 24;
  const newMins = totalMinutes % 60;
  return `${newHours.toString().padStart(2, '0')}:${newMins.toString().padStart(2, '0')}`;
};

// Helper function to check if today is Friday
const isFriday = (): boolean => {
  const today = new Date();
  return today.getDay() === 5; // Friday is day 5 (0 = Sunday)
};

// Helper function to get display name for prayer
const getPrayerDisplayName = (prayer: string): string => {
  if (prayer === 'Dhuhr' && isFriday()) {
    return 'Jumuah';
  }
  return prayer;
};

// Helper function to get border class for prayer blocks
const getBorderClass = (prayer: string, isUpcoming: boolean): string => {
  if (isUpcoming) {
    return 'border-2 border-amber-400 ring-2 ring-amber-400/50';
  }
  
  // Green border for Asr prayers
  if (prayer === 'Asr (S)' || prayer === 'Asr (H)') {
    return 'border-2 border-green-500';
  }
  
  // Grey border for main prayer times (Fajr, Dhuhr/Jumuah, Maghrib, Isha)
  if (['Fajr', 'Dhuhr', 'Maghrib', 'Isha'].includes(prayer)) {
    return 'border-2 border-gray-400';
  }
  
  // Red border for specific times
  if (['Sunrise', 'Zawal', 'Sunset'].includes(prayer)) {
    return 'border-2 border-red-500';
  }
  
  // Light blue border for Ishraq
  if (prayer === 'Ishraq') {
    return 'border-2 border-blue-400';
  }
  
  // Default border
  return 'border border-white/20';
};

export const PrayerTimesGrid = ({ currentData, onTimeBlockClick }: PrayerTimesGridProps) => {
  // Create enhanced times array with Ishraq calculated from Sunrise
  const getEnhancedTimes = () => {
    const enhancedTimes = [...currentData.times];
    const sunriseTime = currentData.times[1]; // Sunrise is at index 1
    const ishraqTime = addMinutesToTime(sunriseTime, 15);
    enhancedTimes.splice(2, 0, ishraqTime); // Insert Ishraq at index 2
    return enhancedTimes;
  };

  const enhancedTimes = getEnhancedTimes();
  const upcomingIndex = prayerNames.findIndex(name => name === currentData.upcoming.name);

  const allPrayerTimes = prayerNames.map((prayer, index) => ({
    name: prayer,
    displayName: getPrayerDisplayName(prayer),
    time: enhancedTimes[index],
    isUpcoming: index === upcomingIndex,
    borderClass: getBorderClass(prayer, index === upcomingIndex)
  }));

  return (
    <>
      {/* Desktop - Show all prayer times in a single row */}
      <div className="hidden lg:grid xl:grid-cols-10 lg:grid-cols-5 gap-3 md:gap-4 mb-6">
        {allPrayerTimes.map((prayer, index) => (
          <div 
            key={index} 
            className={`bg-white/10 backdrop-blur-md rounded-xl p-3 md:p-4 text-center shadow-lg cursor-pointer hover:bg-white/20 transition-all duration-200 ${prayer.borderClass}`}
            onClick={() => onTimeBlockClick?.(prayer.name, prayer.time)}
          >
            <h3 className={`text-xs md:text-sm font-semibold mb-1 drop-shadow-lg ${prayer.isUpcoming ? 'text-amber-300' : 'text-amber-300'}`}>
              {prayer.displayName}
            </h3>
            <p className="text-sm md:text-lg font-bold text-white drop-shadow-lg">
              {prayer.time}
            </p>
            {prayer.isUpcoming && (
              <div className="text-xs text-amber-200 mt-1 font-medium">
                NEXT
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile only - shows all blocks with selected styling similar to Lusaka button */}
      <div className="lg:hidden md:hidden grid grid-cols-3 gap-2 mb-6">
        {allPrayerTimes.filter(prayer => !prayer.isUpcoming).map((prayer) => (
          <div 
            key={prayer.name}
            className={`bg-white/10 backdrop-blur-md rounded-xl p-3 text-center shadow-lg cursor-pointer hover:bg-amber-500/20 hover:border-amber-400 hover:scale-105 active:bg-amber-500/30 active:border-amber-500 transition-all duration-200 ${prayer.borderClass}`}
            onClick={() => onTimeBlockClick?.(prayer.name, prayer.time)}
          >
            <h3 className="text-xs font-semibold mb-1 text-amber-300 drop-shadow-lg">
              {prayer.displayName}
            </h3>
            <p className="text-sm font-bold text-white drop-shadow-lg">
              {prayer.time}
            </p>
          </div>
        ))}
      </div>

      {/* Tablet view - original without Ishraq with selected styling */}
      <div className="hidden md:grid lg:hidden grid-cols-4 gap-2 md:gap-3 mb-6">
        {allPrayerTimes.filter(prayer => prayer.name !== 'Ishraq' && !prayer.isUpcoming).map((prayer) => (
          <div 
            key={prayer.name}
            className={`bg-white/10 backdrop-blur-md rounded-xl p-3 md:p-4 text-center shadow-lg cursor-pointer hover:bg-amber-500/20 hover:border-amber-400 hover:scale-105 active:bg-amber-500/30 active:border-amber-500 transition-all duration-200 ${prayer.borderClass}`}
            onClick={() => onTimeBlockClick?.(prayer.name, prayer.time)}
          >
            <h3 className="text-xs md:text-sm font-semibold mb-1 text-amber-300 drop-shadow-lg">
              {prayer.displayName}
            </h3>
            <p className="text-sm md:text-lg font-bold text-white drop-shadow-lg">
              {prayer.time}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
