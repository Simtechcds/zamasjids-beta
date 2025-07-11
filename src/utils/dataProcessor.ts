
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log(`🔄 Processing ${rawData.length} masjids...`);
  console.log('📊 FULL RAW DATA DUMP:', JSON.stringify(rawData, null, 2));
  
  // Let's see what fields are actually in your API data
  if (rawData.length > 0) {
    console.log('🔍 AVAILABLE FIELDS IN FIRST RECORD:', Object.keys(rawData[0]));
    console.log('🔍 SAMPLE RECORD VALUES:', rawData[0]);
  }
  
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
    
    // DEBUG: Let's see all possible time field names in your data
    console.log(`🔍 MASJID ${index + 1} (${masjidName}) ALL FIELDS:`, Object.keys(masjid));
    console.log(`🔍 MASJID ${index + 1} FULL DATA:`, masjid);
    
    // Try different possible field names for prayer times
    const fajrTime = masjid.Fajr || masjid["Fajr"] || masjid.fajr || "05:00";
    const dhuhrTime = masjid.Dhuhr || masjid["Dhuhr"] || masjid.dhuhr || "12:00";
    const asrTime = masjid.Asr || masjid["Asr"] || masjid.asr || "15:00";
    const eshaTime = masjid.Esha || masjid["Esha"] || masjid.Isha || masjid["Isha"] || masjid.isha || "19:00";
    
    console.log(`📋 EXTRACTED TIMES for ${masjidName}:`);
    console.log(`   Fajr: "${fajrTime}" (from field: ${masjid.Fajr ? 'Fajr' : 'default'})`);
    console.log(`   Dhuhr: "${dhuhrTime}" (from field: ${masjid.Dhuhr ? 'Dhuhr' : 'default'})`);
    console.log(`   Asr: "${asrTime}" (from field: ${masjid.Asr ? 'Asr' : 'default'})`);
    console.log(`   Esha: "${eshaTime}" (from field: ${masjid.Esha || masjid.Isha ? 'Esha/Isha' : 'default'})`);
    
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
  console.log('📊 FINAL PROCESSED DATA:', JSON.stringify(processedData, null, 2));
  
  return processedData;
};
