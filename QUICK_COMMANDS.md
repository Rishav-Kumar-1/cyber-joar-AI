# ⚡ Quick Commands Reference

## 🚀 Setup & Run (One-Time Setup)

```bash
# 1. Navigate to project directory
cd "C:\Users\DELL\Desktop\cyber joar AI"

# 2. Install dependencies (only needed once)
npm install

# 3. Start development server
npm run dev
```

**That's it!** The app will open at `http://localhost:3000`

---

## 📝 Common Commands

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Check for Errors
```bash
npm run lint
```

---

## 🛑 Stop the Server

**In the terminal where server is running:**
- Press `Ctrl + C`

**Or close the terminal window**

---

## 🔄 Restart Server

```bash
# Stop server (Ctrl+C), then:
npm run dev
```

---

## 🐛 Troubleshooting Commands

### Port Already in Use
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace <PID> with actual process ID)
taskkill /PID <PID> /F
```

### Clear Cache & Reinstall
```bash
# Remove node_modules
Remove-Item -Recurse -Force node_modules

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Check Versions
```bash
node --version    # Should be 18+
npm --version     # Should be 9+
```

---

## 🌐 Access URLs

- **Local:** http://localhost:3000
- **Network:** http://127.0.0.1:3000

---

## ⌨️ Keyboard Shortcuts (In App)

- `Ctrl + Z` - Undo
- `Ctrl + Y` - Redo
- `Escape` - Cancel drawing / Close search

---

## 📦 What Gets Installed

- React 18.2
- TypeScript 5.2
- Leaflet 1.9 (Maps)
- Turf.js 6.5 (Spatial operations)
- Zustand 4.4 (State management)
- Vite 5.0 (Build tool)

---

## ✅ Quick Verification

After running `npm run dev`, you should see:

```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
```

Then open browser → http://localhost:3000

---

**Need more help?** See [SETUP_GUIDE.md](./SETUP_GUIDE.md)
