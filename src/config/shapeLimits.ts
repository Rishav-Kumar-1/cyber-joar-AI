/**
 * Dynamic configuration for maximum shapes per type
 * Easily adjustable limits for each feature type
 */
export interface ShapeLimits {
  polygon: number;
  rectangle: number;
  circle: number;
  lineString: number;
}

export const DEFAULT_SHAPE_LIMITS: ShapeLimits = {
  polygon: 10,
  rectangle: 5,
  circle: 5,
  lineString: 20, // LineStrings can overlap, so higher limit
};

/**
 * Update these values to change the maximum allowed shapes per type
 * The application will enforce these limits during drawing
 */
export const SHAPE_LIMITS: ShapeLimits = {
  ...DEFAULT_SHAPE_LIMITS,
  // Customize limits here:
  // polygon: 15,
  // rectangle: 8,
  // circle: 8,
  // lineString: 25,
};
