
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
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const cachedData = localStorage.getItem(cacheKey);
    const cacheTimestamp = localStorage.getItem(`${cacheKey}_timestamp`);
    
    // Use cached data if less than 24 hours old
    if (cachedData && cacheTimestamp) {
      const cacheAge = Date.now() - parseInt(cacheTimestamp);
      if (cacheAge < 24 * 60 * 60 * 1000) { // 24 hours
        const parsedData = JSON.parse(cachedData);
        return parsedData.map(correctPrayerTimes);
      }
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      if (cachedData) {
        const parsedData = JSON.parse(cachedData);
        return parsedData.map(correctPrayerTimes);
      }
      return [];
    }
    
    const data: MasjidJsonData = await response.json();
    const currentDateKey = getCurrentDateKey();
    const alternateKeys = getAlternateDateKeys();
    
    let rawMasjids: MasjidData[] = [];
    const keysToTry = [currentDateKey, ...alternateKeys];
    
    // Try to find data for current date
    for (const key of keysToTry) {
      if (data[key] && Array.isArray(data[key]) && data[key].length > 0) {
        rawMasjids = data[key];
        break;
      }
    }
    
    // If no current date data found, use any available date
    if (rawMasjids.length === 0) {
      const allKeys = Object.keys(data);
      for (const key of allKeys) {
        if (Array.isArray(data[key]) && data[key].length > 0) {
          rawMasjids = data[key];
          break;
        }
      }
    }
    
    // Cache the data
    if (rawMasjids.length > 0) {
      localStorage.setItem(cacheKey, JSON.stringify(rawMasjids));
      localStorage.setItem(`${cacheKey}_timestamp`, Date.now().toString());
    }
    
    return rawMasjids.map(correctPrayerTimes);
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
      const parsedData = JSON.parse(cachedData);
      return parsedData.map(correctPrayerTimes);
    }
    
    return [];
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  const jsonFiles = [
    './zmtLUSAKA25.json',
    './zmtREGIONS25.json'
  ];
  
  const allMasjids: MasjidData[] = [];
  
  for (const fileName of jsonFiles) {
    try {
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
