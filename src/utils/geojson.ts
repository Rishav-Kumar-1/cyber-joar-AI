import { FeatureCollection } from 'geojson';
import { MapFeature } from '../types';

/**
 * Export all features as GeoJSON FeatureCollection
 */
export function exportToGeoJSON(features: MapFeature[]): FeatureCollection {
  const featureCollection: FeatureCollection = {
    type: 'FeatureCollection',
    features: features.map((feature) => ({
      type: 'Feature',
      geometry: feature.geometry,
      properties: {
        type: feature.properties.type,
        name: feature.properties.name || `${feature.properties.type}_${feature.id.slice(0, 8)}`,
        color: feature.properties.color,
        createdAt: feature.properties.createdAt,
      },
    })),
  };
  
  return featureCollection;
}

/**
 * Download GeoJSON as a file
 */
export function downloadGeoJSON(geojson: FeatureCollection, filename: string = 'map-features.geojson'): void {
  const dataStr = JSON.stringify(geojson, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
