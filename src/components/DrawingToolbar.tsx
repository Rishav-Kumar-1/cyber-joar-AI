import { MapPin, Square, Circle, Minus, Download, Trash2, X, Undo2, Redo2 } from 'lucide-react';
import { useMapStore } from '../store/mapStore';
import { DrawingTool } from '../types';
import { SHAPE_LIMITS } from '../config/shapeLimits';
import { exportToGeoJSON, downloadGeoJSON } from '../utils/geojson';
import { StatisticsPanel } from './StatisticsPanel';

/**
 * Sidebar toolbar for drawing tools and actions
 * Provides UI for selecting drawing tools and managing features
 */
export function DrawingToolbar() {
  const drawingTool = useMapStore((state) => state.drawingTool);
  const features = useMapStore((state) => state.features);
  const setDrawingTool = useMapStore((state) => state.setDrawingTool);
  const clearAllFeatures = useMapStore((state) => state.clearAllFeatures);
  const getFeaturesByType = useMapStore((state) => state.getFeaturesByType);

  const handleToolSelect = (tool: DrawingTool) => {
    if (drawingTool === tool) {
      // Deselect if clicking the same tool
      setDrawingTool(null);
    } else {
      setDrawingTool(tool);
    }
  };

  const handleExport = () => {
    if (features.length === 0) {
      alert('No features to export');
      return;
    }

    const geojson = exportToGeoJSON(features);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    downloadGeoJSON(geojson, `map-features-${timestamp}.geojson`);
  };

  const handleClearAll = () => {
    if (features.length === 0) return;
    
    if (confirm(`Are you sure you want to delete all ${features.length} feature(s)?`)) {
      clearAllFeatures();
    }
  };

  const getToolCount = (type: string) => {
    return getFeaturesByType(type).length;
  };

  const getToolLimit = (type: string) => {
    return SHAPE_LIMITS[type as keyof typeof SHAPE_LIMITS] || 0;
  };

  const isToolActive = (tool: DrawingTool) => drawingTool === tool;

  const tools = [
    {
      id: 'polygon' as DrawingTool,
      label: 'Polygon',
      icon: MapPin,
      description: 'Click to add points, double-click to finish',
      count: getToolCount('polygon'),
      limit: getToolLimit('polygon'),
    },
    {
      id: 'rectangle' as DrawingTool,
      label: 'Rectangle',
      icon: Square,
      description: 'Click start point, click end point',
      count: getToolCount('rectangle'),
      limit: getToolLimit('rectangle'),
    },
    {
      id: 'circle' as DrawingTool,
      label: 'Circle',
      icon: Circle,
      description: 'Click center, click edge',
      count: getToolCount('circle'),
      limit: getToolLimit('circle'),
    },
    {
      id: 'lineString' as DrawingTool,
      label: 'Line String',
      icon: Minus,
      description: 'Click to add points, double-click to finish',
      count: getToolCount('lineString'),
      limit: getToolLimit('lineString'),
    },
  ];

  return (
    <div className="drawing-toolbar">
      <div className="toolbar-header">
        <h2>Drawing Tools</h2>
        <p className="toolbar-subtitle">Select a tool to start drawing</p>
        <p className="toolbar-note" style={{ fontSize: '12px', opacity: 0.8, marginTop: '8px' }}>
          💡 Use the search box on the map to find locations
        </p>
      </div>

      <div className="tools-grid">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const active = isToolActive(tool.id);
          const isLimitReached = tool.count >= tool.limit;

          return (
            <button
              key={tool.id}
              className={`tool-button ${active ? 'active' : ''} ${
                isLimitReached ? 'disabled' : ''
              }`}
              onClick={() => !isLimitReached && handleToolSelect(tool.id)}
              title={tool.description}
              disabled={isLimitReached}
            >
              <Icon size={24} />
              <span className="tool-label">{tool.label}</span>
              <span className="tool-count">
                {tool.count}/{tool.limit}
              </span>
              {isLimitReached && (
                <span className="limit-reached">Limit reached</span>
              )}
            </button>
          );
        })}
      </div>

      {drawingTool && (
        <div className="active-tool-info">
          <div className="info-card">
            <p>
              <strong>Active:</strong> {tools.find((t) => t.id === drawingTool)?.label}
            </p>
            <p className="info-description">
              {tools.find((t) => t.id === drawingTool)?.description}
            </p>
            <button
              className="cancel-button"
              onClick={() => setDrawingTool(null)}
            >
              <X size={16} />
              Cancel Drawing
            </button>
          </div>
        </div>
      )}

      <div className="toolbar-actions">
        <div className="history-buttons">
          <button
            className="history-button"
            onClick={() => useMapStore.getState().undo()}
            disabled={!useMapStore.getState().canUndo()}
            title="Undo (Ctrl+Z)"
          >
            <Undo2 size={18} />
          </button>
          <button
            className="history-button"
            onClick={() => useMapStore.getState().redo()}
            disabled={!useMapStore.getState().canRedo()}
            title="Redo (Ctrl+Y)"
          >
            <Redo2 size={18} />
          </button>
        </div>

        <button
          className="action-button export-button"
          onClick={handleExport}
          disabled={features.length === 0}
        >
          <Download size={20} />
          Export GeoJSON
          {features.length > 0 && (
            <span className="feature-count">{features.length}</span>
          )}
        </button>

        <button
          className="action-button clear-button"
          onClick={handleClearAll}
          disabled={features.length === 0}
        >
          <Trash2 size={20} />
          Clear All
        </button>
      </div>

      <StatisticsPanel />

      <div className="toolbar-footer">
        <div className="info-section">
          <h3>Tips</h3>
          <ul>
            <li>Click features to select and edit</li>
            <li>Use Undo/Redo to manage history</li>
            <li>Check Statistics for measurements</li>
            <li>Polygons auto-trim overlaps</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
