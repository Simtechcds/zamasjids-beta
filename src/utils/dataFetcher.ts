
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
  const esha = validatePrayerTime(masjid.Esha || masjid.Isha);
  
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
    console.log(`🔄 Fetching fresh masjid data from: ${url}`);
    
    // Clear any existing cache for fresh data
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    localStorage.removeItem(cacheKey);
    localStorage.removeItem(`${cacheKey}_timestamp`);
    
    // Try to fetch from public folder first
    const publicUrl = url.startsWith('./') ? url.substring(2) : url;
    let response;
    
    try {
      response = await fetch(`/${publicUrl}?v=${Date.now()}`);
    } catch (error) {
      console.log(`❌ Failed to fetch from /${publicUrl}, trying original path...`);
      response = await fetch(`${url}?v=${Date.now()}`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: MasjidJsonData = await response.json();
    console.log(`📊 Raw JSON data structure:`, Object.keys(data));
    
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
  console.log(`📋 Available keys in data: ${Object.keys(data).join(', ')}`);
  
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
  
  if (rawMasjids.length > 0) {
    // Cache the fresh data
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    localStorage.setItem(cacheKey, JSON.stringify(rawMasjids));
    localStorage.setItem(`${cacheKey}_timestamp`, Date.now().toString());
    console.log(`💾 Fresh cached ${rawMasjids.length} masjids from ${url}`);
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
  
  // Clear all existing masjid cache for fresh start
  const cacheKeys = Object.keys(localStorage).filter(key => key.startsWith('masjid_data_'));
  cacheKeys.forEach(key => {
    localStorage.removeItem(key);
    localStorage.removeItem(`${key}_timestamp`);
  });
  
  console.log('🧹 Cleared all masjid cache for fresh data load');
  
  for (const fileName of jsonFiles) {
    try {
      console.log(`🔄 Loading fresh ${fileName}...`);
      const masjids = await fetchJsonData(fileName);
      allMasjids.push(...masjids);
      console.log(`✅ Loaded ${masjids.length} masjids from ${fileName}`);
    } catch (error) {
      console.error(`❌ Failed to load ${fileName}:`, error);
    }
  }
  
  console.log(`📊 Total masjids loaded fresh: ${allMasjids.length}`);
  return allMasjids;
};
