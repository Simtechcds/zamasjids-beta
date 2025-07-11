
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log(`🔄 Processing ${rawData.length} masjids...`);
  
  return rawData
    .filter((masjid) => {
      const masjidName = masjid["Masjid Name"];
      const isValid = masjidName && 
                     masjidName.toString().trim() !== '' && 
                     masjidName.toString().toLowerCase() !== 'unknown' &&
                     masjidName.toString().toLowerCase() !== 'n/a';
      
      if (!isValid) {
        console.log('Filtering out invalid masjid:', masjid);
      }
      
      return isValid;
    })
    .map((masjid, index) => {
      const masjidName = masjid["Masjid Name"] || "Unknown Masjid";
      const areaRegion = masjid["Area / Region"] || "";
      const city = masjid["City "] || masjid.City || "";
      const province = (masjid.Province || "").trim();
      
      // Use actual API times with proper validation
      const fajrTime = (masjid.Fajr && masjid.Fajr !== "00:00" && masjid.Fajr.trim() !== "") ? masjid.Fajr : "05:00";
      const dhuhrTime = (masjid.Dhuhr && masjid.Dhuhr !== "00:00" && masjid.Dhuhr.trim() !== "") ? masjid.Dhuhr : "12:00";
      const asrTime = (masjid.Asr && masjid.Asr !== "00:00" && masjid.Asr.trim() !== "") ? masjid.Asr : "15:00";
      const eshaTime = (masjid.Esha && masjid.Esha !== "00:00" && masjid.Esha.trim() !== "") ? masjid.Esha : "19:00";
      
      return {
        id: index + 1,
        name: masjidName,
        location: `${areaRegion}${areaRegion && city ? ', ' : ''}${city}${(areaRegion || city) && province ? ', ' : ''}${province}`,
        prayerTimes: {
          fajr: fajrTime,
          dhuhr: dhuhrTime,
          asr: asrTime,
          isha: eshaTime
        },
        isFavorite: false,
        area: areaRegion,
        city: city,
        province: province
      };
    });
};
