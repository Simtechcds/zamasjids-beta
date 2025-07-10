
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

export const PrayerTimesGrid = ({ currentData, onTimeBlockClick }: PrayerTimesGridProps) => {
  // Filter prayer times for mobile/tablet (exclude upcoming prayer)
  const getFilteredPrayerTimes = () => {
    const upcomingIndex = prayerNames.findIndex(name => name === currentData.upcoming.name);
    
    // Create enhanced times array with Ishraq calculated from Sunrise
    const enhancedTimes = [...currentData.times];
    const sunriseTime = currentData.times[1]; // Sunrise is at index 1
    const ishraqTime = addMinutesToTime(sunriseTime, 15);
    enhancedTimes.splice(2, 0, ishraqTime); // Insert Ishraq at index 2
    
    return prayerNames.map((prayer, index) => ({
      name: prayer,
      time: enhancedTimes[index],
      isUpcoming: index === upcomingIndex,
      hasRedBorder: ['Sunrise', 'Zawal', 'Sunset'].includes(prayer),
      hasLightBlueBorder: prayer === 'Ishraq'
    }));
  };

  const filteredPrayerTimes = getFilteredPrayerTimes();
  const nonUpcomingPrayers = filteredPrayerTimes.filter(prayer => !prayer.isUpcoming);

  return (
    <>
      {/* Prayer Times Grid - Desktop and Mobile shows all 10, Tablet excluded (shows only web and mobile) */}
      <div className="hidden lg:grid xl:grid-cols-10 lg:grid-cols-5 gap-3 md:gap-4 mb-6">
        {filteredPrayerTimes.map((prayer, index) => {
          if (prayer.isUpcoming) return null; // Hide upcoming prayer block
          
          let borderClass = 'border border-white/20';
          if (prayer.hasRedBorder) borderClass = 'border-2 border-red-500';
          if (prayer.hasLightBlueBorder) borderClass = 'border-2 border-blue-400';
          
          return (
            <div 
              key={index} 
              className={`bg-white/10 backdrop-blur-md rounded-xl p-3 md:p-4 text-center shadow-lg cursor-pointer hover:bg-white/20 transition-all duration-200 ${borderClass}`}
              onClick={() => onTimeBlockClick?.(prayer.name, prayer.time)}
            >
              <h3 className="text-xs md:text-sm font-semibold mb-1 text-amber-300 drop-shadow-lg">
                {prayer.name}
              </h3>
              <p className="text-sm md:text-lg font-bold text-white drop-shadow-lg">
                {prayer.time}
              </p>
            </div>
          );
        })}
      </div>

      {/* Mobile only - shows all blocks (excluding tablet) */}
      <div className="lg:hidden md:hidden grid grid-cols-3 gap-2 mb-6">
        {nonUpcomingPrayers.map((prayer) => {
          let borderClass = 'border border-white/20';
          if (prayer.hasRedBorder) borderClass = 'border-2 border-red-500';
          if (prayer.hasLightBlueBorder) borderClass = 'border-2 border-blue-400';
          
          return (
            <div 
              key={prayer.name}
              className={`bg-white/10 backdrop-blur-md rounded-xl p-3 text-center shadow-lg cursor-pointer hover:bg-white/20 transition-all duration-200 ${borderClass}`}
              onClick={() => onTimeBlockClick?.(prayer.name, prayer.time)}
            >
              <h3 className="text-xs font-semibold mb-1 text-amber-300 drop-shadow-lg">
                {prayer.name}
              </h3>
              <p className="text-sm font-bold text-white drop-shadow-lg">
                {prayer.time}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tablet view - original without Ishraq */}
      <div className="hidden md:grid lg:hidden grid-cols-4 gap-2 md:gap-3 mb-6">
        {nonUpcomingPrayers.filter(prayer => prayer.name !== 'Ishraq').map((prayer) => {
          let borderClass = 'border border-white/20';
          if (prayer.hasRedBorder) borderClass = 'border-2 border-red-500';
          
          return (
            <div 
              key={prayer.name}
              className={`bg-white/10 backdrop-blur-md rounded-xl p-3 md:p-4 text-center shadow-lg ${borderClass}`}
            >
              <h3 className="text-xs md:text-sm font-semibold mb-1 text-amber-300 drop-shadow-lg">
                {prayer.name}
              </h3>
              <p className="text-sm md:text-lg font-bold text-white drop-shadow-lg">
                {prayer.time}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
};
