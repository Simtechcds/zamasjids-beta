
interface MasjidSubmissionData {
  basicInfo: {
    name: string;
    province: string;
    city: string;
    whatsapp?: string;
    fajr: string;
    dhuhr: string;
    asr: string;
    isha: string;
  };
  additionalFeatures: {
    expiryDates: {
      fajr?: string;
      dhuhr?: string;
      asr?: string;
      isha?: string;
    };
    yearlyTimes: Array<{
      id: number;
      dateRange: string;
      prayer: string;
      time: string;
    }>;
    useYearlySchedule: boolean;
  };
}

const API_URL = 'https://script.google.com/macros/s/AKfycby7rh5aOo59WHSXPtvlNa8FBI1FHIDFDvz0i-h5jrNkABxr5KHoegmB7FWqi6UbLTlg/exec';

export const submitMasjidData = async (submissionData: MasjidSubmissionData): Promise<any> => {
  console.log('🚀 Submitting masjid data to API...');
  
  try {
    const { basicInfo, additionalFeatures } = submissionData;
    const currentDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    let payload: any;

    // Check if yearly schedule is enabled and has data
    if (additionalFeatures.useYearlySchedule && additionalFeatures.yearlyTimes.length > 0) {
      // Submit as zmYRS format
      payload = {
        zmYRS: additionalFeatures.yearlyTimes.map(entry => ({
          masjidName: basicInfo.name,
          dateRange: entry.dateRange,
          fajr: entry.prayer === 'fajr' ? entry.time : basicInfo.fajr,
          dhuhr: entry.prayer === 'dhuhr' ? entry.time : basicInfo.dhuhr,
          asr: entry.prayer === 'asr' ? entry.time : basicInfo.asr,
          esha: entry.prayer === 'isha' ? entry.time : basicInfo.isha,
          area: '', // Not collected in current form
          city: basicInfo.city,
          province: basicInfo.province
        }))
      };
    } else {
      // Submit as zmNEW format
      payload = {
        zmNEW: {
          masjidName: basicInfo.name,
          date: currentDate,
          fajr: basicInfo.fajr,
          fajrExp: additionalFeatures.expiryDates.fajr || '',
          dhuhr: basicInfo.dhuhr,
          dhuhrExp: additionalFeatures.expiryDates.dhuhr || '',
          asr: basicInfo.asr,
          asrExp: additionalFeatures.expiryDates.asr || '',
          esha: basicInfo.isha,
          eshaExp: additionalFeatures.expiryDates.isha || '',
          area: '', // Not collected in current form
          city: basicInfo.city,
          province: basicInfo.province
        }
      };
    }

    console.log('📤 Payload being sent:', JSON.stringify(payload, null, 2));

    // Try different approaches to handle CORS
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ API Response:', result);
    
    return result;
  } catch (error) {
    console.error('❌ Error submitting masjid data:', error);
    throw error;
  }
};
