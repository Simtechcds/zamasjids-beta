

# Masjid Submission API Structure

## API Endpoint
```
POST /api/masjids
```

## Request Headers
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_API_TOKEN",
  "Accept": "application/json",
  "X-API-Version": "v1",
  "X-Client-Type": "web"
}
```

## Complete JSON Structure for API Call

### Basic Submission (Simple Times)
```json
{
  "basicInfo": {
    "name": "Masjid Al-Noor",
    "province": "Lusaka Province",
    "city": "Lusaka",
    "whatsapp": "+260971234567",
    "fajr": "05:30",
    "dhuhr": "12:45",
    "asr": "16:30",
    "isha": "19:15"
  },
  "additionalFeatures": {
    "expiryDates": {
      "fajr": "2024-12-31",
      "dhuhr": "2024-12-31",
      "asr": "2024-12-31",
      "isha": "2024-12-31"
    },
    "yearlyTimes": [],
    "useYearlySchedule": false
  },
  "metadata": {
    "submittedBy": "user@example.com",
    "submissionSource": "web_form",
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

### Advanced Submission (With Yearly Schedule)
```json
{
  "basicInfo": {
    "name": "Masjid Al-Hidayah",
    "province": "Central Province",
    "city": "Kabwe",
    "whatsapp": "+260971234567",
    "fajr": "05:00",
    "dhuhr": "12:30",
    "asr": "16:00",
    "isha": "19:00"
  },
  "additionalFeatures": {
    "expiryDates": {
      "fajr": "2025-01-31",
      "dhuhr": "2025-01-31",
      "asr": "2025-01-31",
      "isha": "2025-01-31"
    },
    "yearlyTimes": [
      {
        "id": 1701234567890,
        "dateRange": "1 January - 24 February",
        "prayer": "asr",
        "time": "17:20"
      },
      {
        "id": 1701234567891,
        "dateRange": "25 February - 15 May",
        "prayer": "asr",
        "time": "17:45"
      },
      {
        "id": 1701234567892,
        "dateRange": "16 May - 31 August",
        "prayer": "fajr",
        "time": "05:15"
      }
    ],
    "useYearlySchedule": true
  },
  "metadata": {
    "submittedBy": "user@example.com",
    "submissionSource": "web_form",
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

## Sample Text Copy for User Input Format

### Date Range Examples:
- "1 January - 24 February"
- "25 Feb - 15 May"
- "16 May - 31 August"
- "1 Sep - 31 December"

### Time Format Examples:
- "05:30" (for Fajr)
- "12:45" (for Dhuhr)
- "16:30" (for Asr)
- "19:15" (for Isha)

## Response Structure

### Success Response (201 Created)
```json
{
  "success": true,
  "message": "Masjid submitted successfully",
  "data": {
    "id": "masjid_12345",
    "status": "pending_review",
    "submittedAt": "2024-01-15T10:30:00Z",
    "estimatedReviewTime": "24-48 hours"
  }
}
```

### Error Response (400 Bad Request)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "basicInfo.name",
      "message": "Masjid name is required"
    },
    {
      "field": "basicInfo.province",
      "message": "Province is required"
    }
  ]
}
```

## All Available JSON Headers

### Request Headers
```json
{
  "Content-Type": "application/json",
  "Accept": "application/json",
  "Authorization": "Bearer YOUR_API_TOKEN",
  "X-API-Version": "v1",
  "X-Client-Type": "web",
  "X-Request-ID": "unique-request-id-123",
  "X-User-Agent": "MasjidApp/1.0",
  "Cache-Control": "no-cache"
}
```

### Response Headers (Expected)
```json
{
  "Content-Type": "application/json",
  "X-Rate-Limit-Remaining": "99",
  "X-Rate-Limit-Reset": "1640995200",
  "X-Response-Time": "150ms",
  "Location": "/api/masjids/12345"
}
```

## Field Validations

### Required Fields
- `basicInfo.name` (string, 3-100 characters)
- `basicInfo.province` (string, must match predefined provinces)
- `basicInfo.city` (string, must match cities for selected province)

### Optional Fields
- `basicInfo.whatsapp` (string, valid phone format)
- Prayer times: `fajr`, `dhuhr`, `asr`, `isha` (string, HH:MM format)
- `additionalFeatures.expiryDates` (object with date strings in YYYY-MM-DD format)
- `additionalFeatures.yearlyTimes` (array of yearly schedule objects)

### Prayer Time Restrictions
- **Fajr**: Hours 04-06, Minutes 00-59
- **Dhuhr**: Hours 12-13, Minutes 00-59  
- **Asr**: Hours 16-17, Minutes 00-59
- **Isha**: Hours 18-20, Minutes 00-59

## Fetch Examples

### JavaScript Fetch with All Headers
```javascript
const submitMasjid = async (masjidData) => {
  try {
    const response = await fetch('/api/masjids', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': 'Bearer YOUR_API_TOKEN',
        'X-API-Version': 'v1',
        'X-Client-Type': 'web',
        'X-Request-ID': `req_${Date.now()}`,
        'Cache-Control': 'no-cache'
      },
      body: JSON.stringify(masjidData)
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log('Success:', result);
      return result;
    } else {
      console.error('Error:', result);
      throw new Error(result.message);
    }
  } catch (error) {
    console.error('Network error:', error);
    throw error;
  }
};
```

### React Query Hook with Headers
```javascript
import { useMutation } from '@tanstack/react-query';

const useSubmitMasjid = () => {
  return useMutation({
    mutationFn: async (masjidData) => {
      const response = await fetch('/api/masjids', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': 'Bearer YOUR_API_TOKEN',
          'X-API-Version': 'v1',
          'X-Client-Type': 'web'
        },
        body: JSON.stringify(masjidData)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to submit masjid');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      console.log('Masjid submitted successfully:', data);
    },
    onError: (error) => {
      console.error('Submission failed:', error);
    }
  });
};
```

## Sample cURL Command
```bash
curl -X POST "https://your-api-domain.com/api/masjids" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "X-API-Version: v1" \
  -H "X-Client-Type: web" \
  -d '{
    "basicInfo": {
      "name": "Test Masjid",
      "province": "Lusaka Province",
      "city": "Lusaka",
      "whatsapp": "+260971234567",
      "fajr": "05:30",
      "dhuhr": "12:45",
      "asr": "16:30",
      "isha": "19:15"
    },
    "additionalFeatures": {
      "expiryDates": {
        "fajr": "2024-12-31",
        "dhuhr": "2024-12-31", 
        "asr": "2024-12-31",
        "isha": "2024-12-31"
      },
      "yearlyTimes": [],
      "useYearlySchedule": false
    }
  }'
```

