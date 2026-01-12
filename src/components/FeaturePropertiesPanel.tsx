import { useState, useEffect } from 'react';
import { useMapStore } from '../store/mapStore';
import { MapFeature } from '../types';
import { X, Palette, Type } from 'lucide-react';
import './FeaturePropertiesPanel.css';

const COLOR_PRESETS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444',
  '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16',
];

/**
 * Panel for editing selected feature properties
 */
export function FeaturePropertiesPanel() {
  const selectedFeatureId = useMapStore((state) => state.selectedFeatureId);
  const features = useMapStore((state) => state.features);
  const updateFeature = useMapStore((state) => state.updateFeature);
  const setSelectedFeatureId = useMapStore((state) => state.setSelectedFeatureId);
  
  const feature = features.find((f) => f.id === selectedFeatureId);

  const [name, setName] = useState('');
  const [color, setColor] = useState('#3B82F6');

  useEffect(() => {
    if (feature) {
      setName(feature.properties.name || '');
      setColor(feature.properties.color || '#3B82F6');
    }
  }, [feature]);

  if (!feature) return null;

  const handleSave = () => {
    updateFeature(selectedFeatureId!, {
      ...feature,
      properties: {
        ...feature.properties,
        name: name.trim() || undefined,
        color,
      },
    });
  };

  const handleClose = () => {
    setSelectedFeatureId(null);
  };

  return (
    <div className="properties-panel">
      <div className="properties-header">
        <h3>Edit Feature</h3>
        <button className="close-button" onClick={handleClose}>
          <X size={18} />
        </button>
      </div>

      <div className="properties-content">
        <div className="property-group">
          <label>
            <Type size={16} />
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={`${feature.properties.type}_${feature.id.slice(0, 8)}`}
            className="property-input"
          />
        </div>

        <div className="property-group">
          <label>
            <Palette size={16} />
            Color
          </label>
          <div className="color-picker">
            {COLOR_PRESETS.map((presetColor) => (
              <button
                key={presetColor}
                className={`color-swatch ${color === presetColor ? 'active' : ''}`}
                style={{ backgroundColor: presetColor }}
                onClick={() => setColor(presetColor)}
                title={presetColor}
              />
            ))}
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="color-input"
            />
          </div>
        </div>

        <div className="property-info">
          <div className="info-item">
            <span>Type:</span>
            <span className="info-value">{feature.properties.type}</span>
          </div>
          <div className="info-item">
            <span>Created:</span>
            <span className="info-value">
              {new Date(feature.properties.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="properties-actions">
          <button className="save-button" onClick={handleSave}>
            Save Changes
          </button>
          <button className="delete-button" onClick={() => {
            if (confirm('Delete this feature?')) {
              useMapStore.getState().removeFeature(selectedFeatureId!);
            }
          }}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
