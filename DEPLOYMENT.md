# 🚀 Deployment Guide

This guide explains how to deploy the Map Drawing Application to various hosting platforms.

## Prerequisites

- Built project (`npm run build`)
- Git repository (for GitHub Pages)
- Account on hosting platform (Vercel, Netlify, etc.)

## Deployment Options

### 1. Vercel (Recommended)

**Steps:**

1. **Install Vercel CLI** (optional, can use web interface)
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```
   Or connect your GitHub repository to Vercel dashboard.

3. **Configuration**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Framework Preset: Vite

The `vercel.json` file is already configured in the project.

**Live URL:** Your app will be available at `https://your-project.vercel.app`

---

### 2. Netlify

**Steps:**

1. **Install Netlify CLI** (optional)
   ```bash
   npm i -g netlify-cli
   ```

2. **Deploy**
   ```bash
   netlify deploy --prod
   ```
   Or drag and drop the `dist` folder to Netlify dashboard.

3. **Configuration**
   - Build command: `npm run build`
   - Publish directory: `dist`

The `netlify.toml` file is already configured in the project.

**Live URL:** Your app will be available at `https://your-project.netlify.app`

---

### 3. GitHub Pages

**Steps:**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://yourusername.github.io/map-drawing-app"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Select `gh-pages` branch and `/root` folder

**Live URL:** `https://yourusername.github.io/map-drawing-app`

---

### 4. Other Platforms

#### Render
- Connect GitHub repository
- Build Command: `npm run build`
- Start Command: `npm run preview`
- Static Site: Yes

#### Surge.sh
```bash
npm install -g surge
npm run build
surge dist your-project-name.surge.sh
```

#### Firebase Hosting
```bash
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

---

## Environment Variables

No environment variables are required for this application.

## Build Verification

Before deploying, verify the build:

```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` to test the production build locally.

## Post-Deployment Checklist

- [ ] Map loads correctly (OpenStreetMap tiles)
- [ ] Drawing tools work
- [ ] Export functionality works
- [ ] Responsive design works on mobile
- [ ] No console errors

## Troubleshooting

### Map not loading
- Ensure OpenStreetMap tiles are accessible (CORS)
- Check browser console for errors

### Build fails
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (18+ required)

### Routing issues
- Ensure hosting platform is configured for SPA routing
- All routes should redirect to `index.html`

---

**Note:** Always test the production build locally before deploying!
