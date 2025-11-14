import axios from 'axios';
import { logger } from '../logger';
import { APIException, ErrorCode } from '../errorHandler';

/**
 * Geocoding coordinates
 */
export interface GeocodingResult {
  lat: number;
  lng: number;
  formattedAddress: string;
  city?: string;
  province?: string;
  country?: string;
  postalCode?: string;
}

/**
 * Nominatim (OpenStreetMap) Geocoding API Response
 */
interface NominatimResponse {
  lat: string;
  lon: string;
  display_name: string;
  address?: {
    city?: string;
    town?: string;
    municipality?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
}

/**
 * Free Geocoding Service using OpenStreetMap Nominatim
 * Converts postal codes to latitude/longitude coordinates
 * 100% FREE - No API key required
 */
export class GeocodingService {
  private readonly baseURL: string = 'https://nominatim.openstreetmap.org/search';
  private readonly timeout: number = 30000;

  constructor() {
    // No API key needed for Nominatim!
  }

  /**
   * Validate Canadian postal code format
   */
  validateCanadianPostalCode(postalCode: string): boolean {
    // Canadian postal code format: A1A 1A1 (with or without space)
    const postalCodeRegex = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
    return postalCodeRegex.test(postalCode);
  }

  /**
   * Normalize Canadian postal code format
   */
  normalizePostalCode(postalCode: string): string {
    // Remove spaces and hyphens, convert to uppercase
    const normalized = postalCode.replace(/[\s-]/g, '').toUpperCase();
    // Add space in the middle: A1A1A1 -> A1A 1A1
    return `${normalized.slice(0, 3)} ${normalized.slice(3)}`;
  }

  /**
   * Convert postal code to coordinates using OpenStreetMap Nominatim (FREE)
   */
  async geocodePostalCode(postalCode: string): Promise<GeocodingResult> {
    const startTime = Date.now();

    try {
      // Validate postal code format
      if (!this.validateCanadianPostalCode(postalCode)) {
        throw new APIException(
          'Invalid Canadian postal code format. Expected format: A1A 1A1',
          ErrorCode.VALIDATION_ERROR,
          400,
          { postalCode }
        );
      }

      const normalizedPostalCode = this.normalizePostalCode(postalCode);
      logger.logRequest('GET', this.baseURL, { postalCode: normalizedPostalCode });

      // Use OpenStreetMap Nominatim (FREE)
      const response = await axios.get<NominatimResponse[]>(this.baseURL, {
        params: {
          q: `${normalizedPostalCode}, Canada`,
          format: 'json',
          addressdetails: 1,
          limit: 1,
        },
        timeout: this.timeout,
        headers: {
          'User-Agent': 'Blissful-API/1.0', // Nominatim requires User-Agent
        },
      });

      const duration = Date.now() - startTime;

      if (!response.data || response.data.length === 0) {
        logger.logExternalAPI('OSM Nominatim', false, duration);
        throw new APIException(
          `Postal code not found: ${normalizedPostalCode}`,
          ErrorCode.NOT_FOUND,
          404
        );
      }

      logger.logExternalAPI('OSM Nominatim', true, duration);

      const result = response.data[0];

      // Extract city name (could be in city, town, or municipality field)
      const city = result.address?.city || result.address?.town || result.address?.municipality;
      const province = result.address?.state;

      return {
        lat: parseFloat(result.lat),
        lng: parseFloat(result.lon),
        formattedAddress: result.display_name,
        city,
        province,
        country: result.address?.country,
        postalCode: result.address?.postcode,
      };
    } catch (error) {
      const duration = Date.now() - startTime;

      if (axios.isAxiosError(error)) {
        logger.logExternalAPI('OSM Nominatim', false, duration);

        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
          throw new APIException(
            'Geocoding request timed out',
            ErrorCode.TIMEOUT,
            504
          );
        }
      }

      throw error;
    }
  }

  /**
   * Get Census Subdivision (CSD) code from coordinates
   * This can be used to query Statistics Canada data
   */
  async getCSDFromCoordinates(lat: number, lng: number): Promise<string | null> {
    // This would require additional geocoding or a Canadian-specific geocoding service
    // For now, we'll use the city/province information
    // In production, you might want to use Statistics Canada's geocoding service
    // or maintain a mapping of postal codes to CSD codes

    logger.info('CSD lookup not yet implemented, using coordinates for now');
    return null;
  }
}

export const geocodingService = new GeocodingService();
