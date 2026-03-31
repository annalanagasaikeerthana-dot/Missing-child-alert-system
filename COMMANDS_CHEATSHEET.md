# Missing Child Alert System - Command Cheatsheet

## 🚀 Quick Commands

### Installation
```bash
# Install all dependencies
pnpm install
# OR
npm install
```

### Development
```bash
# Start development server
pnpm run dev
# OR
npm run dev

# Access at: http://localhost:5173
```

### Production
```bash
# Build for production
pnpm run build
# OR
npm run build

# Preview production build
pnpm run preview
# OR
npm run preview
```

---

## 🌐 Network Access

### Start with Network Access
```bash
pnpm run dev --host 0.0.0.0
```

### Custom Port
```bash
pnpm run dev --port 3000
```

### Both Network + Custom Port
```bash
pnpm run dev --host 0.0.0.0 --port 8080
```

---

## 📦 Package Management

### Install New Package
```bash
pnpm add package-name
# OR
npm install package-name
```

### Remove Package
```bash
pnpm remove package-name
# OR
npm uninstall package-name
```

### Update All Packages
```bash
pnpm update
# OR
npm update
```

### Clean Install
```bash
rm -rf node_modules
pnpm install
```

---

## 🧹 Cleanup

### Clear Build Cache
```bash
rm -rf dist
rm -rf node_modules/.vite
```

### Full Clean
```bash
rm -rf node_modules dist
pnpm install
```

### Clear Browser Data
```javascript
// In browser console (F12):
localStorage.clear()
location.reload()
```

---

## 🔍 Debugging

### Check Node Version
```bash
node --version
# Should be 18.x or higher
```

### Check pnpm Version
```bash
pnpm --version
```

### List Installed Packages
```bash
pnpm list
# OR
npm list
```

### Check for Port Usage
```bash
# Mac/Linux
lsof -i :5173

# Windows
netstat -ano | findstr :5173
```

### Kill Process on Port
```bash
# Mac/Linux
kill -9 <PID>

# Windows
taskkill /PID <PID> /F
```

---

## 📊 Build Analysis

### Check Build Size
```bash
pnpm run build
# Check dist/ folder size
du -sh dist/
```

### List Build Files
```bash
ls -lh dist/assets/
```

---

## 🗺️ Map Troubleshooting

### Clear Map Cache
```javascript
// In browser console:
caches.keys().then(keys => {
  keys.forEach(key => caches.delete(key))
})
location.reload()
```

---

## 💾 Data Management Commands

### Export Data (Browser Console)
```javascript
// Copy localStorage data
const data = localStorage.getItem('missing_child_alerts');
console.log(JSON.stringify(JSON.parse(data), null, 2));
// Right-click → Copy
```

### Import Data (Browser Console)
```javascript
// Paste your data
const data = `PASTE_JSON_HERE`;
localStorage.setItem('missing_child_alerts', data);
location.reload();
```

### View All Data (Browser Console)
```javascript
// See all stored cases
const data = JSON.parse(localStorage.getItem('missing_child_alerts'));
console.table(data);
```

### Add Sample Case (Browser Console)
```javascript
const alerts = JSON.parse(localStorage.getItem('missing_child_alerts')) || [];
alerts.push({
  id: Date.now().toString(),
  childName: "Test Child",
  age: 8,
  gender: "male",
  lastSeenLocation: "Test Location",
  lastSeenDate: new Date().toISOString().split('T')[0],
  lastSeenTime: "14:30",
  description: "Test description",
  clothing: "Test clothing",
  parentName: "Test Parent",
  parentPhone: "+1 555-0000",
  parentEmail: "test@test.com",
  reportedAt: new Date().toISOString(),
  status: "active",
  priority: "high",
  caseNumber: `MC-${Date.now()}-TEST`,
  lastUpdated: new Date().toISOString()
});
localStorage.setItem('missing_child_alerts', JSON.stringify(alerts));
location.reload();
```

---

## 🔧 Configuration

### Add Custom Scripts to package.json
```json
{
  "scripts": {
    "dev": "vite",
    "dev:network": "vite --host 0.0.0.0",
    "dev:custom": "vite --port 3000",
    "build": "vite build",
    "preview": "vite preview",
    "clean": "rm -rf node_modules dist"
  }
}
```

---

## 🌍 Environment Variables

### Create .env.local
```bash
# Create file
touch .env.local

# Add variables
echo "VITE_APP_NAME=Missing Child Alert System" >> .env.local
echo "VITE_API_URL=http://localhost:5173" >> .env.local
```

### Access in Code
```typescript
const appName = import.meta.env.VITE_APP_NAME;
```

---

## 🚀 Production Deployment

### Build for Production
```bash
# 1. Build
pnpm run build

# 2. Test locally
pnpm run preview

# 3. Deploy dist/ folder to:
# - Vercel
# - Netlify  
# - GitHub Pages
# - Your server
```

### Using Static Server
```bash
# Install serve globally
npm install -g serve

# Serve dist folder
serve -s dist -l 8080
```

---

## 🔐 Security Commands

### Check for Vulnerabilities
```bash
pnpm audit
# OR
npm audit
```

### Fix Vulnerabilities
```bash
pnpm audit --fix
# OR
npm audit fix
```

---

## 📱 Testing

### Test on Mobile Device
```bash
# 1. Get your IP
# Mac/Linux:
ifconfig | grep "inet "
# Windows:
ipconfig

# 2. Start server with network access
pnpm run dev --host 0.0.0.0

# 3. Access from phone
http://YOUR_IP:5173
```

---

## 🎯 Useful Browser Console Commands

### Check React Version
```javascript
console.log(React.version);
```

### Get All Missing Children
```javascript
JSON.parse(localStorage.getItem('missing_child_alerts'));
```

### Count Active Cases
```javascript
const alerts = JSON.parse(localStorage.getItem('missing_child_alerts'));
alerts.filter(a => a.status === 'active').length;
```

### Find Case by Name
```javascript
const alerts = JSON.parse(localStorage.getItem('missing_child_alerts'));
alerts.find(a => a.childName.includes('Emma'));
```

### Update Case Status
```javascript
const alerts = JSON.parse(localStorage.getItem('missing_child_alerts'));
const updated = alerts.map(a => 
  a.id === 'CASE_ID' ? {...a, status: 'found'} : a
);
localStorage.setItem('missing_child_alerts', JSON.stringify(updated));
location.reload();
```

---

## 🛠️ Git Commands (if using version control)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit"
```

### Create .gitignore
```bash
cat > .gitignore << EOF
node_modules/
dist/
.env.local
.DS_Store
*.log
EOF
```

### Push to GitHub
```bash
git remote add origin YOUR_REPO_URL
git branch -M main
git push -u origin main
```

---

## 📈 Performance Commands

### Measure Build Time
```bash
time pnpm run build
```

### Check Build Size
```bash
# After building
du -sh dist/
```

### Analyze Bundle
```bash
# Install analyzer
pnpm add -D rollup-plugin-visualizer

# Then check output after build
```

---

## 🎨 Style Commands

### Format Code (if using Prettier)
```bash
npx prettier --write "src/**/*.{ts,tsx}"
```

### Lint Code (if using ESLint)
```bash
npx eslint src/
```

---

## 🔄 Update Commands

### Update Vite
```bash
pnpm update vite
```

### Update React
```bash
pnpm update react react-dom
```

### Update All Dependencies
```bash
pnpm update --latest
```

---

## 🆘 Emergency Commands

### Server Won't Start
```bash
# 1. Kill process
lsof -i :5173 | grep LISTEN | awk '{print $2}' | xargs kill -9

# 2. Clean install
rm -rf node_modules
pnpm install

# 3. Try again
pnpm run dev
```

### Build Fails
```bash
# 1. Clean everything
rm -rf node_modules dist .vite

# 2. Reinstall
pnpm install

# 3. Try building
pnpm run build
```

### Map Not Loading
```bash
# Check internet connection
ping google.com

# Clear browser cache
# Then hard refresh (Ctrl+Shift+R)
```

---

## 💡 Pro Tips

### Faster Installs
```bash
# Use pnpm for faster installs
npm install -g pnpm
pnpm install
```

### Auto-Restart on Changes
```bash
# Already enabled with Vite!
# Just save files and see changes
```

### View in Multiple Browsers
```bash
# Get network URL
pnpm run dev --host 0.0.0.0

# Then open in:
# - Chrome
# - Firefox
# - Safari
# - Edge
```

---

## 📚 Documentation Commands

### Generate Component List
```bash
find src/app/components -name "*.tsx" -type f
```

### Count Lines of Code
```bash
find src -name "*.tsx" -o -name "*.ts" | xargs wc -l
```

---

## 🎯 Quick Reference

| Task | Command |
|------|---------|
| Install | `pnpm install` |
| Run Dev | `pnpm run dev` |
| Build | `pnpm run build` |
| Preview | `pnpm run preview` |
| Clean | `rm -rf node_modules dist` |
| Network | `pnpm run dev --host 0.0.0.0` |
| Custom Port | `pnpm run dev --port 3000` |

---

**Remember**: Always `pnpm install` first before running any commands!
