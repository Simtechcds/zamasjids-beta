
import type { MasjidData, MasjidJsonData } from '@/types/masjidTypes';
import { getCurrentDateKey, getAlternateDateKeys } from './dateUtils';

const validatePrayerTime = (time: string): string => {
  if (!time || time === '00:00' || time === '') {
    return '06:00';
  }
  
  const [hours, minutes] = time.split(':').map(Number);
  
  if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return '06:00';
  }
  
  return time;
};

const correctPrayerTimes = (masjid: MasjidData): MasjidData => {
  const fajr = validatePrayerTime(masjid.Fajr);
  const dhuhr = validatePrayerTime(masjid.Dhuhr);
  const asr = validatePrayerTime(masjid.Asr);
  const esha = validatePrayerTime(masjid.Esha);
  
  // Create proper Name and Area from existing data
  const areaRegion = masjid["Area / Region"] || masjid.Area || "Unknown Area";
  const name = areaRegion.includes('Masjid') ? areaRegion : `${areaRegion} Masjid`;
  const area = areaRegion;
  
  return {
    ...masjid,
    Name: name,
    Area: area,
    Fajr: fajr,
    Dhuhr: dhuhr,
    Asr: asr,
    Esha: esha
  };
};

export const fetchJsonData = async (url: string): Promise<MasjidData[]> => {
  try {
    console.log(`🔄 Fetching masjid data from: ${url}`);
    
    // Simplified URL pattern - focus on what works in production
    const baseUrl = window.location.origin;
    const urlsToTry = [
      `${baseUrl}/${url}`,
      `${baseUrl}/public/${url}`,
      `/${url}`,
      `/public/${url}`,
      url
    ];
    
    let response: Response | null = null;
    let lastError: any = null;
    
    for (const tryUrl of urlsToTry) {
      try {
        console.log(`🌐 Trying URL: ${tryUrl}`);
        const fetchResponse = await fetch(tryUrl, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
          cache: 'no-store'
        });
        
        if (fetchResponse.ok) {
          console.log(`✅ Successfully fetched from: ${tryUrl}`);
          response = fetchResponse;
          break;
        } else {
          console.log(`❌ Failed with status ${fetchResponse.status} from: ${tryUrl}`);
        }
      } catch (error) {
        console.log(`❌ Network error from ${tryUrl}:`, error);
        lastError = error;
        continue;
      }
    }
    
    if (!response || !response.ok) {
      throw new Error(`Failed to fetch from all URLs. Last error: ${lastError}`);
    }
    
    const data: MasjidJsonData = await response.json();
    console.log(`📊 Raw JSON data structure keys:`, Object.keys(data).slice(0, 10));
    
    return processJsonData(data, url);
  } catch (error) {
    console.error(`❌ Error fetching ${url}:`, error);
    return [];
  }
};

const processJsonData = (data: MasjidJsonData, url: string): MasjidData[] => {
  console.log(`📊 Processing JSON data from ${url}`);
  
  const currentDateKey = getCurrentDateKey();
  const alternateKeys = getAlternateDateKeys();
  
  let rawMasjids: MasjidData[] = [];
  const keysToTry = [currentDateKey, ...alternateKeys];
  
  console.log(`🔍 Looking for date keys: ${keysToTry.join(', ')}`);
  console.log(`📋 Available keys in data: ${Object.keys(data).slice(0, 20).join(', ')}`);
  
  // Try to find data for current date first
  for (const key of keysToTry) {
    if (data[key] && Array.isArray(data[key]) && data[key].length > 0) {
      rawMasjids = data[key];
      console.log(`✅ Found ${rawMasjids.length} masjids for date key: ${key}`);
      break;
    }
  }
  
  // If no current date data found, use the first available date with data
  if (rawMasjids.length === 0) {
    const allKeys = Object.keys(data);
    for (const key of allKeys) {
      if (Array.isArray(data[key]) && data[key].length > 0) {
        rawMasjids = data[key];
        console.log(`✅ Using fallback data from key: ${key} (${rawMasjids.length} masjids)`);
        break;
      }
    }
  }
  
  if (rawMasjids.length === 0) {
    console.log(`⚠️ No masjid data found in ${url}`);
    return [];
  }
  
  console.log(`📊 Processing ${rawMasjids.length} masjids from ${url}`);
  const processedMasjids = rawMasjids.map(correctPrayerTimes);
  console.log(`✅ Successfully processed ${processedMasjids.length} masjids`);
  
  return processedMasjids;
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  const jsonFiles = [
    'zmtLUSAKA25.json',
    'zmtREGIONS25.json'
  ];
  
  const allMasjids: MasjidData[] = [];
  
  console.log('🔄 Starting to fetch all masjid data files...');
  
  for (const fileName of jsonFiles) {
    try {
      console.log(`🔄 Loading ${fileName}...`);
      const masjids = await fetchJsonData(fileName);
      
      if (masjids.length > 0) {
        allMasjids.push(...masjids);
        console.log(`✅ Loaded ${masjids.length} masjids from ${fileName}`);
      } else {
        console.log(`⚠️ No data loaded from ${fileName}`);
      }
    } catch (error) {
      console.error(`❌ Failed to load ${fileName}:`, error);
    }
  }
  
  console.log(`📊 Total masjids loaded: ${allMasjids.length}`);
  
  if (allMasjids.length === 0) {
    console.error('❌ No masjid data loaded from any source!');
  }
  
  return allMasjids;
};
