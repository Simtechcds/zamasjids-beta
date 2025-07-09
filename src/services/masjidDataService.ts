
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

const getCurrentDateKey = (): string => {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString('en-US', { month: 'long' });
  return `${day} ${month.toUpperCase()}`;
};

// Fallback sample data for when JSON files are not available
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
      Fajr: "05:18",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:06",
      "Area / Region": "Kabulonga",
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
      Masjid: "Ndola Islamic Center",
      Fajr: "05:13",
      Dhuhr: "12:11",
      Asr: "15:27",
      Esha: "19:08",
      "Area / Region": "Town Center",
      City: "Ndola",
      Province: "Copperbelt"
    }
  ];
};

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  try {
    const currentDateKey = getCurrentDateKey();
    console.log('Fetching masjid data for date:', currentDateKey);
    
    // Try to fetch Lusaka masjids
    console.log('Attempting to fetch Lusaka masjids...');
    let lusakaMasjids: MasjidData[] = [];
    let regionsMasjids: MasjidData[] = [];
    
    try {
      const lusakaResponse = await fetch('/json/zmLUSAKA-m25.json');
      if (lusakaResponse.ok) {
        const lusakaText = await lusakaResponse.text();
        const lusakaData: MasjidJsonData = JSON.parse(lusakaText);
        lusakaMasjids = lusakaData[currentDateKey] || [];
        console.log(`Lusaka masjids for ${currentDateKey}:`, lusakaMasjids.length);
      } else {
        console.log('Lusaka JSON file not available, using fallback data');
      }
    } catch (error) {
      console.log('Could not fetch Lusaka data:', error);
    }

    try {
      const regionsResponse = await fetch('/json/zmREGIONS-m25.json');
      if (regionsResponse.ok) {
        const regionsText = await regionsResponse.text();
        const regionsData: MasjidJsonData = JSON.parse(regionsText);
        regionsMasjids = regionsData[currentDateKey] || [];
        console.log(`Regions masjids for ${currentDateKey}:`, regionsMasjids.length);
      } else {
        console.log('Regions JSON file not available, using fallback data');
      }
    } catch (error) {
      console.log('Could not fetch Regions data:', error);
    }
    
    // Combine all masjids
    const allMasjids = [...lusakaMasjids, ...regionsMasjids];
    
    // If no data found, use fallback
    if (allMasjids.length === 0) {
      console.log('No masjid data found, using fallback sample data');
      return getFallbackMasjidData();
    }
    
    console.log(`Found ${allMasjids.length} masjids for ${currentDateKey}`);
    return allMasjids;
    
  } catch (error) {
    console.error('Error fetching masjid data:', error);
    console.log('Using fallback sample data due to error');
    return getFallbackMasjidData();
  }
};

export const processMasjidData = (rawData: MasjidData[]) => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
  return rawData.map((masjid, index) => ({
    id: index + 1,
    name: masjid.Masjid,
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
    province: masjid.Province
  }));
};
