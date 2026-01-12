// @ts-ignore - Turf.js types issue with package.json exports
import * as turf from '@turf/turf';
import { MapFeature } from '../types';

/**
 * Check if two polygons overlap
 * Returns true if there's any intersection
 */
export function doPolygonsOverlap(
  feature1: MapFeature,
  feature2: MapFeature
): boolean {
  try {
    const intersection = turf.intersect(feature1, feature2);
    return intersection !== null && intersection.geometry.coordinates.length > 0;
  } catch (error) {
    return false;
  }
}

/**
 * Check if one polygon fully encloses another
 */
export function doesPolygonEnclose(
  outer: MapFeature,
  inner: MapFeature
): boolean {
  try {
    // Check if inner is completely within outer
    return turf.booleanWithin(inner, outer);
  } catch (error) {
    return false;
  }
}

/**
 * Trim overlapping areas from a new polygon against existing polygons
 * Uses Turf.js difference operation to remove overlapping areas
 */
export function trimOverlappingAreas(
  newFeature: MapFeature,
  existingFeatures: MapFeature[]
): MapFeature | null {
  let trimmedFeature = newFeature;
  
  // Only process polygonal features (polygon, rectangle, circle)
  const polygonalFeatures = existingFeatures.filter(
    (f) => f.properties.type === 'polygon' || 
           f.properties.type === 'rectangle' || 
           f.properties.type === 'circle'
  );
  
  for (const existing of polygonalFeatures) {
    try {
      // Check if there's an overlap
      if (doPolygonsOverlap(trimmedFeature, existing)) {
        // Use difference to remove the overlapping area
        const difference = turf.difference(trimmedFeature, existing);
        
        if (difference === null) {
          // New feature is completely contained, return null
          return null;
        }
        
        // Update the trimmed feature for next iteration
        trimmedFeature = {
          ...trimmedFeature,
          geometry: difference.geometry,
        } as MapFeature;
      }
    } catch (error) {
      console.warn('Error trimming overlap:', error);
      // Continue with next feature if this one fails
    }
  }
  
  // Check if the trimmed feature still has valid geometry
  if (trimmedFeature.geometry.type === 'Polygon') {
    const coords = (trimmedFeature.geometry as turf.Polygon).coordinates[0];
    if (coords.length < 4) {
      // Not enough points for a valid polygon
      return null;
    }
  }
  
  return trimmedFeature;
}

/**
 * Validate if a new polygon can be added (check for full enclosure)
 */
export function validatePolygonAddition(
  newFeature: MapFeature,
  existingFeatures: MapFeature[]
): { valid: boolean; reason?: string } {
  const polygonalFeatures = existingFeatures.filter(
    (f) => f.properties.type === 'polygon' || 
           f.properties.type === 'rectangle' || 
           f.properties.type === 'circle'
  );
  
  // Check if new feature fully encloses any existing feature
  for (const existing of polygonalFeatures) {
    if (doesPolygonEnclose(newFeature, existing)) {
      return {
        valid: false,
        reason: 'Cannot add polygon that fully encloses an existing polygon',
      };
    }
  }
  
  // Check if any existing feature fully encloses the new feature
  for (const existing of polygonalFeatures) {
    if (doesPolygonEnclose(existing, newFeature)) {
      return {
        valid: false,
        reason: 'Cannot add polygon that is fully enclosed by an existing polygon',
      };
    }
  }
  
  return { valid: true };
}

/**
 * Get a random color for a feature
 */
export function getRandomColor(): string {
  const colors = [
    '#3B82F6', // Blue
    '#10B981', // Green
    '#F59E0B', // Amber
    '#EF4444', // Red
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#06B6D4', // Cyan
    '#84CC16', // Lime
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}
