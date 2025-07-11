
import type { MasjidData } from '@/types/masjidTypes';

export const getFallbackMasjidData = (): MasjidData[] => {
  return [
    {
      "Masjid Name": "City Center Masjid",
      Date: "01 Jan",
      Fajr: "05:18",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:06",
      "Area / Region": "City Center",
      Name: "City Center Masjid",
      Area: "City Center",
      "City ": "Lusaka", // Updated to match API format
      Province: "Lusaka"
    },
    {
      "Masjid Name": "Kabulonga Masjid",
      Date: "01 Jan",
      Fajr: "05:20",
      Dhuhr: "12:12",
      Asr: "15:26",
      Esha: "19:06",
      "Area / Region": "Kabulonga",
      Name: "Kabulonga Masjid",
      Area: "Kabulonga",
      "City ": "Lusaka", // Updated to match API format
      Province: "Lusaka"
    },
    {
      "Masjid Name": "Ndola Central Masjid",
      Date: "01 Jan",
      Fajr: "05:15",
      Dhuhr: "12:11",
      Asr: "15:27",
      Esha: "19:08",
      "Area / Region": "Ndola Central",
      Name: "Ndola Central Masjid",
      Area: "Ndola Central",
      "City ": "Ndola", // Updated to match API format
      Province: "Copperbelt"
    },
    {
      "Masjid Name": "Victoria Falls Masjid",
      Date: "01 Jan",
      Fajr: "05:31",
      Dhuhr: "12:22",
      Asr: "15:32",
      Esha: "19:12",
      "Area / Region": "Victoria Falls",
      Name: "Victoria Falls Masjid",
      Area: "Victoria Falls",
      "City ": "Livingstone", // Updated to match API format
      Province: "Southern"
    },
    {
      "Masjid Name": "Chipata Central Masjid",
      Date: "01 Jan",
      Fajr: "04:58",
      Dhuhr: "11:55",
      Asr: "15:10",
      Esha: "18:51",
      "Area / Region": "Chipata Central",
      Name: "Chipata Central Masjid",
      Area: "Chipata Central",
      "City ": "Chipata", // Updated to match API format
      Province: "Eastern"
    }
  ];
};
