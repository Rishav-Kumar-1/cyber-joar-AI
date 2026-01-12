// @ts-ignore - Turf.js types issue with package.json exports
import * as turf from '@turf/turf';
import { MapFeature } from '../types';

export interface Statistics {
  totalFeatures: number;
  byType: Record<string, number>;
  totalArea: number; // in square kilometers
  totalLength: number; // in kilometers
}

/**
 * Calculate statistics for all features
 */
export function calculateStatistics(features: MapFeature[]): Statistics {
  const stats: Statistics = {
    totalFeatures: features.length,
    byType: {},
    totalArea: 0,
    totalLength: 0,
  };

  features.forEach((feature) => {
    // Count by type
    const type = feature.properties.type;
    stats.byType[type] = (stats.byType[type] || 0) + 1;

    // Calculate area for polygons
    if (
      feature.geometry.type === 'Polygon' ||
      feature.geometry.type === 'MultiPolygon'
    ) {
      try {
        const area = turf.area(feature) / 1000000; // Convert to km²
        stats.totalArea += area;
      } catch (error) {
        console.warn('Error calculating area:', error);
      }
    }

    // Calculate length for line strings
    if (
      feature.geometry.type === 'LineString' ||
      feature.geometry.type === 'MultiLineString'
    ) {
      try {
        const length = turf.length(feature, { units: 'kilometers' });
        stats.totalLength += length;
      } catch (error) {
        console.warn('Error calculating length:', error);
      }
    }
  });

  return stats;
}
