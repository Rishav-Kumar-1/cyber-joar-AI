import { Feature, Geometry } from 'geojson';

/**
 * Supported drawing tool types
 */
export type DrawingTool = 'polygon' | 'rectangle' | 'circle' | 'lineString' | null;

/**
 * Feature type identifier for GeoJSON properties
 */
export type FeatureType = 'polygon' | 'rectangle' | 'circle' | 'lineString';

/**
 * Extended GeoJSON Feature with application-specific properties
 */
export interface MapFeature extends Feature {
  id: string;
  properties: {
    type: FeatureType;
    name?: string;
    color?: string;
    createdAt: string;
  };
}

/**
 * Drawing state for managing active drawing operations
 */
export interface DrawingState {
  tool: DrawingTool;
  isDrawing: boolean;
  tempFeature: MapFeature | null;
}
