
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
  return rawData
    .filter((masjid) => {
      // Filter out rows with empty or invalid masjid names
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
      // Use the correct API field names - note "City " has a trailing space
      const masjidName = masjid["Masjid Name"] || "Unknown Masjid";
      const areaRegion = masjid["Area / Region"] || "";
      const city = masjid["City "] || masjid.City || ""; // Handle both "City " and "City"
      const province = (masjid.Province || "").trim();
      
      // Use actual API times - only use fallbacks if times are truly missing or "00:00"
      const fajrTime = (masjid.Fajr && masjid.Fajr !== "00:00" && masjid.Fajr.trim() !== "") ? masjid.Fajr : "05:00";
      const dhuhrTime = (masjid.Dhuhr && masjid.Dhuhr !== "00:00" && masjid.Dhuhr.trim() !== "") ? masjid.Dhuhr : "12:00";
      const asrTime = (masjid.Asr && masjid.Asr !== "00:00" && masjid.Asr.trim() !== "") ? masjid.Asr : "15:00";
      const eshaTime = (masjid.Esha && masjid.Esha !== "00:00" && masjid.Esha.trim() !== "") ? masjid.Esha : "19:00";
      
      console.log(`Processing masjid: ${masjidName}`);
      console.log(`Raw prayer times from API - Fajr: ${masjid.Fajr}, Dhuhr: ${masjid.Dhuhr}, Asr: ${masjid.Asr}, Esha: ${masjid.Esha}`);
      console.log(`Final prayer times - Fajr: ${fajrTime}, Dhuhr: ${dhuhrTime}, Asr: ${asrTime}, Isha: ${eshaTime}`);
      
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
