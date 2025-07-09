interface MasjidData {
  Masjid: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Esha: string;
  "Area / Region": string;
  City: string;
  Province: string;
}

interface MasjidJsonData {
  [date: string]: MasjidData[];
}

// Cache for masjid data
let cachedMasjidData: MasjidData[] | null = null;
let cacheTimestamp: number | null = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const getCurrentDateKey = (): string => {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString('en-US', { month: 'long' });
  return `${day} ${month.toUpperCase()}`;
};

// Helper function to validate and fix prayer times
const validateAndFixPrayerTimes = (masjid: any) => {
  console.log(`Validating prayer times for ${masjid.Masjid}:`, {
    Fajr: masjid.Fajr,
    Dhuhr: masjid.Dhuhr,
    Asr: masjid.Asr,
    Esha: masjid.Esha
  });

  // Convert times to minutes for comparison
  const timeToMinutes = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const fajrMins = timeToMinutes(masjid.Fajr);
  const dhuhrMins = timeToMinutes(masjid.Dhuhr);
  const asrMins = timeToMinutes(masjid.Asr);
  const eshaMins = timeToMinutes(masjid.Esha);

  // Check if times are in logical order (Fajr < Dhuhr < Asr < Esha)
  // But handle cases where Esha might be in 12-hour format or misplaced
  
  let correctedTimes = {
    fajr: masjid.Fajr,
    dhuhr: masjid.Dhuhr,
    asr: masjid.Asr,
    isha: masjid.Esha
  };

  // Fix obvious data errors where Esha appears to be in wrong position
  // If Esha time is between 12:00-17:00, it's likely misplaced Dhuhr
  if (eshaMins >= 720 && eshaMins <= 1020) { // 12:00 to 17:00
    console.log(`Fixing ${masjid.Masjid}: Esha time ${masjid.Esha} appears to be Dhuhr, swapping...`);
    correctedTimes.dhuhr = masjid.Esha;
    // Use a reasonable Isha time (around 7:30 PM)
    correctedTimes.isha = "19:30";
  }

  // If Dhuhr is after 16:00, it's likely Asr
  if (dhuhrMins > 960) { // after 16:00
    console.log(`Fixing ${masjid.Masjid}: Dhuhr time ${masjid.Dhuhr} appears to be Asr, correcting...`);
    correctedTimes.asr = masjid.Dhuhr;
    correctedTimes.dhuhr = "13:00"; // Use reasonable Dhuhr time
  }

  // If Asr is after 19:00, it's likely Isha
  if (asrMins > 1140) { // after 19:00
    console.log(`Fixing ${masjid.Masjid}: Asr time ${masjid.Asr} appears to be Isha, correcting...`);
    correctedTimes.isha = masjid.Asr;
    correctedTimes.asr = "16:45"; // Use reasonable Asr time
  }

  console.log(`Final corrected times for ${masjid.Masjid}:`, correctedTimes);
  return correctedTimes;
};

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  // Check cache first
  const now = Date.now();
  if (cachedMasjidData && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
    console.log('Returning cached masjid data:', cachedMasjidData.length, 'masjids');
    return cachedMasjidData;
  }

  try {
    const currentDateKey = getCurrentDateKey();
    console.log('Fetching fresh masjid data for date:', currentDateKey);
    
    let lusakaMasjids: MasjidData[] = [];
    let regionsMasjids: MasjidData[] = [];
    
    // Fetch Lusaka masjids
    try {
      console.log('Attempting to fetch Lusaka masjids...');
      const lusakaResponse = await fetch('/json/zmLUSAKA-m25.json');
      if (lusakaResponse.ok) {
        const lusakaText = await lusakaResponse.text();
        const lusakaData: MasjidJsonData = JSON.parse(lusakaText);
        lusakaMasjids = lusakaData[currentDateKey] || [];
        console.log(`Lusaka masjids for ${currentDateKey}:`, lusakaMasjids.length);
        if (lusakaMasjids.length > 0) {
          console.log('Sample Lusaka masjid raw data:', lusakaMasjids[0]);
        }
      } else {
        console.log('Lusaka JSON file not available, status:', lusakaResponse.status);
      }
    } catch (error) {
      console.log('Could not fetch Lusaka data:', error);
    }

    // Fetch regions masjids
    try {
      console.log('Attempting to fetch Regions masjids...');
      const regionsResponse = await fetch('/json/zmREGIONS-m25.json');
      if (regionsResponse.ok) {
        const regionsText = await regionsResponse.text();
        const regionsData: MasjidJsonData = JSON.parse(regionsText);
        regionsMasjids = regionsData[currentDateKey] || [];
        console.log(`Regions masjids for ${currentDateKey}:`, regionsMasjids.length);
        if (regionsMasjids.length > 0) {
          console.log('Sample Regions masjid raw data:', regionsMasjids[0]);
        }
      } else {
        console.log('Regions JSON file not available, status:', regionsResponse.status);
      }
    } catch (error) {
      console.log('Could not fetch Regions data:', error);
    }
    
    // Combine all masjids
    const allMasjids = [...lusakaMasjids, ...regionsMasjids];
    
    if (allMasjids.length === 0) {
      console.log('No masjid data found in JSON files for current date, using fallback data');
      const fallbackData = getFallbackMasjidData();
      
      // Cache the fallback data
      cachedMasjidData = fallbackData;
      cacheTimestamp = now;
      
      return fallbackData;
    }
    
    console.log(`Found ${allMasjids.length} masjids for ${currentDateKey} from JSON files`);
    
    // Cache the data
    cachedMasjidData = allMasjids;
    cacheTimestamp = now;
    
    return allMasjids;
    
  } catch (error) {
    console.error('Error fetching masjid data:', error);
    console.log('Using fallback sample data due to error');
    const fallbackData = getFallbackMasjidData();
    
    // Cache the fallback data
    cachedMasjidData = fallbackData;
    cacheTimestamp = Date.now();
    
    return fallbackData;
  }
};

const getFallbackMasjidData = (): MasjidData[] => {
  return [
    {
      Masjid: "Lusaka Central Mosque",
      Fajr: "05:18",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:06",
      "Area / Region": "City Center",
      City: "Lusaka",
      Province: "Lusaka"
    },
    {
      Masjid: "Kabulonga Mosque",
      Fajr: "05:20",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:06",
      "Area / Region": "Kabulonga",
      City: "Lusaka",
      Province: "Lusaka"
    },
    {
      Masjid: "Chelstone Mosque",
      Fajr: "05:18",
      Dhuhr: "12:15",
      Asr: "15:28",
      Esha: "19:08",
      "Area / Region": "Chelstone",
      City: "Lusaka",
      Province: "Lusaka"
    },
    {
      Masjid: "Chipata Central Mosque",
      Fajr: "04:58",
      Dhuhr: "11:55",
      Asr: "15:10",
      Esha: "18:51",
      "Area / Region": "Town Center",
      City: "Chipata",
      Province: "Eastern"
    },
    {
      Masjid: "Chipata Islamic Center",
      Fajr: "05:00",
      Dhuhr: "11:55",
      Asr: "15:12",
      Esha: "18:53",
      "Area / Region": "Kapata",
      City: "Chipata",
      Province: "Eastern"
    },
    {
      Masjid: "Petauke Mosque",
      Fajr: "04:56",
      Dhuhr: "11:53",
      Asr: "15:08",
      Esha: "18:49",
      "Area / Region": "Town Center",
      City: "Petauke",
      Province: "Eastern"
    },
    {
      Masjid: "Livingstone Mosque",
      Fajr: "05:31",
      Dhuhr: "12:22",
      Asr: "15:32",
      Esha: "19:12",
      "Area / Region": "City Center",
      City: "Livingstone",
      Province: "Southern"
    },
    {
      Masjid: "Victoria Falls Mosque",
      Fajr: "05:33",
      Dhuhr: "12:24",
      Asr: "15:34",
      Esha: "19:14",
      "Area / Region": "Tourist Area",
      City: "Livingstone",
      Province: "Southern"
    },
    {
      Masjid: "Choma Mosque",
      Fajr: "05:28",
      Dhuhr: "12:20",
      Asr: "15:30",
      Esha: "19:10",
      "Area / Region": "Town Center",
      City: "Choma",
      Province: "Southern"
    },
    {
      Masjid: "Ndola Islamic Center",
      Fajr: "05:13",
      Dhuhr: "12:11",
      Asr: "15:27",
      Esha: "19:08",
      "Area / Region": "Town Center",
      City: "Ndola",
      Province: "Copperbelt"
    },
    {
      Masjid: "Kitwe Central Mosque",
      Fajr: "05:15",
      Dhuhr: "12:13",
      Asr: "15:29",
      Esha: "19:10",
      "Area / Region": "City Center",
      City: "Kitwe",
      Province: "Copperbelt"
    },
    {
      Masjid: "Chingola Mosque",
      Fajr: "05:11",
      Dhuhr: "12:09",
      Asr: "15:25",
      Esha: "19:06",
      "Area / Region": "Town Center",
      City: "Chingola",
      Province: "Copperbelt"
    },
    {
      Masjid: "Kabwe Central Mosque",
      Fajr: "05:16",
      Dhuhr: "12:14",
      Asr: "15:28",
      Esha: "19:09",
      "Area / Region": "City Center",
      City: "Kabwe",
      Province: "Central"
    },
    {
      Masjid: "Kapiri Mposhi Mosque",
      Fajr: "05:14",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:07",
      "Area / Region": "Town Center",
      City: "Kapiri Mposhi",
      Province: "Central"
    },
    {
      Masjid: "Kasama Mosque",
      Fajr: "05:08",
      Dhuhr: "12:06",
      Asr: "15:20",
      Esha: "19:01",
      "Area / Region": "Town Center",
      City: "Kasama",
      Province: "Northern"
    }
  ];
};

export const processMasjidData = (rawData: MasjidData[]) => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
  return rawData.map((masjid, index) => {
    console.log(`Processing masjid ${index + 1}:`, {
      name: masjid.Masjid,
      rawFajr: masjid.Fajr,
      rawDhuhr: masjid.Dhuhr,
      rawAsr: masjid.Asr,
      rawEsha: masjid.Esha
    });
    
    // Validate and fix prayer times
    const correctedPrayerTimes = validateAndFixPrayerTimes(masjid);
    
    const processedMasjid = {
      id: index + 1,
      name: masjid.Masjid,
      location: `${masjid["Area / Region"]}, ${masjid.City}, ${masjid.Province}`,
      prayerTimes: correctedPrayerTimes,
      isFavorite: false,
      area: masjid["Area / Region"],
      city: masjid.City,
      province: masjid.Province
    };
    
    console.log(`Final processed prayer times for ${masjid.Masjid}:`, processedMasjid.prayerTimes);
    
    return processedMasjid;
  });
};

// Function to clear cache (useful for debugging)
export const clearMasjidCache = () => {
  cachedMasjidData = null;
  cacheTimestamp = null;
  console.log('Masjid cache cleared');
};
