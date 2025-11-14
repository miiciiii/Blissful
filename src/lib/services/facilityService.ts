import axios from 'axios';
import { FacilityData, FacilityType, FacilityQueryParams } from '@/types/api';
import { logger } from '../logger';
import { APIException, ErrorCode } from '../errorHandler';
import { geocodingService } from './geocodingService';

/**
 * OpenStreetMap Overpass API Response
 */
interface OverpassResponse {
  elements: Array<{
    type: string;
    id: number;
    lat: number;
    lon: number;
    tags?: {
      name?: string;
      amenity?: string;
      healthcare?: string;
      'addr:street'?: string;
      'addr:housenumber'?: string;
      'addr:city'?: string;
      phone?: string;
      website?: string;
      [key: string]: string | undefined;
    };
  }>;
}

/**
 * Free Facility Service using OpenStreetMap Overpass API
 * 100% FREE - No API key required
 */
export class FacilityService {
  private readonly baseURL: string = 'https://overpass-api.de/api/interpreter';
  private readonly timeout: number = 30000; // 30 seconds

  constructor() {
    // No API key needed!
  }

  /**
   * Fetch facility data from OpenStreetMap Overpass API (FREE)
   */
  async fetchFacilityData(params: FacilityQueryParams): Promise<FacilityData[]> {
    const startTime = Date.now();

    try {
      logger.logRequest('POST', this.baseURL, params);

      // Parse location to get coordinates (now supports postal codes)
      const { lat, lng, radius } = await this.parseLocation(params);

      // Build Overpass QL query
      const query = this.buildOverpassQuery(lat, lng, parseInt(radius), params.type);

      // Make request to Overpass API
      const response = await axios.post<OverpassResponse>(
        this.baseURL,
        `data=${encodeURIComponent(query)}`,
        {
          timeout: this.timeout,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      const duration = Date.now() - startTime;
      logger.logExternalAPI('OSM Overpass', true, duration);

      // Transform the response to our standard format
      return this.transformOverpassResponse(response.data);
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.logExternalAPI('OSM Overpass', false, duration);

      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
          throw new APIException(
            'Facility search request timed out',
            ErrorCode.TIMEOUT,
            504
          );
        }
      }

      throw error;
    }
  }

  /**
   * Parse location parameter to extract lat, lng, and radius
   * Now supports both lat,lng coordinates and postal codes
   */
  private async parseLocation(params: FacilityQueryParams): Promise<{ lat: number; lng: number; radius: string }> {
    const location = params.location;
    const radius = params.radius || '5000';

    // Check if location is in lat,lng format
    if (this.isLatLng(location)) {
      const [lat, lng] = location.split(',').map(parseFloat);
      return { lat, lng, radius };
    }

    // If not coordinates, assume it's a postal code or address - geocode it
    try {
      logger.info(`Geocoding location: ${location}`);
      const geocodeResult = await geocodingService.geocodePostalCode(location);
      return {
        lat: geocodeResult.lat,
        lng: geocodeResult.lng,
        radius
      };
    } catch (error) {
      throw new APIException(
        `Unable to geocode location: ${location}. Please provide a valid postal code or lat,lng coordinates.`,
        ErrorCode.VALIDATION_ERROR,
        400
      );
    }
  }

  /**
   * Build Overpass QL query for facility search
   */
  private buildOverpassQuery(lat: number, lng: number, radiusMeters: number, type?: string): string {
    // Map our facility types to OSM tags
    const osmFilters = this.getOSMFilters(type);

    // Build Overpass QL query
    // Search for nodes, ways, and relations within radius
    const queries = osmFilters.map(filter => {
      if (filter.includes('healthcare')) {
        return `node["healthcare"](around:${radiusMeters},${lat},${lng});`;
      }
      return `node["amenity"="${filter}"](around:${radiusMeters},${lat},${lng});`;
    }).join('\n  ');

    return `[out:json][timeout:25];
(
  ${queries}
);
out body;
>;
out skel qt;`;
  }

  /**
   * Get OSM tag filters based on facility type
   */
  private getOSMFilters(type?: string): string[] {
    const filterMap: Record<string, string[]> = {
      'hospital': ['hospital', 'clinic'],
      'clinic': ['clinic', 'doctors', 'pharmacy'],
      'daycare': ['kindergarten', 'childcare'],
      'nursing_home': ['nursing_home', 'healthcare'],
      'assisted_living': ['social_facility'],
      'care_facility': ['hospital', 'clinic', 'nursing_home', 'social_facility'],
    };

    if (type && filterMap[type]) {
      return filterMap[type];
    }

    // Default: search for all healthcare facilities
    return ['hospital', 'clinic', 'doctors', 'pharmacy', 'nursing_home', 'social_facility'];
  }


  /**
   * Check if location is in lat,lng format
   */
  private isLatLng(location: string): boolean {
    return /^-?\d+\.?\d*,-?\d+\.?\d*$/.test(location);
  }


  /**
   * Transform Overpass API response to our standard format
   */
  private transformOverpassResponse(data: OverpassResponse): FacilityData[] {
    if (!data.elements || data.elements.length === 0) {
      return [];
    }

    return data.elements
      .filter(element => element.tags && element.tags.name) // Only include named facilities
      .map((element) => {
        const tags = element.tags!;

        // Build address from available tags
        const addressParts = [
          tags['addr:housenumber'],
          tags['addr:street'],
          tags['addr:city'],
        ].filter(Boolean);
        const address = addressParts.join(', ') || 'Address not available';

        // Determine facility type
        const amenity = tags.amenity || tags.healthcare || 'other';
        const facilityType = this.mapOSMTypeToFacilityType(amenity);

        const facility: FacilityData = {
          name: tags.name || 'Unnamed Facility',
          type: facilityType,
          address,
          placeId: `osm-${element.id}`,
          location: {
            lat: element.lat,
            lng: element.lon,
          },
        };

        // Add optional fields if available
        if (tags.phone) {
          facility.phone = tags.phone;
        }

        if (tags.website) {
          facility.website = tags.website;
        }

        return facility;
      });
  }

  /**
   * Map OSM amenity/healthcare tags to our FacilityType
   */
  private mapOSMTypeToFacilityType(osmType: string): FacilityType {
    const typeMap: Record<string, FacilityType> = {
      'hospital': 'hospital',
      'clinic': 'clinic',
      'doctors': 'clinic',
      'pharmacy': 'clinic',
      'kindergarten': 'daycare',
      'childcare': 'daycare',
      'nursing_home': 'nursing_home',
      'social_facility': 'assisted_living',
    };

    return typeMap[osmType] || 'other';
  }
}

export const facilityService = new FacilityService();
