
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
  console.log('🚀 Starting masjid data submission...');
  console.log('📋 Raw submission data:', JSON.stringify(submissionData, null, 2));
  
  try {
    const { basicInfo, additionalFeatures } = submissionData;
    const currentDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    let payload: any;

    // Check if yearly schedule is enabled and has data
    if (additionalFeatures.useYearlySchedule && additionalFeatures.yearlyTimes.length > 0) {
      console.log('📅 Using yearly schedule format (zmYRS)');
      
      // Create base times for all prayers
      const baseTimes = {
        fajr: basicInfo.fajr || "05:00",
        dhuhr: basicInfo.dhuhr || "12:30", 
        asr: basicInfo.asr || "15:30",
        esha: basicInfo.isha || "19:45" // Note: API expects "esha" not "isha"
      };

      // Submit as zmYRS format - array of entries
      payload = {
        zmYRS: additionalFeatures.yearlyTimes.map(entry => {
          // Override the specific prayer time for this entry
          const yearlyTimes = { ...baseTimes };
          if (entry.prayer === 'isha') {
            yearlyTimes.esha = entry.time; // Convert isha to esha for API
          } else {
            yearlyTimes[entry.prayer as keyof typeof yearlyTimes] = entry.time;
          }

          const yearlyEntry = {
            masjidName: basicInfo.name,
            dateRange: entry.dateRange,
            fajr: yearlyTimes.fajr,
            dhuhr: yearlyTimes.dhuhr,
            asr: yearlyTimes.asr,
            esha: yearlyTimes.esha,
            area: "", // Not collected in current form
            city: basicInfo.city,
            province: basicInfo.province
          };
          console.log('📝 Yearly entry:', JSON.stringify(yearlyEntry, null, 2));
          return yearlyEntry;
        })
      };
    } else {
      console.log('📋 Using standard format (zmNEW)');
      
      // Submit as zmNEW format - single object with exact field names
      payload = {
        zmNEW: {
          masjidName: basicInfo.name,
          date: currentDate,
          fajr: basicInfo.fajr || "05:00",
          fajrExp: additionalFeatures.expiryDates.fajr || "",
          dhuhr: basicInfo.dhuhr || "12:30",
          dhuhrExp: additionalFeatures.expiryDates.dhuhr || "",
          asr: basicInfo.asr || "15:30",
          asrExp: additionalFeatures.expiryDates.asr || "",
          esha: basicInfo.isha || "19:45", // Convert isha to esha for API
          eshaExp: additionalFeatures.expiryDates.isha || "", // Convert isha to esha for API
          area: "", // Not collected in current form
          city: basicInfo.city,
          province: basicInfo.province
        }
      };
    }

    console.log('📤 Final payload being sent:', JSON.stringify(payload, null, 2));
    console.log('🌐 API URL:', API_URL);
    console.log('📊 Payload size:', JSON.stringify(payload).length, 'bytes');

    // Send the request with proper headers
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
      mode: 'no-cors' as RequestMode
    };

    console.log('📡 Request options:', {
      method: requestOptions.method,
      headers: requestOptions.headers,
      mode: requestOptions.mode,
      bodyLength: requestOptions.body.length
    });

    console.log('⏳ Sending request to Google Apps Script...');
    console.log('🔍 Exact JSON being sent:', requestOptions.body);
    
    const response = await fetch(API_URL, requestOptions);

    console.log('📨 Response received');
    console.log('🔄 Response status:', response.status);
    console.log('✅ Response ok:', response.ok);

    // With no-cors mode, we can't read the response body but request should reach server
    console.log('✅ Data sent successfully to Google Apps Script');
    console.log('ℹ️ Note: Using no-cors mode - cannot verify server response');
    
    return { 
      status: 'sent', 
      message: 'Data sent to Google Apps Script with correct JSON structure',
      note: 'Request completed - check your Google Sheets for the data'
    };

  } catch (error: any) {
    console.error('❌ Submission error details:');
    console.error('❌ Error type:', typeof error);
    console.error('❌ Error name:', error.name);
    console.error('❌ Error message:', error.message);
    console.error('❌ Full error object:', error);
    
    let errorMessage = 'Unknown error occurred';
    
    if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
      errorMessage = 'Network error: Could not reach the Google Apps Script API. The request may still have been sent.';
    } else if (error.name === 'AbortError') {
      errorMessage = 'Request timeout: The API took too long to respond.';
    } else if (error.message) {
      errorMessage = `API Error: ${error.message}`;
    }
    
    console.error('❌ Processed error message:', errorMessage);
    throw new Error(errorMessage);
  }
};
