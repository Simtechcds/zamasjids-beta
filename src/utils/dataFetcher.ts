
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
    console.log(`🔄 Fetching data from: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      console.log(`❌ Failed to fetch ${url}, status: ${response.status} - Using fallback data`);
      return [];
    }
    
    const data: MasjidJsonData = await response.json();
    const currentDateKey = getCurrentDateKey();
    const alternateKeys = getAlternateDateKeys();
    
    console.log(`📅 Available date keys in ${url}:`, Object.keys(data));
    
    let rawMasjids: MasjidData[] = [];
    const keysToTry = [currentDateKey, ...alternateKeys];
    
    for (const key of keysToTry) {
      if (data[key] && Array.isArray(data[key]) && data[key].length > 0) {
        rawMasjids = data[key];
        console.log(`✅ Found data using key: "${key}" - ${rawMasjids.length} masjids`);
        break;
      }
    }
    
    if (rawMasjids.length === 0) {
      const firstKey = Object.keys(data)[0];
      if (firstKey && Array.isArray(data[firstKey])) {
        rawMasjids = data[firstKey];
        console.log(`🔄 Using fallback key: "${firstKey}" - ${rawMasjids.length} masjids`);
      }
    }
    
    const correctedMasjids = rawMasjids.map(correctPrayerTimes);
    console.log(`🎯 Successfully processed ${correctedMasjids.length} masjids from ${url}`);
    
    return correctedMasjids;
  } catch (error) {
    console.error(`💥 Error fetching ${url}:`, error);
    return [];
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 === FETCHING ALL MASJID DATA ===');
  
  const filePaths = [
    '/zmtLUSAKA25.json',
    '/zmtREGIONS25.json'
  ];
  
  const promises = filePaths.map(path => fetchJsonData(path));
  const results = await Promise.all(promises);
  
  const allMasjids = results.flat();
  
  // If no data from files, return empty array (fallback will be used)
  if (allMasjids.length === 0) {
    console.log('⚠️ No data from JSON files, will use fallback data');
  }
  
  console.log(`🎯 === TOTAL MASJIDS: ${allMasjids.length} ===`);
  
  return allMasjids;
};
