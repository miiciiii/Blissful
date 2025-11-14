import { NextRequest, NextResponse } from 'next/server';
import { demographicService } from '@/lib/services/demographicService';
import { cacheManager } from '@/lib/cache';
import { handleError, sanitizeInput } from '@/lib/errorHandler';
import { logger } from '@/lib/logger';
import { DemographicData, DemographicQueryParams } from '@/types/api';

/**
 * GET /api/getDemographicData
 *
 * Retrieves demographic information from Statistics Canada
 *
 * Query Parameters:
 * - postalCode (optional): Canadian postal code (e.g., "M5H 2N2")
 * - region (optional): Geographic region (e.g., "Toronto", "Vancouver")
 * - timePeriod (optional): Time period for the data (e.g., "2023")
 *
 * Response includes:
 * - Population
 * - Seniors percentage (65+)
 * - Average household income
 * - Population density
 * - Average household size
 *
 * Response:
 * {
 *   "region": "Toronto",
 *   "postalCode": "M5H 2N2",
 *   "population": 123456,
 *   "seniorsPercentage": 15.2,
 *   "averageHouseholdIncome": 75000,
 *   "populationDensity": 4500,
 *   "averageHouseholdSize": 2.3,
 *   ...
 * }
 */
export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Extract and sanitize query parameters
    const searchParams = request.nextUrl.searchParams;
    const postalCode = searchParams.get('postalCode');
    const region = searchParams.get('region');
    const timePeriod = searchParams.get('timePeriod');

    logger.logRequest('GET', '/api/getDemographicData', { postalCode, region, timePeriod });

    // Generate cache key
    const cacheKey = cacheManager.generateKey('demographic', {
      postalCode: postalCode || '',
      region: region || '',
      timePeriod: timePeriod || '',
    });

    // Check cache first
    const cachedData = cacheManager.get<DemographicData>(cacheKey);
    if (cachedData) {
      const duration = Date.now() - startTime;
      logger.logResponse('/api/getDemographicData', 200, duration);
      return NextResponse.json(cachedData);
    }

    // Fetch demographic data
    let data: DemographicData;

    if (postalCode) {
      // Use postal code to fetch data
      data = await demographicService.fetchDemographicDataByPostalCode(
        sanitizeInput(postalCode)
      );
    } else {
      // Use region or other parameters
      const params: DemographicQueryParams = {
        region: region ? sanitizeInput(region) : undefined,
        timePeriod: timePeriod ? sanitizeInput(timePeriod) : undefined,
      };
      data = await demographicService.fetchDemographicData(params);
    }

    // Cache the result
    cacheManager.set(cacheKey, data);

    // Log response
    const duration = Date.now() - startTime;
    logger.logResponse('/api/getDemographicData', 200, duration);

    return NextResponse.json(data);
  } catch (error) {
    const duration = Date.now() - startTime;
    logger.error('Error in /api/getDemographicData', { error, duration });
    return handleError(error);
  }
}

/**
 * GET /api/getDemographicData/health
 * Health check endpoint
 */
export async function HEAD() {
  return new NextResponse(null, { status: 200 });
}
