
interface PrayerTimesGridProps {
  currentData: any;
}

// Updated prayer names to include Zawal and Sunset in the sequence
const prayerNames = ['Fajr', 'Sunrise', 'Zawal', 'Dhuhr', 'Asr (S)', 'Asr (H)', 'Sunset', 'Maghrib', 'Isha'];

export const PrayerTimesGrid = ({ currentData }: PrayerTimesGridProps) => {
  // Filter prayer times for mobile/tablet (exclude upcoming prayer)
  const getFilteredPrayerTimes = () => {
    const upcomingIndex = prayerNames.findIndex(name => name === currentData.upcoming.name);
    return prayerNames.map((prayer, index) => ({
      name: prayer,
      time: currentData.times[index],
      isUpcoming: index === upcomingIndex,
      hasRedBorder: ['Sunrise', 'Zawal', 'Sunset'].includes(prayer)
    }));
  };

  const filteredPrayerTimes = getFilteredPrayerTimes();
  const nonUpcomingPrayers = filteredPrayerTimes.filter(prayer => !prayer.isUpcoming);

  return (
    <>
      {/* Prayer Times Grid - Desktop shows all 9, Mobile/Tablet shows 8 (excluding upcoming) */}
      <div className="hidden lg:grid grid-cols-9 gap-3 md:gap-4 mb-6">
        {filteredPrayerTimes.map((prayer, index) => {
          if (prayer.isUpcoming) return null; // Hide upcoming prayer block
          
          return (
            <div 
              key={index} 
              className={`bg-white/10 backdrop-blur-md rounded-xl p-3 md:p-4 text-center shadow-lg ${
                prayer.hasRedBorder ? 'border-2 border-red-500' : 'border border-white/20'
              }`}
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

      {/* Mobile/Tablet - 8 prayers only (excluding upcoming) */}
      <div className="lg:hidden grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-3 mb-6">
        {nonUpcomingPrayers.map((prayer) => (
          <div 
            key={prayer.name}
            className={`bg-white/10 backdrop-blur-md rounded-xl p-3 md:p-4 text-center shadow-lg ${
              prayer.hasRedBorder ? 'border-2 border-red-500' : 'border border-white/20'
            }`}
          >
            <h3 className="text-xs md:text-sm font-semibold mb-1 text-amber-300 drop-shadow-lg">
              {prayer.name}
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
