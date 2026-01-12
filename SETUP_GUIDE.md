# 🚀 Setup & Run Guide

Complete guide to set up and run the Map Drawing Application.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js) or **yarn** or **pnpm**
- **Git** (optional, for cloning)

### Check Your Installation

Open a terminal/command prompt and run:

```bash
node --version
npm --version
```

You should see version numbers. If not, install Node.js from [nodejs.org](https://nodejs.org/).

---

## 📥 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd "C:\Users\DELL\Desktop\cyber joar AI"
```

Or if you're cloning from GitHub:

```bash
git clone <repository-url>
cd map-drawing-app
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React & React DOM
- Leaflet & React-Leaflet (map library)
- Turf.js (spatial operations)
- Zustand (state management)
- Vite (build tool)
- TypeScript
- And more...

**Expected output:** You should see "added XXX packages" message.

**Troubleshooting:**
- If you see errors, try: `npm cache clean --force` then `npm install`
- On Windows, you might need to run PowerShell as Administrator

---

## 🏃 Running the Application

### Development Mode (Recommended)

```bash
npm run dev
```

**What happens:**
- Vite dev server starts
- Application compiles
- Browser should open automatically at `http://localhost:3000`
- Hot Module Replacement (HMR) enabled - changes reflect instantly

**Expected output:**
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### Access the Application

Open your browser and navigate to:
- **http://localhost:3000**
- **http://127.0.0.1:3000**

---

## 🛠️ Available Commands

### Development

```bash
npm run dev
```
Starts development server with hot reload.

### Build for Production

```bash
npm run build
```
Creates optimized production build in `dist/` folder.

### Preview Production Build

```bash
npm run preview
```
Preview the production build locally (after running `npm run build`).

### Linting

```bash
npm run lint
```
Check code for linting errors.

---

## 🎯 Quick Start Checklist

- [ ] Node.js installed (v18+)
- [ ] Navigated to project directory
- [ ] Ran `npm install`
- [ ] Ran `npm run dev`
- [ ] Browser opened to `http://localhost:3000`
- [ ] Map loads with OpenStreetMap tiles
- [ ] Sidebar toolbar visible on the left

---

## ✨ New Features Added

### 1. **Feature Selection & Editing**
- Click any feature on the map to select it
- Selected features highlight in gold
- Properties panel appears on the right

### 2. **Statistics Dashboard**
- Real-time feature counts
- Total area calculation (km²)
- Total length calculation (km)
- Breakdown by feature type

### 3. **Undo/Redo Functionality**
- Click Undo/Redo buttons in toolbar
- Keyboard shortcuts: `Ctrl+Z` (Undo), `Ctrl+Y` (Redo)
- Full history management

### 4. **Feature Properties Panel**
- Edit feature names
- Change colors (8 presets + custom color picker)
- View feature details
- Delete features

### 5. **Location Search**
- Search box on map (top-left)
- Search for cities, landmarks, addresses
- Auto-complete with dropdown
- Keyboard navigation support

---

## 🐛 Troubleshooting

### Port 3000 Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
```bash
# Option 1: Kill process on port 3000
# Windows PowerShell:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option 2: Use different port
# Edit vite.config.ts and change port to 3001
```

### Module Not Found Errors

**Error:** `Cannot find module 'xxx'`

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Or on Windows PowerShell:
Remove-Item -Recurse -Force node_modules
npm install
```

### Map Not Loading

**Issue:** Map shows blank or tiles don't load

**Solutions:**
- Check internet connection (requires OpenStreetMap tiles)
- Check browser console (F12) for errors
- Try different browser
- Clear browser cache

### Build Errors

**Error:** TypeScript compilation errors

**Solution:**
```bash
# Check for type errors
npm run lint

# Clear build cache
rm -rf dist
npm run build
```

---

## 📱 Browser Compatibility

Tested and working on:
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

**Note:** Internet Explorer is not supported.

---

## 🔧 Development Tips

### Hot Reload
- Changes to `.tsx`, `.ts`, `.css` files auto-reload
- No need to manually refresh browser
- State is preserved during hot reload

### Debugging
- Open browser DevTools (F12)
- Check Console tab for errors
- Use React DevTools extension for component inspection

### Code Structure
```
src/
├── components/     # React components
├── store/         # State management
├── utils/         # Utility functions
├── hooks/         # Custom React hooks
├── types/         # TypeScript types
└── config/        # Configuration files
```

---

## 🚀 Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

Quick deploy options:
- **Vercel:** `vercel`
- **Netlify:** `netlify deploy --prod`
- **GitHub Pages:** See DEPLOYMENT.md

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Leaflet Documentation](https://leafletjs.com)
- [Turf.js Documentation](https://turfjs.org)
- [Vite Documentation](https://vitejs.dev)

---

## ✅ Verification

After setup, verify everything works:

1. ✅ Map loads with tiles
2. ✅ Can select drawing tools
3. ✅ Can draw features (polygon, rectangle, circle, line)
4. ✅ Can search for locations
5. ✅ Can select features (click on map)
6. ✅ Properties panel appears when feature selected
7. ✅ Statistics panel shows counts
8. ✅ Undo/Redo buttons work
9. ✅ Export GeoJSON works
10. ✅ Keyboard shortcuts work (Ctrl+Z, Ctrl+Y)

---

## 🆘 Need Help?

If you encounter issues:

1. Check browser console (F12 → Console)
2. Check terminal for error messages
3. Verify Node.js version: `node --version` (should be 18+)
4. Try clearing cache: `npm cache clean --force`
5. Reinstall dependencies: `rm -rf node_modules && npm install`

---

**Happy Mapping! 🗺️**
