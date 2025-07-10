
import type { MasjidData } from '@/types/masjidTypes';

export const getFallbackMasjidData = (): MasjidData[] => {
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
