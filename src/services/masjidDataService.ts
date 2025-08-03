
import type { MasjidData } from '@/types/masjidTypes';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

const mergeMasjidData = (apiData: MasjidData[], fallbackData: MasjidData[]): MasjidData[] => {
  console.log(`🔄 Merging ${apiData.length} API masjids with ${fallbackData.length} fallback masjids...`);
  
  const merged = [...apiData];
  const apiNames = new Set(apiData.map(m => m["Masjid Name"]?.toUpperCase().trim()));
  
  // Add fallback masjids that don't exist in API data
  fallbackData.forEach(fallbackMasjid => {
    const fallbackName = fallbackMasjid["Masjid Name"]?.toUpperCase().trim();
    if (fallbackName && !apiNames.has(fallbackName)) {
      console.log(`📝 Adding fallback-only masjid: ${fallbackMasjid["Masjid Name"]}`);
      merged.push(fallbackMasjid);
    } else if (fallbackName && apiNames.has(fallbackName)) {
      console.log(`⚠️ Skipping duplicate masjid: ${fallbackMasjid["Masjid Name"]}`);
    }
  });
  
  console.log(`✅ Merged result: ${merged.length} total masjids`);
  return merged;
};

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 Fetching masjid data...');
  
  try {
    const apiData = await fetchAllMasjidData();
    const fallbackData = getFallbackMasjidData();
    
    // Always merge API data with fallback data to ensure complete coverage
    const mergedData = mergeMasjidData(apiData, fallbackData);
    
    console.log(`✅ Successfully loaded ${mergedData.length} masjids (API + fallback)`);
    return mergedData;
  } catch (error) {
    console.error('❌ Error fetching masjid data:', error);
    console.log('🔄 Using fallback data only');
    return getFallbackMasjidData();
  }
};

export { processMasjidData };
