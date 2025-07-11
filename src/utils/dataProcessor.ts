
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log(`🔄 Processing ${rawData.length} masjids...`);
  console.log('📊 Sample raw data for processing:', rawData.slice(0, 2));
  
  return rawData
    .filter((masjid) => {
      const masjidName = masjid["Masjid Name"];
      const isValid = masjidName && 
                     masjidName.toString().trim() !== '' && 
                     masjidName.toString().toLowerCase() !== 'unknown' &&
                     masjidName.toString().toLowerCase() !== 'n/a' &&
                     masjidName.toString().trim().length > 0;
      
      if (!isValid) {
        console.log('❌ Filtering out invalid masjid:', masjid);
      }
      
      return isValid;
    })
    .map((masjid, index) => {
      const masjidName = masjid["Masjid Name"] || "Unknown Masjid";
      const areaRegion = masjid["Area / Region"] || "";
      const city = masjid["City "] || masjid.City || "";
      const province = (masjid.Province || "").trim();
      
      // Use actual API times - don't default to fallback times unless absolutely necessary
      const fajrTime = masjid.Fajr && masjid.Fajr.trim() !== "" && masjid.Fajr !== "00:00" ? masjid.Fajr : "05:00";
      const dhuhrTime = masjid.Dhuhr && masjid.Dhuhr.trim() !== "" && masjid.Dhuhr !== "00:00" ? masjid.Dhuhr : "12:00";
      const asrTime = masjid.Asr && masjid.Asr.trim() !== "" && masjid.Asr !== "00:00" ? masjid.Asr : "15:00";
      const eshaTime = masjid.Esha && masjid.Esha.trim() !== "" && masjid.Esha !== "00:00" ? masjid.Esha : "19:00";
      
      console.log(`✅ Processing masjid ${index + 1}: ${masjidName} - Times: F:${fajrTime}, D:${dhuhrTime}, A:${asrTime}, E:${eshaTime}`);
      
      const processedMasjid = {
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
      
      return processedMasjid;
    });
};
