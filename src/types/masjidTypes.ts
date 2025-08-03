
export interface MasjidData {
  "Masjid Name": string;
  Date: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Esha: string;
  "Area / Region": string;
  "City ": string; // Note: API returns "City " with trailing space
  Province: string;
  Jumuah?: string; // Optional Jumuah time from API
  "Google Maps URL"?: string; // Direct Google Maps URL
  // Allow for any additional fields from API
  [key: string]: any;
}

export interface MasjidApiResponse {
  status: string;
  records: number;
  zmJSON: MasjidData[];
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
  jumuahTime?: string;
  hasJumuah: boolean;
  mapsUrl?: string; // Google Maps URL from API
  isLiveJumuah?: boolean; // Whether Jumuah time is from live API data
}
