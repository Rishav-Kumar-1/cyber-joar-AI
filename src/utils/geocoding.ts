/**
 * Geocoding utilities using OpenStreetMap Nominatim API
 * Free and open-source geocoding service
 */

export interface GeocodeResult {
  display_name: string;
  lat: number;
  lon: number;
  boundingbox: [string, string, string, string]; // [min_lat, max_lat, min_lon, max_lon]
  place_id: number;
}

export interface GeocodeResponse {
  results: GeocodeResult[];
}

/**
 * Search for a location using Nominatim geocoding API
 */
export async function searchLocation(query: string): Promise<GeocodeResult[]> {
  if (!query || query.trim().length === 0) {
    return [];
  }

  try {
    // Use Nominatim API (free OpenStreetMap geocoding)
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'MapDrawingApp/1.0', // Required by Nominatim
      },
    });

    if (!response.ok) {
      throw new Error(`Geocoding failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    return data.map((item: any) => ({
      display_name: item.display_name,
      lat: parseFloat(item.lat),
      lon: parseFloat(item.lon),
      boundingbox: item.boundingbox,
      place_id: item.place_id,
    }));
  } catch (error) {
    console.error('Geocoding error:', error);
    throw error;
  }
}

/**
 * Reverse geocode: Get address from coordinates
 */
export async function reverseGeocode(lat: number, lon: number): Promise<string> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'MapDrawingApp/1.0',
      },
    });

    if (!response.ok) {
      throw new Error(`Reverse geocoding failed: ${response.statusText}`);
    }

    const data = await response.json();
    return data.display_name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  }
}
