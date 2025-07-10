
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
  return rawData.map((masjid, index) => {
    // Handle missing or undefined properties safely
    const areaRegion = masjid["Area / Region"] || masjid.Area || "Unknown Area";
    const city = masjid.City || "Unknown City";
    const province = (masjid.Province || "Unknown Province").trim();
    
    // Create proper name from available data
    const name = areaRegion.includes('Masjid') ? areaRegion : `${areaRegion} Masjid`;
    
    return {
      id: index + 1,
      name: name,
      location: `${areaRegion}, ${city}, ${province}`,
      prayerTimes: {
        fajr: masjid.Fajr || '06:00',
        dhuhr: masjid.Dhuhr || '12:00',
        asr: masjid.Asr || '15:00',
        isha: masjid.Esha || masjid.Isha || '19:00'
      },
      isFavorite: false,
      area: areaRegion,
      city: city,
      province: province
    };
  });
};
