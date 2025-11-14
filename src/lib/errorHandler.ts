import { NextResponse } from 'next/server';
import { logger } from './logger';

/**
 * Standard API Error Response Structure
 */
export interface APIError {
  error: {
    message: string;
    code: string;
    details?: any;
    timestamp: string;
  };
}

/**
 * Error codes for different error types
 */
export enum ErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  EXTERNAL_API_ERROR = 'EXTERNAL_API_ERROR',
  CACHE_ERROR = 'CACHE_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  TIMEOUT = 'TIMEOUT',
  UNAUTHORIZED = 'UNAUTHORIZED',
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  MISSING_API_KEY = 'MISSING_API_KEY',
}

/**
 * Custom error class for API errors
 */
export class APIException extends Error {
  public code: ErrorCode;
  public statusCode: number;
  public details?: any;

  constructor(message: string, code: ErrorCode, statusCode: number = 500, details?: any) {
    super(message);
    this.name = 'APIException';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}

/**
 * Create standardized error response
 */
export function createErrorResponse(
  message: string,
  code: ErrorCode,
  statusCode: number = 500,
  details?: any
): NextResponse<APIError> {
  const errorResponse: APIError = {
    error: {
      message,
      code,
      details,
      timestamp: new Date().toISOString(),
    },
  };

  logger.error(`API Error: ${code} - ${message}`, { statusCode, details });

  return NextResponse.json(errorResponse, { status: statusCode });
}

/**
 * Handle caught errors and convert to API response
 */
export function handleError(error: unknown): NextResponse<APIError> {
  // Handle custom API exceptions
  if (error instanceof APIException) {
    return createErrorResponse(error.message, error.code, error.statusCode, error.details);
  }

  // Handle axios errors
  if (isAxiosError(error)) {
    const status = error.response?.status || 500;
    const message = error.response?.data?.message || error.message || 'External API request failed';

    return createErrorResponse(
      message,
      ErrorCode.EXTERNAL_API_ERROR,
      status >= 500 ? 502 : status, // Return 502 for upstream server errors
      {
        externalStatus: status,
        externalMessage: error.response?.data,
      }
    );
  }

  // Handle timeout errors
  if (error instanceof Error && error.message.includes('timeout')) {
    return createErrorResponse(
      'Request timeout',
      ErrorCode.TIMEOUT,
      504
    );
  }

  // Handle generic errors
  const message = error instanceof Error ? error.message : 'An unexpected error occurred';
  return createErrorResponse(
    message,
    ErrorCode.INTERNAL_SERVER_ERROR,
    500
  );
}

/**
 * Type guard for axios errors
 */
function isAxiosError(error: any): error is { response?: { status: number; data: any }; message: string } {
  return error?.isAxiosError === true || (error?.response !== undefined);
}

/**
 * Validate required environment variables
 */
export function validateEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new APIException(
      `Missing required environment variable: ${name}`,
      ErrorCode.MISSING_API_KEY,
      500
    );
  }
  return value;
}

/**
 * Validate request parameters
 */
export function validateParams(
  params: Record<string, any>,
  required: string[]
): void {
  const missing = required.filter(key => !params[key]);

  if (missing.length > 0) {
    throw new APIException(
      `Missing required parameters: ${missing.join(', ')}`,
      ErrorCode.VALIDATION_ERROR,
      400,
      { missingParams: missing }
    );
  }
}

/**
 * Sanitize user input to prevent injection attacks
 */
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>\"']/g, '') // Remove potentially dangerous characters
    .substring(0, 1000); // Limit length
}
