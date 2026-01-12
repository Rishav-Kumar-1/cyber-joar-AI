# ⚡ Quick Start Guide

Get the Map Drawing Application running in under 2 minutes!

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open automatically at `http://localhost:3000`

## First Steps

1. **Select a Drawing Tool**
   - Click on any tool in the sidebar (Polygon, Rectangle, Circle, or Line String)

2. **Draw a Feature**
   - **Polygon/Line String**: Click to add points, double-click to finish
   - **Rectangle**: Click start point, then click end point
   - **Circle**: Click center, then click edge

3. **Export Your Work**
   - Click "Export GeoJSON" to download all features

## Tips

- **Cancel Drawing**: Click the "Cancel Drawing" button or select another tool
- **Clear All**: Use "Clear All" to remove all features (with confirmation)
- **View Limits**: Each tool shows current count vs. maximum limit
- **Overlap Handling**: Polygons automatically trim overlapping areas

## Troubleshooting

**Map not loading?**
- Check your internet connection (requires OpenStreetMap tiles)

**Drawing not working?**
- Make sure a tool is selected (highlighted in sidebar)
- Check browser console for errors

**Need help?**
- See full [README.md](./README.md) for detailed documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions

---

Happy mapping! 🗺️
