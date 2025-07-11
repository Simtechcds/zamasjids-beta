
import type { MasjidData } from '@/types/masjidTypes';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 Fetching masjid data...');
  
  try {
    const masjidData = await fetchAllMasjidData();
    
    if (masjidData.length === 0) {
      console.log('⚠️ No data from API, using fallback');
      return getFallbackMasjidData();
    }
    
    console.log(`✅ Successfully loaded ${masjidData.length} masjids`);
    return masjidData;
  } catch (error) {
    console.error('❌ Error fetching masjid data:', error);
    console.log('🔄 Using fallback data');
    return getFallbackMasjidData();
  }
};

export { processMasjidData };
