/**
 * Type definitions for API responses
 */

/**
 * Demographic Data Types
 */
export interface DemographicData {
  region: string;
  postalCode?: string;
  population: number;
  populationDensity?: number; // per square km
  seniorsPercentage?: number; // percentage of population 65+
  averageHouseholdIncome?: number;
  medianHouseholdIncome?: number;
  averageHouseholdSize?: number;
  ageGroups?: AgeGroup[];
  income?: IncomeData;
  metadata?: DemographicMetadata;
}

export interface AgeGroup {
  range: string;
  count: number;
  percentage?: number;
}

export interface IncomeData {
  median?: number;
  average?: number;
  distribution?: IncomeDistribution[];
}

export interface IncomeDistribution {
  bracket: string;
  count: number;
  percentage?: number;
}

export interface DemographicMetadata {
  source: string;
  lastUpdated?: string;
  timePeriod?: string;
  notes?: string;
}

/**
 * Facility Data Types
 */
export interface FacilityData {
  name: string;
  type: FacilityType;
  address: string;
  phone?: string;
  rating?: number;
  placeId: string;
  location?: {
    lat: number;
    lng: number;
  };
  openingHours?: string[];
  website?: string;
  photos?: string[];
}

export type FacilityType =
  | 'hospital'
  | 'clinic'
  | 'daycare'
  | 'nursing_home'
  | 'assisted_living'
  | 'care_facility'
  | 'other';

/**
 * API Request Query Parameters
 */
export interface DemographicQueryParams {
  postalCode?: string;
  region?: string;
  timePeriod?: string;
  lat?: number;
  lng?: number;
  [key: string]: string | number | undefined;
}

/**
 * Combined Location Data (Demographics + Facilities)
 */
export interface LocationData {
  postalCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  location: {
    city?: string;
    province?: string;
    formattedAddress: string;
  };
  demographics: DemographicData;
  facilities: FacilityData[];
  metadata: {
    timestamp: string;
    source: string;
  };
}

export interface FacilityQueryParams {
  location: string;
  radius?: string;
  type?: string;
  [key: string]: string | undefined;
}

/**
 * External API Response Types
 */

// Statistics Canada API Response
export interface StatCanResponse {
  object?: string;
  productId?: string;
  coordinate?: string;
  status?: string;
  vectorDataPoint?: Array<{
    refPer: string;
    value: number;
    decimals: number;
  }>;
  [key: string]: any;
}

// Google Places API Response
export interface GooglePlacesResponse {
  results: Array<{
    name: string;
    place_id: string;
    formatted_address: string;
    geometry: {
      location: {
        lat: number;
        lng: number;
      };
    };
    types: string[];
    rating?: number;
    user_ratings_total?: number;
    opening_hours?: {
      open_now: boolean;
      weekday_text?: string[];
    };
    formatted_phone_number?: string;
    website?: string;
    photos?: Array<{
      photo_reference: string;
      height: number;
      width: number;
    }>;
  }>;
  status: string;
  error_message?: string;
  next_page_token?: string;
}
