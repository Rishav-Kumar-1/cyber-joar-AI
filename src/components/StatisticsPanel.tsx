import { useMapStore } from '../store/mapStore';
import { calculateStatistics } from '../utils/statistics';
import { BarChart3, MapPin, Square, Circle, Minus } from 'lucide-react';
import './StatisticsPanel.css';

/**
 * Statistics panel showing feature counts and measurements
 */
export function StatisticsPanel() {
  const features = useMapStore((state) => state.features);
  const stats = calculateStatistics(features);

  const typeIcons = {
    polygon: MapPin,
    rectangle: Square,
    circle: Circle,
    lineString: Minus,
  };

  return (
    <div className="statistics-panel">
      <div className="statistics-header">
        <BarChart3 size={20} />
        <h3>Statistics</h3>
      </div>

      <div className="statistics-content">
        <div className="stat-card">
          <div className="stat-label">Total Features</div>
          <div className="stat-value">{stats.totalFeatures}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Area</div>
          <div className="stat-value">
            {stats.totalArea.toFixed(2)} km²
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Length</div>
          <div className="stat-value">
            {stats.totalLength.toFixed(2)} km
          </div>
        </div>

        <div className="type-breakdown">
          <div className="breakdown-header">By Type</div>
          {Object.entries(stats.byType).map(([type, count]) => {
            const Icon = typeIcons[type as keyof typeof typeIcons] || MapPin;
            return (
              <div key={type} className="type-item">
                <Icon size={16} />
                <span className="type-name">{type}</span>
                <span className="type-count">{count}</span>
              </div>
            );
          })}
          {Object.keys(stats.byType).length === 0 && (
            <div className="no-data">No features yet</div>
          )}
        </div>
      </div>
    </div>
  );
}
