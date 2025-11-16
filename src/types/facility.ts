export type Facility = {
  name: string;
  type: string;
  address: string;
  location: { lat: number; lng: number };
  website?: string; 
};

export type LocationData = {
  postalCode: string;
  coordinates: { lat: number; lng: number };
  location: { city: string; province: string };
  demographics: {
    population: number;
    seniorsPercentage: number;
    averageHouseholdIncome: number;
    medianHouseholdIncome: number;
    populationDensity: number;
    averageHouseholdSize: number;
  };
  facilities: Facility[];
};