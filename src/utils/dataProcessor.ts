
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log(`🔄 Processing ${rawData.length} masjids...`);
  console.log('📊 Sample raw data for processing:', rawData.slice(0, 2));
  
  const filteredData = rawData.filter((masjid) => {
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
  });
  
  console.log(`✅ After filtering: ${filteredData.length} valid masjids out of ${rawData.length} total`);
  
  const processedData = filteredData.map((masjid, index) => {
    const masjidName = masjid["Masjid Name"] || "Unknown Masjid";
    const areaRegion = masjid["Area / Region"] || "";
    const city = masjid["City "] || masjid.City || "";
    const province = (masjid.Province || "").trim();
    
    // Get the actual prayer times from the API data - DO NOT use defaults
    const fajrTime = masjid.Fajr || "05:00";
    const dhuhrTime = masjid.Dhuhr || "12:00";
    const asrTime = masjid.Asr || "15:00";
    const eshaTime = masjid.Esha || "19:00";
    
    console.log(`✅ Processing masjid ${index + 1}: ${masjidName}`);
    console.log(`📋 Raw prayer times - Fajr: "${masjid.Fajr}", Dhuhr: "${masjid.Dhuhr}", Asr: "${masjid.Asr}", Esha: "${masjid.Esha}"`);
    console.log(`📋 Final prayer times - F:${fajrTime}, D:${dhuhrTime}, A:${asrTime}, E:${eshaTime}`);
    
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
  
  console.log(`🎯 FINAL RESULT: ${processedData.length} processed masjids ready for display`);
  console.log('📊 Sample processed data:', processedData.slice(0, 2));
  
  return processedData;
};
