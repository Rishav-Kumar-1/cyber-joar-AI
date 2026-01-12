// @ts-ignore - Turf.js types issue with package.json exports
import * as turf from '@turf/turf';
import { MapFeature, FeatureType } from '../types';
import { getRandomColor } from './geometry';

/**
 * Create a unique ID for a feature
 */
export function createFeatureId(): string {
  return `feature_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Create a MapFeature from geometry and type
 */
export function createMapFeature(
  geometry: turf.Geometry,
  type: FeatureType,
  color?: string
): MapFeature {
  return {
    id: createFeatureId(),
    type: 'Feature',
    geometry,
    properties: {
      type,
      color: color || getRandomColor(),
      createdAt: new Date().toISOString(),
    },
  };
}

/**
 * Convert Leaflet LatLng to Turf Point coordinates [lng, lat]
 */
export function latLngToCoordinates(lat: number, lng: number): [number, number] {
  return [lng, lat];
}

/**
 * Convert Turf coordinates [lng, lat] to Leaflet LatLng
 */
export function coordinatesToLatLng(coords: [number, number]): { lat: number; lng: number } {
  return { lat: coords[1], lng: coords[0] };
}
