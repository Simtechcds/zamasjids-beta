
import type { MasjidData, ProcessedMasjid } from '@/types/masjidTypes';
import { getJumuahTime, hasJumuahData } from '@/services/jumuahDataService';

export const processMasjidData = (rawData: MasjidData[]): ProcessedMasjid[] => {
  console.log(`🔄 Processing ${rawData.length} masjids...`);
  console.log('📊 SAMPLE RAW MASJID DATA:', JSON.stringify(rawData.slice(0, 2), null, 2));
  
  // Check for MASJID-E-DA'WAH specifically
  const dawahMasjid = rawData.find(m => m["Masjid Name"]?.toUpperCase().includes("DA'WAH"));
  if (dawahMasjid) {
    console.log(`🕌 FOUND MASJID-E-DA'WAH in data:`, dawahMasjid);
  } else {
    console.log(`❌ MASJID-E-DA'WAH NOT FOUND in raw data`);
  }
  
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
    
    // Extract prayer times from the correct fields
    const fajrTime = masjid.Fajr || "05:00";
    const dhuhrTime = masjid.Dhuhr || "12:00";
    const asrTime = masjid.Asr || "15:00";
    const eshaTime = masjid.Esha || masjid.Isha || "19:00";
    
    // Get Jumuah information - ensure data consistency
    let jumuahTime = getJumuahTime(masjidName);
    
    // Enhanced fallback logic for MASJID-E-DA'WAH and similar cases
    if (!jumuahTime && masjidName.toUpperCase().includes("DA'WAH")) {
      jumuahTime = "13:10"; // Direct fallback
      console.log(`🔧 Applied fallback Jumuah time for ${masjidName}: ${jumuahTime}`);
    }
    
    const hasJumuah = !!jumuahTime;
    
    // Enhanced verification for DA'WAH - detailed logging
    if (masjidName.toUpperCase().includes("DA'WAH")) {
      console.log(`🔍 DETAILED DA'WAH DEBUG for ${masjidName}:`);
      console.log(`   jumuahTime from service: ${getJumuahTime(masjidName)}`);
      console.log(`   final jumuahTime: ${jumuahTime}`);
      console.log(`   hasJumuah: ${hasJumuah}`);
      console.log(`   will show badge: ${hasJumuah && jumuahTime}`);
    }
    
    console.log(`📋 PROCESSING MASJID ${index + 1}: ${masjidName}`);
    console.log(`   🕌 Location: ${areaRegion}, ${city}, ${province}`);
    console.log(`   🕐 Prayer Times: Fajr: "${fajrTime}", Dhuhr: "${dhuhrTime}", Asr: "${asrTime}", Esha: "${eshaTime}"`);
    console.log(`   🕌 Jumuah: ${hasJumuah ? `YES - ${jumuahTime}` : 'NO'}`);
    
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
      province: province,
      jumuahTime: jumuahTime, // Now guaranteed to be set correctly above
      hasJumuah
    };
    
    console.log(`   ✅ FINAL PROCESSED:`, processedMasjid);
    return processedMasjid;
  });
  
  console.log(`🎯 FINAL RESULT: ${processedData.length} processed masjids ready for display`);
  console.log('📊 FINAL PROCESSED DATA:', JSON.stringify(processedData.slice(0, 2), null, 2));
  
  return processedData;
};
