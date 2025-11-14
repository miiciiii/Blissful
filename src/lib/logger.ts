/**
 * Logger Utility
 * Simple logging utility for API requests, cache operations, and errors
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

class Logger {
  private shouldLog: boolean;

  constructor() {
    // Enable logging in development, configurable via env var
    this.shouldLog = process.env.NODE_ENV !== 'production' || process.env.ENABLE_LOGGING === 'true';
  }

  private formatMessage(level: LogLevel, message: string, data?: any): string {
    const timestamp = new Date().toISOString();
    const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
    return `[${timestamp}] [${level.toUpperCase()}] ${message}${dataStr}`;
  }

  info(message: string, data?: any): void {
    if (this.shouldLog) {
      console.log(this.formatMessage('info', message, data));
    }
  }

  warn(message: string, data?: any): void {
    if (this.shouldLog) {
      console.warn(this.formatMessage('warn', message, data));
    }
  }

  error(message: string, error?: any): void {
    if (this.shouldLog) {
      console.error(this.formatMessage('error', message, error));
      if (error?.stack) {
        console.error(error.stack);
      }
    }
  }

  debug(message: string, data?: any): void {
    if (this.shouldLog && process.env.NODE_ENV === 'development') {
      console.debug(this.formatMessage('debug', message, data));
    }
  }

  /**
   * Log API request
   */
  logRequest(method: string, url: string, params?: any): void {
    this.info(`API Request: ${method} ${url}`, params);
  }

  /**
   * Log API response
   */
  logResponse(url: string, status: number, duration?: number): void {
    const durationStr = duration ? ` (${duration}ms)` : '';
    this.info(`API Response: ${url} - Status: ${status}${durationStr}`);
  }

  /**
   * Log external API call
   */
  logExternalAPI(service: string, success: boolean, duration?: number): void {
    const status = success ? 'SUCCESS' : 'FAILURE';
    const durationStr = duration ? ` (${duration}ms)` : '';
    this.info(`External API [${service}]: ${status}${durationStr}`);
  }
}

// Export singleton instance
export const logger = new Logger();
