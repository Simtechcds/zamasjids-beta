
export interface MasjidData {
  "Masjid Name": string;
  Date: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Esha: string;
  Isha?: string; // Alternative field name
  "Area / Region": string;
  Name: string; // Processed field
  Area: string; // Processed field
  "City ": string; // Note: API returns "City " with trailing space
  City?: string; // Fallback for backward compatibility
  Province: string;
  // Add any other possible field names from your API
  [key: string]: any; // Allow for unknown fields
}

export interface MasjidJsonData {
  [date: string]: MasjidData[];
}

export interface ProcessedMasjid {
  id: number;
  name: string;
  location: string;
  prayerTimes: {
    fajr: string;
    dhuhr: string;
    asr: string;
    isha: string;
  };
  isFavorite: boolean;
  area: string;
  city: string;
  province: string;
}
