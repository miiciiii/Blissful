import NodeCache from 'node-cache';
import { logger } from './logger';

/**
 * Cache Manager
 * Provides centralized caching functionality with automatic TTL management
 */
class CacheManager {
  private cache: NodeCache;
  private defaultTTL: number = 3600; // 1 hour in seconds

  constructor(ttlSeconds: number = 3600) {
    this.cache = new NodeCache({
      stdTTL: ttlSeconds,
      checkperiod: 600, // Check for expired keys every 10 minutes
      useClones: false, // Improve performance by not cloning objects
    });
    this.defaultTTL = ttlSeconds;

    // Log cache statistics periodically
    this.cache.on('expired', (key: string) => {
      logger.debug(`Cache key expired: ${key}`);
    });
  }

  /**
   * Generate a cache key from parameters
   */
  generateKey(prefix: string, params: Record<string, any>): string {
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}:${params[key]}`)
      .join('|');
    return `${prefix}:${sortedParams}`;
  }

  /**
   * Get value from cache
   */
  get<T>(key: string): T | undefined {
    const value = this.cache.get<T>(key);
    if (value !== undefined) {
      logger.info(`Cache HIT: ${key}`);
    } else {
      logger.info(`Cache MISS: ${key}`);
    }
    return value;
  }

  /**
   * Set value in cache
   */
  set<T>(key: string, value: T, ttl?: number): boolean {
    const success = this.cache.set(key, value, ttl || this.defaultTTL);
    if (success) {
      logger.info(`Cache SET: ${key} (TTL: ${ttl || this.defaultTTL}s)`);
    }
    return success;
  }

  /**
   * Delete value from cache
   */
  delete(key: string): number {
    const deleted = this.cache.del(key);
    if (deleted > 0) {
      logger.info(`Cache DELETE: ${key}`);
    }
    return deleted;
  }

  /**
   * Clear all cache entries
   */
  flush(): void {
    this.cache.flushAll();
    logger.info('Cache FLUSH: All entries cleared');
  }

  /**
   * Get cache statistics
   */
  getStats() {
    return this.cache.getStats();
  }
}

// Export singleton instance
export const cacheManager = new CacheManager();
