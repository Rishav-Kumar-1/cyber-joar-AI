import { useEffect, useRef, useState } from 'react';
import { useMap } from 'react-leaflet';
import { LatLng } from 'leaflet';
// @ts-ignore - Turf.js types issue with package.json exports
import * as turf from '@turf/turf';
import { useMapStore } from '../store/mapStore';
import { DrawingTool, MapFeature, FeatureType } from '../types';
import {
  createMapFeature,
  latLngToCoordinates,
} from '../utils/drawing';
import {
  trimOverlappingAreas,
  validatePolygonAddition,
} from '../utils/geometry';

/**
 * Handles all drawing interactions on the map
 * Manages mouse events for drawing different feature types
 */
export function DrawingHandler() {
  const map = useMap();
  const drawingTool = useMapStore((state) => state.drawingTool);
  const isDrawing = useMapStore((state) => state.isDrawing);
  const features = useMapStore((state) => state.features);
  const setDrawingTool = useMapStore((state) => state.setDrawingTool);
  const setIsDrawing = useMapStore((state) => state.setIsDrawing);
  const setTempFeature = useMapStore((state) => state.setTempFeature);
  const addFeature = useMapStore((state) => state.addFeature);
  const canAddFeature = useMapStore((state) => state.canAddFeature);

  const [startPoint, setStartPoint] = useState<LatLng | null>(null);
  const [currentPoints, setCurrentPoints] = useState<LatLng[]>([]);
  const isDrawingRef = useRef(false);

  // Reset drawing state when tool changes
  useEffect(() => {
    if (!drawingTool) {
      setIsDrawing(false);
      setTempFeature(null);
      setStartPoint(null);
      setCurrentPoints([]);
      isDrawingRef.current = false;
    }
  }, [drawingTool, setIsDrawing, setTempFeature]);

  useEffect(() => {
    if (!drawingTool) return;

    const handleMapClick = (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      const latlng = new LatLng(lat, lng);

      if (drawingTool === 'polygon' || drawingTool === 'lineString') {
        handlePolygonOrLineStringClick(latlng);
      } else if (drawingTool === 'rectangle') {
        handleRectangleClick(latlng);
      } else if (drawingTool === 'circle') {
        handleCircleClick(latlng);
      }
    };

    const handleMouseMove = (e: L.LeafletMouseEvent) => {
      if (!isDrawingRef.current) return;

      const { lat, lng } = e.latlng;
      const currentLatLng = new LatLng(lat, lng);

      if (drawingTool === 'polygon' || drawingTool === 'lineString') {
        updatePolygonOrLineStringPreview(currentLatLng);
      } else if (drawingTool === 'rectangle') {
        updateRectanglePreview(currentLatLng);
      } else if (drawingTool === 'circle') {
        updateCirclePreview(currentLatLng);
      }
    };

    const handleDoubleClick = () => {
      if (drawingTool === 'polygon' || drawingTool === 'lineString') {
        finishPolygonOrLineString();
      }
    };

    map.on('click', handleMapClick);
    map.on('mousemove', handleMouseMove);
    map.on('dblclick', handleDoubleClick);

    return () => {
      map.off('click', handleMapClick);
      map.off('mousemove', handleMouseMove);
      map.off('dblclick', handleDoubleClick);
    };
  }, [drawingTool, map, startPoint, currentPoints, features]);

  const handlePolygonOrLineStringClick = (latlng: LatLng) => {
    if (!isDrawingRef.current) {
      // Start drawing
      isDrawingRef.current = true;
      setIsDrawing(true);
      setStartPoint(latlng);
      setCurrentPoints([latlng]);
    } else {
      // Add point
      setCurrentPoints((prev) => [...prev, latlng]);
    }
  };

  const updatePolygonOrLineStringPreview = (currentLatLng: LatLng) => {
    if (currentPoints.length === 0) return;

    const allPoints = [...currentPoints, currentLatLng];
    const coords = allPoints.map((p) => latLngToCoordinates(p.lat, p.lng));

    let geometry: turf.Geometry;
    if (drawingTool === 'lineString') {
      geometry = turf.lineString(coords).geometry;
    } else {
      // Close polygon
      const closedCoords = [...coords, coords[0]];
      geometry = turf.polygon([closedCoords]).geometry;
    }

    const tempFeature = createMapFeature(geometry, drawingTool as FeatureType);
    setTempFeature(tempFeature);
  };

  const finishPolygonOrLineString = () => {
    if (currentPoints.length < (drawingTool === 'lineString' ? 2 : 3)) {
      // Not enough points
      resetDrawing();
      return;
    }

    const coords = currentPoints.map((p) => latLngToCoordinates(p.lat, p.lng));

    let geometry: turf.Geometry;
    if (drawingTool === 'lineString') {
      geometry = turf.lineString(coords).geometry;
    } else {
      const closedCoords = [...coords, coords[0]];
      geometry = turf.polygon([closedCoords]).geometry;
    }

    finalizeFeature(geometry, drawingTool as FeatureType);
  };

  const handleRectangleClick = (latlng: LatLng) => {
    if (!isDrawingRef.current) {
      isDrawingRef.current = true;
      setIsDrawing(true);
      setStartPoint(latlng);
      // Show initial preview (point rectangle)
      updateRectanglePreview(latlng);
    } else {
      // Finish rectangle
      if (startPoint) {
        const coords = createRectangleCoords(startPoint, latlng);
        const geometry = turf.polygon([coords]).geometry;
        finalizeFeature(geometry, 'rectangle');
      }
    }
  };

  const updateRectanglePreview = (currentLatLng: LatLng) => {
    if (!startPoint) return;

    const coords = createRectangleCoords(startPoint, currentLatLng);
    const geometry = turf.polygon([coords]).geometry;
    const tempFeature = createMapFeature(geometry, 'rectangle');
    setTempFeature(tempFeature);
  };

  const handleCircleClick = (latlng: LatLng) => {
    if (!isDrawingRef.current) {
      isDrawingRef.current = true;
      setIsDrawing(true);
      setStartPoint(latlng);
      // Show initial preview (minimal circle)
      const minRadius = 0.001; // 1 meter
      const geometry = turf.circle(
        latLngToCoordinates(latlng.lat, latlng.lng),
        minRadius,
        { steps: 64, units: 'kilometers' }
      ).geometry;
      const tempFeature = createMapFeature(geometry, 'circle');
      setTempFeature(tempFeature);
    } else {
      // Finish circle
      if (startPoint) {
        const radius = turf.distance(
          turf.point(latLngToCoordinates(startPoint.lat, startPoint.lng)),
          turf.point(latLngToCoordinates(latlng.lat, latlng.lng)),
          { units: 'kilometers' }
        );
        const geometry = turf.circle(
          latLngToCoordinates(startPoint.lat, startPoint.lng),
          radius,
          { steps: 64, units: 'kilometers' }
        ).geometry;
        finalizeFeature(geometry, 'circle');
      }
    }
  };

  const updateCirclePreview = (currentLatLng: LatLng) => {
    if (!startPoint) return;

    const radius = turf.distance(
      turf.point(latLngToCoordinates(startPoint.lat, startPoint.lng)),
      turf.point(latLngToCoordinates(currentLatLng.lat, currentLatLng.lng)),
      { units: 'kilometers' }
    );
    const geometry = turf.circle(
      latLngToCoordinates(startPoint.lat, startPoint.lng),
      radius,
      { steps: 64, units: 'kilometers' }
    ).geometry;
    const tempFeature = createMapFeature(geometry, 'circle');
    setTempFeature(tempFeature);
  };

  const createRectangleCoords = (start: LatLng, end: LatLng): [number, number][] => {
    const startCoord = latLngToCoordinates(start.lat, start.lng);
    const endCoord = latLngToCoordinates(end.lat, end.lng);

    return [
      startCoord,
      [endCoord[0], startCoord[1]], // Top-right
      endCoord,
      [startCoord[0], endCoord[1]], // Bottom-left
      startCoord, // Close polygon
    ];
  };

  const finalizeFeature = (geometry: turf.Geometry, type: FeatureType) => {
    // Check if we can add this feature type
    const { canAdd, reason } = canAddFeature(type);
    if (!canAdd) {
      alert(reason);
      resetDrawing();
      return;
    }

    let feature = createMapFeature(geometry, type);

    // Apply non-overlapping constraints for polygonal features
    if (type === 'polygon' || type === 'rectangle' || type === 'circle') {
      // Validate against full enclosure
      const validation = validatePolygonAddition(feature, features);
      if (!validation.valid) {
        alert(validation.reason);
        resetDrawing();
        return;
      }

      // Trim overlapping areas
      const trimmed = trimOverlappingAreas(feature, features);
      if (!trimmed) {
        alert('Feature was completely removed due to overlaps');
        resetDrawing();
        return;
      }

      // Check if trimmed feature is still valid
      if (trimmed.geometry.type === 'Polygon') {
        const coords = trimmed.geometry.coordinates[0];
        if (coords.length < 4) {
          alert('Feature is too small after trimming overlaps');
          resetDrawing();
          return;
        }
      }

      feature = trimmed;
    }

    // LineStrings don't need overlap checking
    addFeature(feature);
    resetDrawing();
  };

  const resetDrawing = () => {
    isDrawingRef.current = false;
    setIsDrawing(false);
    setTempFeature(null);
    setStartPoint(null);
    setCurrentPoints([]);
    setDrawingTool(null);
  };

  return null;
}
