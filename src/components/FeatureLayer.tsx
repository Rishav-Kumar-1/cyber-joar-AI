import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { GeoJSON, useMapEvents } from 'react-leaflet';
import { useMapStore } from '../store/mapStore';
import { MapFeature } from '../types';

/**
 * Component that renders all features on the map
 * Uses GeoJSON layer to display polygons, circles, rectangles, and line strings
 */
export function FeatureLayer() {
  const map = useMap();
  const features = useMapStore((state) => state.features);
  const tempFeature = useMapStore((state) => state.tempFeature);

  useEffect(() => {
    // Fit map to show all features when features change
    if (features.length > 0) {
      const allFeatures = tempFeature
        ? [...features, tempFeature]
        : features;
      
      if (allFeatures.length > 0) {
        try {
          const bounds = allFeatures.reduce(
            (acc, feature) => {
              const coords = getFeatureCoordinates(feature);
              coords.forEach(([lat, lng]) => {
                acc.push([lat, lng]);
              });
              return acc;
            },
            [] as [number, number][]
          );
          
          if (bounds.length > 0) {
            map.fitBounds(bounds as [number, number][], { padding: [50, 50] });
          }
        } catch (error) {
          console.warn('Error fitting bounds:', error);
        }
      }
    }
  }, [features, tempFeature, map]);

  const getFeatureCoordinates = (feature: MapFeature): [number, number][] => {
    const coords: [number, number][] = [];
    
    if (feature.geometry.type === 'Polygon') {
      const polygon = feature.geometry;
      polygon.coordinates[0].forEach((coord) => {
        coords.push([coord[1], coord[0]]); // [lat, lng]
      });
    } else if (feature.geometry.type === 'LineString') {
      const lineString = feature.geometry;
      lineString.coordinates.forEach((coord) => {
        coords.push([coord[1], coord[0]]); // [lat, lng]
      });
    }
    
    return coords;
  };

  const selectedFeatureId = useMapStore((state) => state.selectedFeatureId);
  const setSelectedFeatureId = useMapStore((state) => state.setSelectedFeatureId);
  const drawingTool = useMapStore((state) => state.drawingTool);

  // Handle feature click for selection
  useMapEvents({
    click: (e) => {
      // Don't select if drawing
      if (!drawingTool) {
        // Selection handled by GeoJSON event
      }
    },
  });

  const getStyle = (feature: MapFeature) => {
    const color = feature.properties.color || '#3B82F6';
    const isSelected = feature.id === selectedFeatureId;
    
    if (feature.geometry.type === 'LineString') {
      return {
        color: isSelected ? '#FFD700' : color,
        weight: isSelected ? 5 : 3,
        opacity: isSelected ? 1 : 0.8,
      };
    }
    
    return {
      fillColor: color,
      fillOpacity: isSelected ? 0.5 : 0.3,
      color: isSelected ? '#FFD700' : color,
      weight: isSelected ? 4 : 2,
      opacity: isSelected ? 1 : 0.8,
    };
  };

  const handleFeatureClick = (feature: MapFeature) => {
    if (!drawingTool) {
      setSelectedFeatureId(
        feature.id === selectedFeatureId ? null : feature.id
      );
    }
  };

  const allFeatures = tempFeature ? [...features, tempFeature] : features;

  return (
    <>
      {allFeatures.map((feature) => (
        <GeoJSON
          key={feature.id}
          data={feature}
          style={getStyle(feature)}
          eventHandlers={{
            click: () => handleFeatureClick(feature),
          }}
        />
      ))}
    </>
  );
}
