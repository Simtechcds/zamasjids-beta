
import type { MasjidData } from '@/types/masjidTypes';

const API_URL = 'https://script.google.com/macros/s/AKfycbzHADXziTP-IILpzOjLotFIUGO2ItZBdK2GMgmLylfIfwXmLxOtpaXvd3gwuKCS_vkC/exec';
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
      console.log('📦 Cached masjid data expired, will try to refresh');
    } else {
      console.log(`📦 Using fresh cached data (${parsedData.length} masjids)`);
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
    console.log(`💾 Cached ${data.length} masjids for 24h offline use`);
  } catch (error) {
    console.error('❌ Error caching data:', error);
  }
};

export const fetchMasjidDataFromAPI = async (): Promise<MasjidData[]> => {
  try {
    console.log('🔄 Fetching FRESH masjid data from API...');
    console.log('🌐 API URL:', API_URL);
    
    // Add timestamp to bypass any potential caching
    const timestamp = Date.now();
    const urlWithTimestamp = `${API_URL}?t=${timestamp}`;
    
    const response = await fetch(urlWithTimestamp, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      },
      cache: 'no-store'
    });
    
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // DETAILED LOGGING - Let's see exactly what we're getting
    console.log('📊 RAW API RESPONSE RECEIVED:');
    console.log('📊 Response type:', typeof data);
    console.log('📊 Is array:', Array.isArray(data));
    console.log('📊 Total entries from API:', Array.isArray(data) ? data.length : 'Not an array');
    console.log('📊 FULL RAW DATA DUMP:', JSON.stringify(data, null, 2));
    
    // Log each entry individually to see what's causing issues
    if (Array.isArray(data)) {
      console.log('📋 INDIVIDUAL ENTRY ANALYSIS:');
      data.forEach((entry, index) => {
        console.log(`📋 Entry ${index + 1}:`, {
          'Masjid Name': entry['Masjid Name'],
          'Has Name': !!(entry['Masjid Name'] && entry['Masjid Name'].toString().trim()),
          'Name Length': entry['Masjid Name'] ? entry['Masjid Name'].toString().length : 0,
          'Area/Region': entry['Area / Region'],
          'City': entry['City '] || entry.City,
          'Province': entry.Province,
          'All Keys': Object.keys(entry)
        });
      });
    }
    
    if (!Array.isArray(data)) {
      console.error('❌ API response is not an array:', typeof data);
      throw new Error('Invalid API response - expected array');
    }
    
    if (data.length === 0) {
      throw new Error('API returned empty array');
    }
    
    // Let's be more permissive with filtering and see what we get
    const processedMasjids = data.filter((masjid: any, index: number) => {
      const masjidName = masjid["Masjid Name"];
      const hasValidName = masjidName && 
                         masjidName.toString().trim() !== '' && 
                         masjidName.toString().toLowerCase() !== 'unknown' &&
                         masjidName.toString().toLowerCase() !== 'n/a' &&
                         masjidName.toString().trim().length > 0;
      
      if (!hasValidName) {
        console.log(`🚫 FILTERING OUT Entry ${index + 1}:`, {
          'Raw Entry': masjid,
          'Masjid Name Value': masjidName,
          'Name Type': typeof masjidName,
          'Name String': String(masjidName),
          'Reason': 'Invalid or empty masjid name'
        });
      } else {
        console.log(`✅ KEEPING Entry ${index + 1}: ${masjidName}`);
      }
      
      return hasValidName;
    });
    
    console.log(`🎯 FILTERING RESULT: ${processedMasjids.length} valid masjids from ${data.length} total API entries`);
    console.log('📊 Final processed entries:', processedMasjids.map(m => m['Masjid Name']));
    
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
  
  try {
    console.log('🔄 Attempting fresh API call...');
    const freshData = await fetchMasjidDataFromAPI();
    console.log(`✅ SUCCESS: Fetched ${freshData.length} masjids from API`);
    return freshData;
  } catch (error) {
    console.error('❌ API fetch failed:', error);
    
    // Try cached data as fallback
    const { data: cachedData } = getCachedData();
    if (cachedData) {
      console.log('⚠️ Using cached data as fallback due to API failure');
      return cachedData;
    }
    
    throw new Error('No masjid data available - API failed and no cache found');
  }
};
