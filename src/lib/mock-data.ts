// --- 1. Define and export the Facility type ---
export type Facility = {
  name: string;
  type: string;
  address: string;
  location: { lat: number; lng: number };
};

export const locationData = {
  postalCode: "M5H 2N2",
  coordinates: { lat: 43.65, lng: -79.38 },
  location: { city: "Toronto", province: "ON" },
  demographics: {
    population: 2731571,
    seniorsPercentage: 15.8,
    averageHouseholdIncome: 78373,
    medianHouseholdIncome: 65829,
    populationDensity: 4334.4,
    averageHouseholdSize: 2.4
  },
  // --- 2. Tell TypeScript this array uses the Facility type ---
  facilities: [
    {
      name: "Toronto General Hospital",
      type: "hospital",
      address: "200 Elizabeth St, Toronto",
      location: { lat: 43.6591, lng: -79.3889 }
    },
    {
      name: "City Hall",
      type: "government",
      address: "100 Queen St W, Toronto",
      location: { lat: 43.6534, lng: -79.3841 }
    },
    {
      name: "Eaton Centre",
      type: "shopping",
      address: "220 Yonge St, Toronto",
      location: { lat: 43.6561, lng: -79.3809 }
    },
    {
      name: "University of Toronto",
      type: "education",
      address: "27 King's College Cir, Toronto",
      location: { lat: 43.6629, lng: -79.3957 }
    },
    {
      name: "Royal Ontario Museum",
      type: "museum",
      address: "100 Queens Park, Toronto",
      location: { lat: 43.6677, lng: -79.3948 }
    },
    {
      name: "St. Lawrence Market",
      type: "market",
      address: "93 Front St E, Toronto",
      location: { lat: 43.6487, lng: -79.3717 }
    },
    {
      name: "Mount Sinai Hospital",
      type: "hospital",
      address: "600 University Ave, Toronto",
      location: { lat: 43.6576, lng: -79.3905 }
    },
    {
      name: "Art Gallery of Ontario",
      type: "museum",
      address: "317 Dundas St W, Toronto",
      location: { lat: 43.6536, lng: -79.3925 }
    }
  ] as Facility[] // <-- 3. Add 'as Facility[]'
};