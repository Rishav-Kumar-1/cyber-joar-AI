# 🗺️ Interactive Map Drawing Application

A modern, feature-rich web application for drawing and managing geometrical features on OpenStreetMap with intelligent non-overlapping polygon constraints.

![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-green)
![Turf.js](https://img.shields.io/badge/Turf.js-6.5-orange)

## ✨ Features

### 🎨 Drawing Tools
- **Polygon**: Click to add vertices, double-click to finish
- **Rectangle**: Click start and end points
- **Circle**: Click center, then click edge
- **Line String**: Click to add points, double-click to finish

### 🛡️ Smart Constraints
- **Non-overlapping Polygons**: Automatically trims overlapping areas for polygons, rectangles, and circles
- **Full Enclosure Prevention**: Blocks polygons that fully enclose or are fully enclosed by existing polygons
- **Line String Freedom**: Line strings can freely overlap any features

### 📊 Dynamic Configuration
- Easily adjustable maximum limits per feature type
- Configurable in `src/config/shapeLimits.ts`
- Real-time limit tracking in the UI

### 💾 Export Functionality
- Export all features as GeoJSON
- Includes geometry and properties (type, color, creation timestamp)
- Downloadable file with timestamp

### 🎯 Modern UI/UX
- Beautiful gradient sidebar toolbar
- Smooth map interactions (zoom, pan)
- Real-time feature preview
- Visual feedback for active tools
- Responsive design

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd map-drawing-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Map.tsx         # Main map container
│   ├── FeatureLayer.tsx # Renders features on map
│   ├── DrawingHandler.tsx # Handles drawing interactions
│   └── DrawingToolbar.tsx # Sidebar with tools
├── config/             # Configuration files
│   └── shapeLimits.ts  # Dynamic shape limits
├── store/              # State management
│   └── mapStore.ts     # Zustand store
├── types/              # TypeScript types
│   └── index.ts        # Type definitions
├── utils/              # Utility functions
│   ├── drawing.ts      # Drawing helpers
│   ├── geometry.ts     # Spatial operations (overlap, trim)
│   └── geojson.ts      # GeoJSON export
├── App.tsx             # Main app component
├── App.css             # Application styles
└── main.tsx            # Entry point
```

## 🔧 Configuration

### Adjusting Shape Limits

Edit `src/config/shapeLimits.ts`:

```typescript
export const SHAPE_LIMITS: ShapeLimits = {
  polygon: 15,      // Maximum polygons
  rectangle: 8,     // Maximum rectangles
  circle: 8,        // Maximum circles
  lineString: 25,   // Maximum line strings
};
```

## 🧠 Polygon Overlap Logic

### How It Works

The application uses **Turf.js** for spatial operations:

1. **Overlap Detection**: Uses `turf.intersect()` to detect overlapping areas between polygons
2. **Auto-Trim**: Uses `turf.difference()` to remove overlapping areas from new polygons
3. **Enclosure Check**: Uses `turf.booleanWithin()` to detect full enclosure

### Algorithm Flow

```
New Polygon → Check Limits → Validate Enclosure → Trim Overlaps → Add to Map
```

1. **Limit Check**: Verifies if maximum count for feature type is reached
2. **Enclosure Validation**: 
   - Blocks if new polygon fully encloses existing polygon
   - Blocks if existing polygon fully encloses new polygon
3. **Overlap Trimming**: 
   - Iterates through all existing polygonal features
   - Uses `turf.difference()` to remove overlapping areas
   - If result is null or invalid, rejects the feature
4. **Final Validation**: Ensures trimmed polygon has valid geometry

### Key Functions

- `doPolygonsOverlap()`: Checks if two polygons intersect
- `doesPolygonEnclose()`: Checks if one polygon fully contains another
- `trimOverlappingAreas()`: Removes overlapping areas using Turf.js difference
- `validatePolygonAddition()`: Validates against full enclosure rules

## 📝 Sample GeoJSON Export

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [-0.09, 51.505],
          [-0.08, 51.505],
          [-0.08, 51.506],
          [-0.09, 51.506],
          [-0.09, 51.505]
        ]]
      },
      "properties": {
        "type": "polygon",
        "name": "polygon_feature_123",
        "color": "#3B82F6",
        "createdAt": "2024-01-15T10:30:00.000Z"
      }
    }
  ]
}
```

## 🛠️ Technologies Used

- **React 18.2**: UI framework
- **TypeScript 5.2**: Type safety
- **Vite**: Build tool and dev server
- **Leaflet + React-Leaflet**: Map rendering
- **Turf.js**: Spatial operations and geometry calculations
- **Zustand**: Lightweight state management
- **Lucide React**: Modern icon library

## 🎨 UI Features

- **Gradient Sidebar**: Beautiful purple gradient design
- **Tool Cards**: Visual tool selection with active states
- **Real-time Counters**: Shows current/maximum features per type
- **Export Button**: One-click GeoJSON download
- **Clear All**: Bulk delete with confirmation
- **Responsive**: Works on desktop and mobile

## 📋 Drawing Instructions

### Polygon
1. Click "Polygon" tool
2. Click on map to add vertices
3. Double-click to finish

### Rectangle
1. Click "Rectangle" tool
2. Click start point
3. Click end point (diagonal corner)

### Circle
1. Click "Circle" tool
2. Click center point
3. Click edge point (defines radius)

### Line String
1. Click "Line String" tool
2. Click on map to add points
3. Double-click to finish

## 🐛 Troubleshooting

### Map not loading
- Check internet connection (requires OpenStreetMap tiles)
- Verify Leaflet CSS is loaded

### Drawing not working
- Ensure a tool is selected (highlighted in sidebar)
- Check browser console for errors

### Export fails
- Ensure at least one feature is drawn
- Check browser download permissions

## 📄 License

This project is created for a hiring assessment. All rights reserved.

## 👨‍💻 Author

Built with ❤️ for the hiring process

---

**Note**: This application demonstrates advanced frontend skills including:
- Complex spatial algorithms
- State management
- TypeScript best practices
- Modern React patterns
- Clean code architecture
- User experience design
