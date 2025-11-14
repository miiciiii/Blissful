import { NextRequest, NextResponse } from 'next/server';
import { geocodingService } from '@/lib/services/geocodingService';
import { demographicService } from '@/lib/services/demographicService';
import { facilityService } from '@/lib/services/facilityService';
import { cacheManager } from '@/lib/cache';
import { handleError, sanitizeInput, validateParams } from '@/lib/errorHandler';
import { logger } from '@/lib/logger';
import { LocationData } from '@/types/api';

/**
 * GET /api/getLocationData
 *
 * Main endpoint that accepts a Canadian postal code and returns:
 * - Demographic data (seniors %, income, population, density, household size)
 * - Nearby care facilities
 *
 * Query Parameters:
 * - postalCode (required): Canadian postal code (e.g., "M5H 2N2")
 * - radius (optional): Search radius for facilities in meters (default: 5000)
 * - facilityType (optional): Type of facility to search for (default: all care facilities)
 *
 * Response:
 * {
 *   "postalCode": "M5H 2N2",
 *   "coordinates": { "lat": 43.65, "lng": -79.38 },
 *   "location": { "city": "Toronto", "province": "ON", "formattedAddress": "..." },
 *   "demographics": {
 *     "population": 123456,
 *     "seniorsPercentage": 15.2,
 *     "averageHouseholdIncome": 75000,
 *     "populationDensity": 4500,
 *     "averageHouseholdSize": 2.3,
 *     ...
 *   },
 *   "facilities": [...]
 * }
 */
export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Extract and sanitize query parameters
    const searchParams = request.nextUrl.searchParams;
    const postalCode = searchParams.get('postalCode');
    const radius = searchParams.get('radius') || '5000';
    const facilityType = searchParams.get('facilityType');

    logger.logRequest('GET', '/api/getLocationData', { postalCode, radius, facilityType });

    // Validate required parameters
    validateParams({ postalCode }, ['postalCode']);

    const sanitizedPostalCode = sanitizeInput(postalCode!);

    // Generate cache key
    const cacheKey = cacheManager.generateKey('location', {
      postalCode: sanitizedPostalCode,
      radius,
      facilityType: facilityType || 'all',
    });

    // Check cache first
    const cachedData = cacheManager.get<LocationData>(cacheKey);
    if (cachedData) {
      const duration = Date.now() - startTime;
      logger.logResponse('/api/getLocationData', 200, duration);
      return NextResponse.json(cachedData);
    }

    // Step 1: Geocode the postal code to get coordinates and location info
    const geocodeResult = await geocodingService.geocodePostalCode(sanitizedPostalCode);

    // Step 2: Fetch demographic data
    const demographics = await demographicService.fetchDemographicDataByPostalCode(
      sanitizedPostalCode
    );

    // Step 3: Fetch nearby facilities from OpenStreetMap
    const facilities = await facilityService.fetchFacilityData({
      location: `${geocodeResult.lat},${geocodeResult.lng}`,
      radius,
      type: facilityType || undefined,
    });

    // Combine all data
    const locationData: LocationData = {
      postalCode: sanitizedPostalCode,
      coordinates: {
        lat: geocodeResult.lat,
        lng: geocodeResult.lng,
      },
      location: {
        city: geocodeResult.city,
        province: geocodeResult.province,
        formattedAddress: geocodeResult.formattedAddress,
      },
      demographics,
      facilities,
      metadata: {
        timestamp: new Date().toISOString(),
        source: 'Statistics Canada & OpenStreetMap',
      },
    };

    // Cache the result
    cacheManager.set(cacheKey, locationData);

    // Log response
    const duration = Date.now() - startTime;
    logger.logResponse('/api/getLocationData', 200, duration);

    return NextResponse.json(locationData);
  } catch (error) {
    const duration = Date.now() - startTime;
    logger.error('Error in /api/getLocationData', { error, duration });
    return handleError(error);
  }
}
