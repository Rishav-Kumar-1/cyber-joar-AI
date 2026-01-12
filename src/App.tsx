import { Map } from './components/Map';
import { DrawingToolbar } from './components/DrawingToolbar';
import { FeaturePropertiesPanel } from './components/FeaturePropertiesPanel';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import './App.css';

/**
 * Main application component
 * Renders the map and drawing toolbar
 */
function App() {
  useKeyboardShortcuts();

  return (
    <div className="app">
      <DrawingToolbar />
      <div className="map-container">
        <Map />
        <FeaturePropertiesPanel />
      </div>
    </div>
  );
}

export default App;
