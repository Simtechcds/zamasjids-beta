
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
    console.log(`🔄 Attempting to fetch data from: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      console.log(`❌ Failed to fetch ${url}, status: ${response.status} - ${response.statusText}`);
      return [];
    }
    
    const text = await response.text();
    console.log(`📄 Raw response from ${url}:`, text.substring(0, 500) + '...');
    
    const data: MasjidJsonData = JSON.parse(text);
    const currentDateKey = getCurrentDateKey();
    const alternateKeys = getAlternateDateKeys();
    
    console.log(`📅 Available date keys in ${url}:`, Object.keys(data));
    console.log(`🔍 Trying date keys:`, [currentDateKey, ...alternateKeys]);
    
    // Try current date key first, then alternatives
    let rawMasjids: MasjidData[] = [];
    const keysToTry = [currentDateKey, ...alternateKeys];
    
    for (const key of keysToTry) {
      if (data[key] && Array.isArray(data[key]) && data[key].length > 0) {
        rawMasjids = data[key];
        console.log(`✅ Found data using key: "${key}" - ${rawMasjids.length} masjids from ${url}`);
        break;
      }
    }
    
    if (rawMasjids.length === 0) {
      console.log(`⚠️ No data found for any date key in ${url}`);
      console.log(`Available keys:`, Object.keys(data));
      
      // Try to use the first available date key as fallback
      const firstKey = Object.keys(data)[0];
      if (firstKey && Array.isArray(data[firstKey])) {
        rawMasjids = data[firstKey];
        console.log(`🔄 Using fallback key: "${firstKey}" - ${rawMasjids.length} masjids`);
      }
    }
    
    if (rawMasjids.length === 0) {
      console.log(`⚠️ Still no data found in ${url}`);
      return [];
    }
    
    const correctedMasjids = rawMasjids.map(correctPrayerTimes);
    
    console.log(`🎯 Successfully processed ${correctedMasjids.length} masjids from ${url}`);
    if (correctedMasjids.length > 0) {
      console.log(`📊 Sample masjid data from ${url}:`, {
        Name: correctedMasjids[0].Name || correctedMasjids[0]["Area / Region"],
        Area: correctedMasjids[0].Area || correctedMasjids[0]["Area / Region"],
        City: correctedMasjids[0].City,
        Province: correctedMasjids[0].Province,
        Fajr: correctedMasjids[0].Fajr,
        Dhuhr: correctedMasjids[0].Dhuhr,
        Asr: correctedMasjids[0].Asr,
        Esha: correctedMasjids[0].Esha
      });
    }
    
    return correctedMasjids;
  } catch (error) {
    console.error(`💥 Error fetching ${url}:`, error);
    return [];
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  const currentDateKey = getCurrentDateKey();
  console.log('🚀 === FETCHING ALL MASJID DATA ===');
  console.log('📅 Current date key:', currentDateKey);
  
  // Define multiple possible file paths
  const filePaths = [
    '/zmtLUSAKA25.json',
    '/zmtREGIONS25.json',
    'zmtLUSAKA25.json',
    'zmtREGIONS25.json',
    './zmtLUSAKA25.json',
    './zmtREGIONS25.json'
  ];
  
  console.log('📂 Will attempt to fetch from paths:', filePaths);
  
  // Try to fetch from multiple possible paths
  const lusakaPromises = filePaths.slice(0, 3).map(path => fetchJsonData(path));
  const regionsPromises = filePaths.slice(0, 3).map(path => fetchJsonData(path.replace('LUSAKA', 'REGIONS')));
  
  const lusakaResults = await Promise.all(lusakaPromises);
  const regionsResults = await Promise.all(regionsPromises);
  
  // Get the first successful result for each
  const lusakaMasjids = lusakaResults.find(result => result.length > 0) || [];
  const regionsMasjids = regionsResults.find(result => result.length > 0) || [];
  
  console.log(`📊 Final counts - Lusaka: ${lusakaMasjids.length}, Regions: ${regionsMasjids.length}`);
  
  // Combine all masjids from both files
  const allMasjids = [...lusakaMasjids, ...regionsMasjids];
  console.log(`🎯 === TOTAL MASJIDS COMBINED: ${allMasjids.length} ===`);
  
  if (allMasjids.length > 0) {
    console.log('✅ Sample combined masjid:', {
      Name: allMasjids[0].Name || allMasjids[0]["Area / Region"],
      Area: allMasjids[0].Area || allMasjids[0]["Area / Region"], 
      City: allMasjids[0].City,
      Province: allMasjids[0].Province
    });
    
    // Show distribution by source
    const lusakaCount = lusakaMasjids.length;
    const regionsCount = regionsMasjids.length;
    console.log(`📈 Distribution: Lusaka (${lusakaCount}), Regions (${regionsCount})`);
  } else {
    console.log('⚠️ No masjid data found from either source');
  }
  
  return allMasjids;
};
