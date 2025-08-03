
import type { MasjidData } from '@/types/masjidTypes';

const API_URL = 'https://script.googleusercontent.com/macros/echo?user_content_key=AehSKLjMnIuYtFEndO5vZAq7fG7VgQVHB-1QoLTIAVtknOin52Ymtap-dNUq9hU54rbZsIJwaWjAEshmTn_ItM4Z9WyRjeSbKmGB7Zow2jQTVhxgro_91ZRioXNC7KJqbl9Xf3GEfRvzxoA1qlSnsNU8dzP9RjUF3Z-NEFwgF7PhHUrTS9d_savXciQlOfKUjHDI7hcfhYNQv7qsL6c1SWrrqbMayC6jd8UgLT0nexawkiPXxkv921izOn1NqFoldC_PAUE6ZZIkuXkEiV8AkZv-pWeS1GKPqA&lib=MDmvRHwMQ6DaHSnYOzm5osSneZtqWYxrW';
const CACHE_KEY = 'masjid_data_cache';
const CACHE_TIMESTAMP_KEY = 'masjid_data_timestamp';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

const getCachedData = (): { data: MasjidData[] | null; isExpired: boolean } => {
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    const timestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    
    if (!cachedData || !timestamp) {
      console.log('📦 No cached masjid data found');
      return { data: null, isExpired: true };
    }
    
    const cacheAge = Date.now() - parseInt(timestamp);
    const isExpired = cacheAge > CACHE_DURATION;
    const parsedData = JSON.parse(cachedData);
    
    if (isExpired) {
      console.log('📦 Cached masjid data expired, will fetch fresh data');
    } else {
      console.log(`📦 Using cached data (${parsedData.length} masjids)`);
    }
    
    return { data: parsedData, isExpired };
  } catch (error) {
    console.error('❌ Error reading cached data:', error);
    return { data: null, isExpired: true };
  }
};

const setCachedData = (data: MasjidData[]): void => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
    console.log(`💾 Cached ${data.length} masjids`);
  } catch (error) {
    console.error('❌ Error caching data:', error);
  }
};

export const fetchMasjidDataFromAPI = async (): Promise<MasjidData[]> => {
  try {
    console.log('🔄 Fetching masjid data from API...');
    console.log('🌐 API URL:', API_URL);
    
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}: ${response.statusText}`);
    }
    
    const responseData = await response.json();
    console.log('📊 Raw API response received:', responseData);
    
    // Extract the zmJSON array from the API response
    const masjidArray = responseData.zmJSON;
    
    if (!Array.isArray(masjidArray)) {
      console.error('❌ zmJSON is not an array:', typeof masjidArray);
      throw new Error('Invalid API response - zmJSON is not an array');
    }
    
    if (masjidArray.length === 0) {
      throw new Error('API returned empty zmJSON array');
    }
    
    console.log(`📊 Extracted ${masjidArray.length} masjids from zmJSON array`);
    console.log('📊 Sample masjid data:', masjidArray.slice(0, 2));
    
    // Filter out invalid entries
    const processedMasjids = masjidArray.filter((masjid: any) => {
      const masjidName = masjid["Masjid Name"];
      const hasValidName = masjidName && 
                         masjidName.toString().trim() !== '' && 
                         masjidName.toString().toLowerCase() !== 'unknown' &&
                         masjidName.toString().toLowerCase() !== 'n/a' &&
                         masjidName.toString().trim().length > 0;
      
      return hasValidName;
    });
    
    console.log(`✅ Processed ${processedMasjids.length} valid masjids from ${masjidArray.length} total entries`);
    
    // Cache the processed data
    setCachedData(processedMasjids);
    
    return processedMasjids;
  } catch (error) {
    console.error('❌ Error fetching from API:', error);
    throw error;
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 Starting masjid data fetch...');
  
  // First check cache
  const { data: cachedData, isExpired } = getCachedData();
  
  if (cachedData && !isExpired) {
    console.log('📦 Using fresh cached data');
    return cachedData;
  }
  
  try {
    const freshData = await fetchMasjidDataFromAPI();
    console.log(`✅ SUCCESS: Fetched ${freshData.length} masjids from API`);
    return freshData;
  } catch (error) {
    console.error('❌ API fetch failed:', error);
    
    // Try cached data as fallback (even if expired)
    if (cachedData) {
      console.log('⚠️ Using expired cached data as fallback due to API failure');
      return cachedData;
    }
    
    throw new Error('No masjid data available - API failed and no cache found');
  }
};
