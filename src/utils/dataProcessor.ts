
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
  return rawData.map((masjid, index) => {
    // Use the new API field names
    const masjidName = masjid["Masjid Name"] || "Unknown Masjid";
    const areaRegion = masjid["Area / Region"] || "Unknown Area";
    const city = masjid.City || "Unknown City";
    const province = (masjid.Province || "Unknown Province").trim();
    
    return {
      id: index + 1,
      name: masjidName,
      location: `${areaRegion}, ${city}, ${province}`,
      prayerTimes: {
        fajr: masjid.Fajr || '06:00',
        dhuhr: masjid.Dhuhr || '12:00',
        asr: masjid.Asr || '15:00',
        isha: masjid.Esha || '19:00'
      },
      isFavorite: false,
      area: areaRegion,
      city: city,
      province: province
    };
  });
};
