# Blissful API

A Next.js-powered backend API providing Canadian demographic data and care facility information. Built for easy frontend integration with realistic test data.

## Overview

Blissful offers three interconnected REST API endpoints that work seamlessly with a single input: a Canadian postal code. Perfect for building dashboards, mapping applications, or demographic analysis tools.

**Key Features:**
- 🎯 **Unified Input** - All APIs accept postal codes
- ⚡ **Smart Caching** - 1-hour cache reduces latency
- 🔒 **Type Safe** - Full TypeScript support
- 📊 **Realistic Data** - Test with region-specific demographic patterns
- 🌐 **Free APIs** - OpenStreetMap & Statistics Canada

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Test the API
curl "http://localhost:3000/api/getLocationData?postalCode=M5H%202N2"
```

Visit [http://localhost:3000/docs](http://localhost:3000/docs) for interactive API documentation and testing.

## API Endpoints

### 1. Get Location Data (Recommended)
**All-in-one endpoint** - Returns demographics AND facilities.

```bash
GET /api/getLocationData?postalCode=M5H%202N2&radius=10000
```

**Response:**
```json
{
  "postalCode": "M5H 2N2",
  "coordinates": { "lat": 43.65, "lng": -79.38 },
  "location": { "city": "Toronto", "province": "ON" },
  "demographics": {
    "population": 2731571,
    "seniorsPercentage": 15.8,
    "averageHouseholdIncome": 78373,
    "medianHouseholdIncome": 65829,
    "populationDensity": 4334.4,
    "averageHouseholdSize": 2.4
  },
  "facilities": [
    {
      "name": "Toronto General Hospital",
      "type": "hospital",
      "address": "200 Elizabeth St, Toronto",
      "location": { "lat": 43.6591, "lng": -79.3889 }
    }
  ]
}
```

### 2. Get Demographic Data
**Demographics only** - Population, income, seniors percentage.

```bash
GET /api/getDemographicData?postalCode=M5H%202N2
```

### 3. Get Facility Data
**Facilities only** - Hospitals, clinics, care facilities.

```bash
GET /api/getFacilityData?postalCode=M5H%202N2&type=hospital&radius=5000
```

**Parameters:**
- `postalCode` - Canadian postal code (e.g., "M5H 2N2", "V6B 2W9")
- `radius` - Search radius in meters (default: 5000)
- `type` - Facility type: `hospital`, `clinic`, `nursing_home`, `assisted_living`

## Frontend Integration

### React Example

```jsx
import { useState, useEffect } from 'react';

function DemographicDashboard({ postalCode }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        `/api/getLocationData?postalCode=${postalCode}`
      );
      const result = await response.json();
      setData(result);
      setLoading(false);
    }
    fetchData();
  }, [postalCode]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>{data.location.city}, {data.location.province}</h2>
      <p>Population: {data.demographics.population.toLocaleString()}</p>
      <p>Seniors (65+): {data.demographics.seniorsPercentage}%</p>
      <p>Avg Income: ${data.demographics.averageHouseholdIncome.toLocaleString()}</p>

      <h3>Nearby Facilities</h3>
      <ul>
        {data.facilities.map((facility, i) => (
          <li key={i}>{facility.name} - {facility.type}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Next.js Server Component

```tsx
// app/location/[postalCode]/page.tsx
export default async function LocationPage({
  params
}: {
  params: { postalCode: string }
}) {
  const data = await fetch(
    `http://localhost:3000/api/getLocationData?postalCode=${params.postalCode}`,
    { next: { revalidate: 3600 } } // Cache for 1 hour
  );
  const locationData = await data.json();

  return (
    <div>
      <h1>{locationData.location.city}</h1>
      <p>Seniors: {locationData.demographics.seniorsPercentage}%</p>
    </div>
  );
}
```

### Vue 3

```vue
<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps(['postalCode']);
const data = ref(null);

onMounted(async () => {
  const response = await fetch(
    `/api/getLocationData?postalCode=${props.postalCode}`
  );
  data.value = await response.json();
});
</script>

<template>
  <div v-if="data">
    <h2>{{ data.location.city }}</h2>
    <p>Population: {{ data.demographics.population }}</p>
  </div>
</template>
```

### Vanilla JavaScript

```javascript
async function getLocationData(postalCode) {
  try {
    const response = await fetch(
      `/api/getLocationData?postalCode=${postalCode}`
    );
    const data = await response.json();

    // Update your UI
    document.getElementById('population').textContent = data.demographics.population;
    document.getElementById('seniors').textContent = data.demographics.seniorsPercentage + '%';

    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Usage
getLocationData('M5H 2N2');
```

## Test Data

Realistic demographic data based on postal code:
- **M** (Toronto): 2.7M pop, 15.8% seniors, $78K avg income
- **V** (Vancouver): 631K pop, 17.2% seniors, $84K avg income
- **H** (Montreal): 1.7M pop, 16.8% seniors, $62K avg income
- **T** (Calgary): 1.2M pop, 11.9% seniors, $104K avg income
- **K** (Ottawa): 934K pop, 14.9% seniors, $93K avg income

## Project Structure

```
Blissful/
├── src/
│   ├── app/
│   │   ├── api/                    # API Routes
│   │   │   ├── getLocationData/    # Main endpoint
│   │   │   ├── getDemographicData/ # Demographics only
│   │   │   └── getFacilityData/    # Facilities only
│   │   └── docs/                   # Interactive documentation
│   ├── lib/
│   │   ├── services/               # External API integrations
│   │   │   ├── demographicService.ts
│   │   │   ├── facilityService.ts
│   │   │   └── geocodingService.ts
│   │   ├── cache.ts                # Cache management
│   │   └── errorHandler.ts         # Error handling
│   ├── components/                 # UI components
│   └── types/                      # TypeScript types
└── package.json
```

## Error Handling

Standardized error responses with codes: `VALIDATION_ERROR` (400), `NOT_FOUND` (404), `TIMEOUT` (504), `INTERNAL_SERVER_ERROR` (500).

## Best Practices

1. **Debounce user input** - Wait 300-500ms before fetching
2. **Handle loading states** - Show spinners during requests
3. **Cache on client** - Reduce duplicate API calls
4. **Validate postal codes** - Check format before sending

## Tech Stack

Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui
Data: OpenStreetMap + Statistics Canada

## Performance

- Cached: <50ms | Uncached: 500ms-2s | TTL: 1hr

## Support

- 📖 **Documentation:** Visit `/docs` endpoint
- 🐛 **Issues:** Check server logs for detailed errors
- 💡 **Examples:** See interactive testing at `/docs`

## License

MIT

---

**Built with Next.js 15 + TypeScript + shadcn/ui**
