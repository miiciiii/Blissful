import { NextRequest, NextResponse } from 'next/server';
import { facilityService } from '@/lib/services/facilityService';
import { cacheManager } from '@/lib/cache';
import { handleError, sanitizeInput, validateParams, APIException, ErrorCode } from '@/lib/errorHandler';
import { logger } from '@/lib/logger';
import { FacilityData, FacilityQueryParams } from '@/types/api';

/**
 * GET /api/getFacilityData
 *
 * Retrieves care-related facility information using OpenStreetMap
 *
 * Query Parameters:
 * - location OR postalCode (required): Canadian postal code, city, or lat,lng coordinates
 *   Examples: "M5H 2N2", "Toronto", "43.65,-79.38"
 * - radius (optional): Search radius in meters (default: 5000, max: 50000)
 * - type (optional): Facility type (hospital, clinic, daycare, nursing_home, assisted_living, etc.)
 *
 * Response:
 * [
 *   {
 *     "name": "Sample Hospital",
 *     "type": "hospital",
 *     "address": "123 Example Street",
 *     "phone": "123-456-7890",
 *     "placeId": "osm-123",
 *     "location": { "lat": 43.65, "lng": -79.38 },
 *     "website": "https://example.com"
 *   }
 * ]
 */
export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Extract and sanitize query parameters
    const searchParams = request.nextUrl.searchParams;

    // Accept both 'location' and 'postalCode' for consistency across APIs
    const location = searchParams.get('location') || searchParams.get('postalCode') || '';

    const params: FacilityQueryParams = {
      location: location,
      radius: searchParams.get('radius') ? sanitizeInput(searchParams.get('radius')!) : undefined,
      type: searchParams.get('type') ? sanitizeInput(searchParams.get('type')!) : undefined,
    };

    // Add any additional query parameters
    searchParams.forEach((value, key) => {
      if (key !== 'location' && key !== 'postalCode' && key !== 'radius' && key !== 'type') {
        params[key] = sanitizeInput(value);
      }
    });

    logger.logRequest('GET', '/api/getFacilityData', params);

    // Validate required parameters
    try {
      validateParams(params, ['location']);
    } catch (validationError) {
      throw validationError;
    }

    // Sanitize location parameter
    params.location = sanitizeInput(params.location);

    // Validate radius if provided
    if (params.radius) {
      const radiusNum = parseInt(params.radius, 10);
      if (isNaN(radiusNum) || radiusNum < 0 || radiusNum > 50000) {
        throw new APIException(
          'Radius must be a number between 0 and 50000 meters',
          ErrorCode.VALIDATION_ERROR,
          400
        );
      }
    }

    // Generate cache key
    const cacheKey = cacheManager.generateKey('facility', params);

    // Check cache first
    const cachedData = cacheManager.get<FacilityData[]>(cacheKey);
    if (cachedData) {
      const duration = Date.now() - startTime;
      logger.logResponse('/api/getFacilityData', 200, duration);
      return NextResponse.json(cachedData);
    }

    // Fetch data from Google Places
    const data = await facilityService.fetchFacilityData(params);

    // Cache the result
    cacheManager.set(cacheKey, data);

    // Log response
    const duration = Date.now() - startTime;
    logger.logResponse('/api/getFacilityData', 200, duration);

    return NextResponse.json(data);
  } catch (error) {
    const duration = Date.now() - startTime;
    logger.error('Error in /api/getFacilityData', { error, duration });
    return handleError(error);
  }
}

/**
 * GET /api/getFacilityData/health
 * Health check endpoint
 */
export async function HEAD() {
  return new NextResponse(null, { status: 200 });
}
