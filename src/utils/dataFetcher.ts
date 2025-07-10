
import type { MasjidData, MasjidJsonData } from '@/types/masjidTypes';
import { getCurrentDateKey, getAlternateDateKeys } from './dateUtils';

const validatePrayerTime = (time: string): string => {
  if (!time || time === '00:00' || time === '') {
    return '06:00'; // Default fallback time
  }
  
  const [hours, minutes] = time.split(':').map(Number);
  
  // Basic validation for realistic prayer times
  if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return '06:00'; // Default fallback
  }
  
  return time;
};

const correctPrayerTimes = (masjid: MasjidData): MasjidData => {
  // Validate and correct prayer times
  const fajr = validatePrayerTime(masjid.Fajr);
  const dhuhr = validatePrayerTime(masjid.Dhuhr);
  const asr = validatePrayerTime(masjid.Asr);
  const esha = validatePrayerTime(masjid.Esha);
  
  return {
    ...masjid,
    Fajr: fajr,
    Dhuhr: dhuhr,
    Asr: asr,
    Esha: esha
  };
};

export const fetchJsonData = async (url: string): Promise<MasjidData[]> => {
  try {
    console.log(`Attempting to fetch data from: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      console.log(`Failed to fetch ${url}, status: ${response.status} - ${response.statusText}`);
      return [];
    }
    
    const text = await response.text();
    console.log(`Raw response from ${url}:`, text.substring(0, 200) + '...');
    
    const data: MasjidJsonData = JSON.parse(text);
    const currentDateKey = getCurrentDateKey();
    const alternateKeys = getAlternateDateKeys();
    
    console.log(`Available date keys in ${url}:`, Object.keys(data));
    console.log(`Trying date keys:`, [currentDateKey, ...alternateKeys]);
    
    // Try current date key first, then alternatives
    let rawMasjids: MasjidData[] = [];
    const keysToTry = [currentDateKey, ...alternateKeys];
    
    for (const key of keysToTry) {
      if (data[key] && data[key].length > 0) {
        rawMasjids = data[key];
        console.log(`✓ Found data using key: "${key}" - ${rawMasjids.length} masjids`);
        break;
      }
    }
    
    if (rawMasjids.length === 0) {
      console.log(`No data found for any date key in ${url}`);
      return [];
    }
    
    const correctedMasjids = rawMasjids.map(correctPrayerTimes);
    
    console.log(`Successfully processed ${correctedMasjids.length} masjids from ${url}`);
    if (correctedMasjids.length > 0) {
      console.log(`Sample masjid data from ${url}:`, correctedMasjids[0]);
    }
    
    return correctedMasjids;
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    return [];
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  const currentDateKey = getCurrentDateKey();
  console.log('=== FETCHING MASJID DATA ===');
  console.log('Current date key:', currentDateKey);
  
  // Try different possible file paths
  const possiblePaths = [
    '/zmtLUSAKA25.json',
    '/zmtREGIONS25.json',
    './zmtLUSAKA25.json',
    './zmtREGIONS25.json',
    'zmtLUSAKA25.json',
    'zmtREGIONS25.json'
  ];
  
  let lusakaMasjids: MasjidData[] = [];
  let regionsMasjids: MasjidData[] = [];
  
  // Try to fetch Lusaka data from multiple possible paths
  for (const path of possiblePaths) {
    if (path.includes('LUSAKA') && lusakaMasjids.length === 0) {
      lusakaMasjids = await fetchJsonData(path);
      if (lusakaMasjids.length > 0) {
        console.log(`✓ Successfully loaded Lusaka data from: ${path}`);
        break;
      }
    }
  }
  
  // Try to fetch Regions data from multiple possible paths
  for (const path of possiblePaths) {
    if (path.includes('REGIONS') && regionsMasjids.length === 0) {
      regionsMasjids = await fetchJsonData(path);
      if (regionsMasjids.length > 0) {
        console.log(`✓ Successfully loaded Regions data from: ${path}`);
        break;
      }
    }
  }
  
  console.log(`Final counts - Lusaka: ${lusakaMasjids.length}, Regions: ${regionsMasjids.length}`);
  
  // Combine all masjids from both files
  const allMasjids = [...lusakaMasjids, ...regionsMasjids];
  console.log(`=== TOTAL MASJIDS FOUND: ${allMasjids.length} ===`);
  
  if (allMasjids.length > 0) {
    console.log('Sample combined masjid:', allMasjids[0]);
  }
  
  return allMasjids;
};
