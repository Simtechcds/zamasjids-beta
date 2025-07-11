
import type { MasjidData } from '@/types/masjidTypes';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 Starting masjid data fetch from API...');
  
  try {
    const allMasjids = await fetchAllMasjidData();
    
    if (allMasjids.length === 0) {
      console.log('⚠️ No data from API, using fallback');
      const fallbackData = getFallbackMasjidData();
      console.log(`📊 Using ${fallbackData.length} fallback masjids`);
      return fallbackData;
    }
    
    console.log(`✅ Successfully loaded ${allMasjids.length} masjids from API/cache`);
    return allMasjids;
  } catch (error) {
    console.error('❌ Error in fetchMasjidData:', error);
    console.log('🔄 Falling back to hardcoded data');
    const fallbackData = getFallbackMasjidData();
    console.log(`📊 Using ${fallbackData.length} fallback masjids`);
    return fallbackData;
  }
};

export { processMasjidData };
