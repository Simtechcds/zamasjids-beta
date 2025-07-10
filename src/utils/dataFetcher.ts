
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
  const areaRegion = masjid["Area / Region"] || "Unknown Area";
  const name = `${areaRegion} Masjid`;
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
    
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const cachedData = localStorage.getItem(cacheKey);
    const cacheTimestamp = localStorage.getItem(`${cacheKey}_timestamp`);
    
    // Use cached data if less than 24 hours old
    if (cachedData && cacheTimestamp) {
      const cacheAge = Date.now() - parseInt(cacheTimestamp);
      if (cacheAge < 24 * 60 * 60 * 1000) { // 24 hours
        console.log(`✅ Using cached masjid data for ${url}`);
        const parsedData = JSON.parse(cachedData);
        return parsedData.map(correctPrayerTimes);
      }
    }
    
    // Try to fetch from public folder first
    const publicUrl = url.startsWith('./') ? url.substring(2) : url;
    const response = await fetch(`/${publicUrl}`);
    
    if (!response.ok) {
      console.log(`❌ Failed to fetch from /${publicUrl}, trying original path...`);
      // Try original path
      const fallbackResponse = await fetch(url);
      if (!fallbackResponse.ok) {
        console.log(`❌ Failed to fetch from ${url} as well`);
        if (cachedData) {
          console.log(`⚠️ Using stale cached data for ${url}`);
          const parsedData = JSON.parse(cachedData);
          return parsedData.map(correctPrayerTimes);
        }
        return [];
      }
      const data: MasjidJsonData = await fallbackResponse.json();
      return processJsonData(data, url);
    }
    
    const data: MasjidJsonData = await response.json();
    return processJsonData(data, url);
  } catch (error) {
    console.error(`❌ Error fetching ${url}:`, error);
    
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
      console.log(`⚠️ Using cached data due to error for ${url}`);
      const parsedData = JSON.parse(cachedData);
      return parsedData.map(correctPrayerTimes);
    }
    
    return [];
  }
};

const processJsonData = (data: MasjidJsonData, url: string): MasjidData[] => {
  console.log(`📊 Processing JSON data from ${url}:`, data);
  
  const currentDateKey = getCurrentDateKey();
  const alternateKeys = getAlternateDateKeys();
  
  let rawMasjids: MasjidData[] = [];
  const keysToTry = [currentDateKey, ...alternateKeys];
  
  console.log(`🔍 Looking for date keys: ${keysToTry.join(', ')}`);
  console.log(`📋 Available keys in data: ${Object.keys(data).join(', ')}`);
  
  // Try to find data for current date
  for (const key of keysToTry) {
    if (data[key] && Array.isArray(data[key]) && data[key].length > 0) {
      rawMasjids = data[key];
      console.log(`✅ Found ${rawMasjids.length} masjids for date key: ${key}`);
      break;
    }
  }
  
  // If no current date data found, use any available date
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
  
  // Cache the data if we found any
  if (rawMasjids.length > 0) {
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    localStorage.setItem(cacheKey, JSON.stringify(rawMasjids));
    localStorage.setItem(`${cacheKey}_timestamp`, Date.now().toString());
    console.log(`💾 Cached ${rawMasjids.length} masjids from ${url}`);
  } else {
    console.log(`⚠️ No masjid data found in ${url}`);
  }
  
  return rawMasjids.map(correctPrayerTimes);
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  const jsonFiles = [
    'zmtLUSAKA25.json',
    'zmtREGIONS25.json'
  ];
  
  const allMasjids: MasjidData[] = [];
  
  for (const fileName of jsonFiles) {
    try {
      console.log(`🔄 Loading ${fileName}...`);
      const masjids = await fetchJsonData(fileName);
      allMasjids.push(...masjids);
      console.log(`✅ Loaded ${masjids.length} masjids from ${fileName}`);
    } catch (error) {
      console.error(`❌ Failed to load ${fileName}:`, error);
    }
  }
  
  console.log(`📊 Total masjids loaded: ${allMasjids.length}`);
  return allMasjids;
};
