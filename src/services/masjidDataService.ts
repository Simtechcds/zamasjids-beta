
interface MasjidData {
  Date: string;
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
  const day = String(now.getDate()).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[now.getMonth()];
  return `${day} ${month}`;
};

const fetchJsonData = async (url: string): Promise<MasjidData[]> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.log(`Failed to fetch ${url}, status: ${response.status}`);
      return [];
    }
    
    const text = await response.text();
    const data: MasjidJsonData = JSON.parse(text);
    const currentDateKey = getCurrentDateKey();
    
    return data[currentDateKey] || [];
  } catch (error) {
    console.log(`Error fetching ${url}:`, error);
    return [];
  }
};

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  // Check cache first
  const now = Date.now();
  if (cachedMasjidData && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
    console.log('Returning cached masjid data:', cachedMasjidData.length, 'masjids');
    return cachedMasjidData;
  }

  const currentDateKey = getCurrentDateKey();
  console.log('Fetching fresh masjid data for date:', currentDateKey);
  
  // Fetch both datasets concurrently for better performance
  const [lusakaMasjids, regionsMasjids] = await Promise.all([
    fetchJsonData('/json/zmtLUSAKA25.json'),
    fetchJsonData('/json/zmtREGIONS25.json')
  ]);
  
  console.log(`Lusaka masjids for ${currentDateKey}:`, lusakaMasjids.length);
  console.log(`Regions masjids for ${currentDateKey}:`, regionsMasjids.length);
  
  // Combine all masjids
  const allMasjids = [...lusakaMasjids, ...regionsMasjids];
  
  if (allMasjids.length === 0) {
    console.log('No masjid data found, using fallback data');
    const fallbackData = getFallbackMasjidData();
    cachedMasjidData = fallbackData;
    cacheTimestamp = now;
    return fallbackData;
  }
  
  console.log(`Found ${allMasjids.length} total masjids for ${currentDateKey}`);
  
  // Cache the data
  cachedMasjidData = allMasjids;
  cacheTimestamp = now;
  
  return allMasjids;
};

const getFallbackMasjidData = (): MasjidData[] => {
  return [
    {
      Date: "01 Jan",
      Fajr: "05:18",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:06",
      "Area / Region": "City Center",
      City: "Lusaka",
      Province: "Lusaka"
    },
    {
      Date: "01 Jan",
      Fajr: "05:20",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:06",
      "Area / Region": "Kabulonga",
      City: "Lusaka",
      Province: "Lusaka"
    }
  ];
};

export const processMasjidData = (rawData: MasjidData[]) => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
  return rawData.map((masjid, index) => ({
    id: index + 1,
    name: `${masjid["Area / Region"]} Masjid`,
    location: `${masjid["Area / Region"]}, ${masjid.City}, ${masjid.Province}`,
    prayerTimes: {
      fajr: masjid.Fajr,
      dhuhr: masjid.Dhuhr,
      asr: masjid.Asr,
      isha: masjid.Esha
    },
    isFavorite: false,
    area: masjid["Area / Region"],
    city: masjid.City,
    province: masjid.Province.trim() // Clean up any trailing spaces
  }));
};

export const clearMasjidCache = () => {
  cachedMasjidData = null;
  cacheTimestamp = null;
  console.log('Masjid cache cleared');
};
