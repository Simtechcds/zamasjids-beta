
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
  return rawData.map((masjid, index) => ({
    id: index + 1,
    name: `${masjid["Area / Region"]} Masjid`,
    location: `${masjid["Area / Region"]}, ${masjid.City}, ${masjid.Province}`,
    prayerTimes: {
      fajr: masjid.Fajr,
      dhuhr: masjid.Dhuhr,
      asr: masjid.Asr,
      isha: masjid.Esha
    },
    isFavorite: false,
    area: masjid["Area / Region"],
    city: masjid.City,
    province: masjid.Province.trim() // Clean up any trailing spaces
  }));
};
