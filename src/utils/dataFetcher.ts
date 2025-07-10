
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
    
    // Check browser cache first
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const cachedData = localStorage.getItem(cacheKey);
    const cacheTimestamp = localStorage.getItem(`${cacheKey}_timestamp`);
    
    // If cached data exists and is less than 1 hour old, use it
    if (cachedData && cacheTimestamp) {
      const cacheAge = Date.now() - parseInt(cacheTimestamp);
      if (cacheAge < 60 * 60 * 1000) { // 1 hour
        console.log(`✅ Using cached data for ${url}`);
        const parsedData = JSON.parse(cachedData);
        return parsedData.map(correctPrayerTimes);
      }
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      console.log(`❌ Failed to fetch ${url}, status: ${response.status}`);
      // Try to return cached data even if expired
      if (cachedData) {
        console.log(`🔄 Using expired cached data for ${url}`);
        const parsedData = JSON.parse(cachedData);
        return parsedData.map(correctPrayerTimes);
      }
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
    
    // Cache the data in browser
    if (rawMasjids.length > 0) {
      localStorage.setItem(cacheKey, JSON.stringify(rawMasjids));
      localStorage.setItem(`${cacheKey}_timestamp`, Date.now().toString());
      console.log(`💾 Cached ${rawMasjids.length} masjids for ${url}`);
    }
    
    const correctedMasjids = rawMasjids.map(correctPrayerTimes);
    console.log(`🎯 Successfully processed ${correctedMasjids.length} masjids from ${url}`);
    
    return correctedMasjids;
  } catch (error) {
    console.error(`💥 Error fetching ${url}:`, error);
    
    // Try to return cached data on error
    const cacheKey = `masjid_data_${url.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
      console.log(`🔄 Using cached data due to error for ${url}`);
      const parsedData = JSON.parse(cachedData);
      return parsedData.map(correctPrayerTimes);
    }
    
    return [];
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 === FETCHING ALL MASJID DATA FROM JSON FOLDER ===');
  
  // Clear old cache first
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('masjid_data_')) {
      localStorage.removeItem(key);
      localStorage.removeItem(key + '_timestamp');
    }
  });
  
  // Individual masjid JSON files from /json/ folder
  const jsonFiles = [
    'BUSTAANUL HIDAYAH.json',
    'CHIPATA JAME MASJID.json', 
    'CUMBRIA MASJID.json',
    'JAAME MASJID.json',
    'KABWE MASJID.json',
    'KAFUE MASJID.json',
    'KATETE MASJID.json',
    'KHADEEJATUL KUBRA.json',
    'LIVINGSTONE MASJID.json',
    'LUNDAZI JAME MASJID.json',
    'MASJID AL IHSAN.json',
    'MASJID BARAKAH.json',
    'MASJID TAWHEED.json',
    'MASJID-E-BILAL.json',
    'MASJID-E-DA\'WAH.json',
    'MASJID-E-LUQMAN.json',
    'MASJID-E-NOOR.json',
    'MASJID-E-UMAR.json',
    'MASJID-UL-BUSHRA.json'
  ];
  
  // Create full paths - public folder is served from root
  const filePaths = jsonFiles.map(filename => `/json/${filename}`);
  
  console.log('📁 Loading from files:', filePaths);
  
  // Load files one by one to catch errors
  const allMasjids: MasjidData[] = [];
  
  for (const path of filePaths) {
    try {
      const masjids = await fetchJsonData(path);
      allMasjids.push(...masjids);
      console.log(`✅ Loaded ${masjids.length} masjids from ${path}`);
    } catch (error) {
      console.error(`❌ Failed to load ${path}:`, error);
    }
  }
  
  console.log(`🎯 === TOTAL MASJIDS FROM JSON FOLDER: ${allMasjids.length} ===`);
  console.log('📋 Masjid names:', allMasjids.map(m => m.Name || m["Area / Region"]));
  
  return allMasjids;
};
