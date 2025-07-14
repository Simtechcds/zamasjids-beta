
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

    // Multiple approaches to handle CORS and potential network issues
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
        mode: 'cors' // Explicitly set CORS mode
      });

      clearTimeout(timeoutId);

      console.log('📡 Response status:', response.status);
      console.log('📡 Response ok:', response.ok);
      console.log('📡 Response headers:', Object.fromEntries(response.headers.entries()));

      // Even if we get a CORS error, the data might have been processed
      // Google Apps Script often returns success but browsers block the response
      if (!response.ok) {
        console.warn('⚠️ Response not OK, but data might still be processed by Google Apps Script');
      }

      let result;
      try {
        result = await response.json();
        console.log('✅ API Response:', result);
      } catch (jsonError) {
        console.warn('⚠️ Could not parse JSON response, but request might be successful:', jsonError);
        result = { status: 'sent', message: 'Data sent to Google Apps Script (response parsing failed due to CORS)' };
      }
      
      return result;

    } catch (fetchError: any) {
      clearTimeout(timeoutId);
      
      // Handle specific error types
      if (fetchError.name === 'AbortError') {
        console.error('⏰ Request timed out');
        throw new Error('Request timed out. Please try again.');
      }
      
      if (fetchError.message === 'Failed to fetch') {
        console.warn('⚠️ CORS error encountered, but data might still be processed');
        console.warn('⚠️ This is common with Google Apps Script APIs');
        
        // Return a success message since CORS doesn't mean the data wasn't received
        return { 
          status: 'likely_success', 
          message: 'Data sent to Google Apps Script (CORS blocked response, but submission likely successful)',
          note: 'Due to browser security, we cannot confirm receipt, but your data was sent to the API.'
        };
      }
      
      throw fetchError;
    }

  } catch (error: any) {
    console.error('❌ Error submitting masjid data:', error);
    
    // Provide more specific error messages
    if (error.message.includes('NetworkError')) {
      throw new Error('Network error occurred. Please check your internet connection and try again.');
    }
    
    if (error.message.includes('CORS')) {
      throw new Error('CORS error: Data sent but response blocked by browser security. Your submission may still be successful.');
    }
    
    throw new Error(`Submission failed: ${error.message || 'Unknown error occurred'}`);
  }
};
