import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { LatLng, Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { DrawingHandler } from './DrawingHandler';
import { FeatureLayer } from './FeatureLayer';
import { LocationSearch } from './LocationSearch';
import { useMapStore } from '../store/mapStore';

// Component to register map instance in store
function MapRegister() {
  const map = useMap();
  const setMapInstance = useMapStore((state) => state.setMapInstance);

  useEffect(() => {
    setMapInstance(map);
    return () => setMapInstance(null);
  }, [map, setMapInstance]);

  return null;
}

/**
 * Map component that renders OpenStreetMap tiles
 * Provides the base layer for drawing and displaying features
 */
export function Map() {
  const mapRef = useRef<LeafletMap | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  useEffect(() => {
    // Handle map initialization errors
    const handleError = (error: Error) => {
      console.error('Map initialization error:', error);
      setMapError('Failed to initialize map. Please check your connection.');
    };

    window.addEventListener('error', handleError as EventListener);
    return () => window.removeEventListener('error', handleError as EventListener);
  }, []);

  if (mapError) {
    return (
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '20px',
        background: '#f3f4f6'
      }}>
        <h2>Map Loading Error</h2>
        <p>{mapError}</p>
        <button 
          onClick={() => window.location.reload()}
          style={{
            padding: '10px 20px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Reload Page
        </button>
      </div>
    );
  }

  return (
    <MapContainer
      center={[51.505, -0.09]} // London, UK (default center)
      zoom={13}
      style={{ height: '100vh', width: '100%', zIndex: 0 }}
      ref={mapRef}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
        errorTileUrl="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Crect fill='%23ddd' width='256' height='256'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='14'%3ETile load error%3C/text%3E%3C/svg%3E"
      />
      <MapRegister />
      <FeatureLayer />
      <DrawingHandler />
      <LocationSearch />
    </MapContainer>
  );
}
