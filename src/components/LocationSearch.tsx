import { useState, useRef, useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { searchLocation, GeocodeResult } from '../utils/geocoding';
import './LocationSearch.css';

interface LocationSearchProps {
  position?: 'toolbar' | 'map';
}

/**
 * Location search component
 * Allows users to search for locations and navigate to them on the map
 */
export function LocationSearch({ position = 'map' }: LocationSearchProps) {
  const map = useMap();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodeResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search with debounce
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }

    const timeoutId = setTimeout(() => {
      performSearch(query);
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    setShowResults(true);

    try {
      const searchResults = await searchLocation(searchQuery);
      setResults(searchResults);
      setSelectedIndex(-1);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
      alert('Failed to search location. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleLocationSelect = (location: GeocodeResult) => {
    const { lat, lon, boundingbox } = location;

    // Parse bounding box
    const bounds: [[number, number], [number, number]] = [
      [parseFloat(boundingbox[0]), parseFloat(boundingbox[2])], // [min_lat, min_lon]
      [parseFloat(boundingbox[1]), parseFloat(boundingbox[3])], // [max_lat, max_lon]
    ];

    // Fit map to location bounds with padding
    map.fitBounds(bounds, {
      padding: [50, 50],
      maxZoom: 15,
    });

    // Also set a marker or center point
    map.setView([lat, lon], Math.min(map.getZoom(), 15));

    // Reset search
    setQuery('');
    setResults([]);
    setShowResults(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && selectedIndex >= 0 && results[selectedIndex]) {
      handleLocationSelect(results[selectedIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => 
        prev < results.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Escape') {
      setShowResults(false);
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    inputRef.current?.focus();
  };

  return (
    <div 
      className={`location-search-container ${position === 'map' ? 'map-positioned' : ''}`} 
      ref={searchRef}
    >
      <div className="search-input-wrapper">
        <Search className="search-icon" size={18} />
        <input
          ref={inputRef}
          type="text"
          className="location-search-input"
          placeholder="Search for a location..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query && setShowResults(true)}
        />
        {isSearching && (
          <Loader2 className="search-loader" size={18} />
        )}
        {query && !isSearching && (
          <button
            className="clear-search-button"
            onClick={handleClear}
            type="button"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {showResults && results.length > 0 && (
        <div className="search-results">
          {results.map((result, index) => (
            <button
              key={result.place_id}
              className={`search-result-item ${
                index === selectedIndex ? 'selected' : ''
              }`}
              onClick={() => handleLocationSelect(result)}
              type="button"
            >
              <MapPin size={16} className="result-icon" />
              <span className="result-text">{result.display_name}</span>
            </button>
          ))}
        </div>
      )}

      {showResults && query && !isSearching && results.length === 0 && (
        <div className="search-results">
          <div className="no-results">No locations found</div>
        </div>
      )}
    </div>
  );
}
