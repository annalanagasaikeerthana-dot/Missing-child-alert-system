# Running Missing Child Alert System on Local Server

## Quick Start Commands

### Installation
\`\`\`bash
# Navigate to project directory
cd /path/to/missing-child-alert-system

# Install dependencies
pnpm install
# or
npm install
\`\`\`

### Development Server (Hot Reload)
\`\`\`bash
# Start development server
pnpm run dev
# or
npm run dev

# Access at: http://localhost:5173
\`\`\`

### Production Build & Preview
\`\`\`bash
# Build optimized version
pnpm run build
# or
npm run build

# Preview production build locally
pnpm run preview
# or
npm run preview
\`\`\`

---

## Running on Custom Port

### Development Mode
\`\`\`bash
pnpm run dev --port 3000
\`\`\`

### Add to package.json for Permanent Change
\`\`\`json
{
  "scripts": {
    "dev": "vite --port 3000",
    "preview": "vite preview --port 3000"
  }
}
\`\`\`

---

## Network Access (Access from Other Devices)

### Automatic Network URL
When you run `pnpm run dev`, you'll see:

\`\`\`
  VITE v6.3.5  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.105:5173/
\`\`\`

The **Network** URL can be accessed from:
- Other computers on same network
- Mobile phones on same WiFi
- Tablets on same WiFi

### Manual Network Configuration
If network URL doesn't appear:

1. Find your IP address:
   - **Windows**: `ipconfig` in CMD
   - **Mac/Linux**: `ifconfig` or `ip addr`
   
2. Look for IPv4 address (e.g., 192.168.1.105)

3. Access from other devices:
   `http://YOUR_IP:5173`

### Open Firewall (if needed)
- **Windows**: Allow Node.js through Windows Firewall
- **Mac**: System Preferences → Security → Firewall → Allow incoming connections
- **Linux**: `sudo ufw allow 5173`

---

## Production Server Setup

### Option 1: Using Vite Preview
\`\`\`bash
# Build the app
pnpm run build

# Serve on local network
pnpm run preview --host 0.0.0.0 --port 8080
\`\`\`

Access: `http://YOUR_IP:8080`

### Option 2: Using Node.js Static Server
\`\`\`bash
# Install serve globally
npm install -g serve

# Build the app
pnpm run build

# Serve the dist folder
serve -s dist -l 8080
\`\`\`

Access: `http://YOUR_IP:8080`

### Option 3: Using Python HTTP Server
\`\`\`bash
# Build the app
pnpm run build

# Navigate to dist folder
cd dist

# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
\`\`\`

Access: `http://YOUR_IP:8080`

### Option 4: Using Apache/Nginx

#### Apache Setup
1. Build: `pnpm run build`
2. Copy `dist/` contents to `/var/www/html/`
3. Configure virtual host
4. Restart Apache

#### Nginx Setup
1. Build: `pnpm run build`
2. Copy `dist/` contents to `/usr/share/nginx/html/`
3. Configure server block
4. Restart Nginx

---

## Environment Configuration

### Create .env File (Optional)
\`\`\`bash
# .env.local
VITE_APP_NAME=Missing Child Alert System
VITE_API_URL=http://localhost:5173
VITE_ENABLE_MOCK_DATA=true
\`\`\`

### Access in Code
\`\`\`typescript
const apiUrl = import.meta.env.VITE_API_URL;
\`\`\`

---

## Running as Background Service

### Using PM2 (Recommended for Production)

\`\`\`bash
# Install PM2 globally
npm install -g pm2

# Build the app
pnpm run build

# Start with PM2
pm2 serve dist 8080 --name "missing-child-alert"

# Save PM2 configuration
pm2 save

# Start on system boot
pm2 startup
\`\`\`

### PM2 Management Commands
\`\`\`bash
pm2 status              # Check status
pm2 logs                # View logs
pm2 restart missing-child-alert
pm2 stop missing-child-alert
pm2 delete missing-child-alert
\`\`\`

### Using systemd (Linux)
Create `/etc/systemd/system/missing-child-alert.service`:

\`\`\`ini
[Unit]
Description=Missing Child Alert System
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/app
ExecStart=/usr/bin/npm run preview -- --host 0.0.0.0 --port 8080
Restart=on-failure

[Install]
WantedBy=multi-user.target
\`\`\`

Enable and start:
\`\`\`bash
sudo systemctl enable missing-child-alert
sudo systemctl start missing-child-alert
sudo systemctl status missing-child-alert
\`\`\`

---

## SSL/HTTPS Setup (For GPS Location)

### Why HTTPS is Important
- Geolocation API requires HTTPS in production
- Secure data transmission
- Browser security requirements

### Using Vite with HTTPS (Development)

1. Install mkcert:
\`\`\`bash
# macOS
brew install mkcert

# Windows
choco install mkcert

# Linux
apt install mkcert
\`\`\`

2. Create certificates:
\`\`\`bash
mkcert -install
mkcert localhost 192.168.1.105
\`\`\`

3. Update vite.config.ts:
\`\`\`typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';

export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      key: fs.readFileSync('./localhost-key.pem'),
      cert: fs.readFileSync('./localhost.pem'),
    },
  },
});
\`\`\`

4. Start: `pnpm run dev`
5. Access: `https://localhost:5173`

### Production HTTPS
- Use Let's Encrypt for free SSL certificates
- Configure with Nginx/Apache reverse proxy
- Use Cloudflare for SSL termination

---

## Performance Optimization

### Build Optimization
\`\`\`bash
# Build with optimization
pnpm run build

# Analyze bundle size
pnpm run build -- --mode analyze
\`\`\`

### Compression
Enable gzip/brotli in server configuration:

**Nginx:**
\`\`\`nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
\`\`\`

**Apache:**
\`\`\`apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>
\`\`\`

---

## Monitoring & Logs

### Development Logs
- Check terminal where `pnpm run dev` is running
- Check browser console (F12)

### Production Logs
- PM2: `pm2 logs`
- Nginx: `/var/log/nginx/access.log`
- Apache: `/var/log/apache2/access.log`

### System Monitoring
\`\`\`bash
# CPU and Memory usage
top

# Network connections
netstat -tuln | grep 5173

# Check if port is in use
lsof -i :5173
\`\`\`

---

## Backup & Data Management

### Backup localStorage Data
\`\`\`javascript
// Export data (run in browser console)
const data = localStorage.getItem('missing_child_alerts');
console.log(data);
// Copy and save to file
\`\`\`

### Restore Data
\`\`\`javascript
// Import data (run in browser console)
const data = '...'; // paste exported data
localStorage.setItem('missing_child_alerts', data);
location.reload();
\`\`\`

### Automated Backup Script
\`\`\`bash
#!/bin/bash
# Save to backup.txt (users need to export from browser)
DATE=$(date +%Y%m%d_%H%M%S)
echo "Backup created: $DATE" > backup_$DATE.txt
\`\`\`

---

## Security Considerations

### For Local Development
- Use on trusted network only
- Don't expose to public internet without authentication
- Use strong passwords if adding auth

### For Production
- Implement user authentication
- Use HTTPS/SSL
- Add rate limiting
- Sanitize all inputs
- Implement CORS policies
- Regular security updates
- Backup data regularly

---

## Common Issues & Solutions

### Issue: Cannot access from other devices
**Solution:**
- Check firewall settings
- Ensure devices on same network
- Use --host 0.0.0.0 flag
- Verify IP address is correct

### Issue: Changes not reflecting
**Solution:**
- Hard refresh browser (Ctrl+F5)
- Clear browser cache
- Restart dev server
- Delete node_modules and reinstall

### Issue: Port already in use
**Solution:**
\`\`\`bash
# Find process using port
lsof -i :5173
# Kill process
kill -9 <PID>
# Or use different port
pnpm run dev --port 3000
\`\`\`

### Issue: Out of memory
**Solution:**
\`\`\`bash
# Increase Node memory
NODE_OPTIONS=--max_old_space_size=4096 pnpm run build
\`\`\`

---

## Testing on Multiple Devices

### Desktop Testing
- Open in different browsers (Chrome, Firefox, Safari, Edge)
- Test different screen sizes
- Use browser dev tools device mode

### Mobile Testing
1. Connect phone to same WiFi
2. Get network URL from dev server
3. Open in mobile browser
4. Test GPS location feature
5. Test touch interactions

### Tablet Testing
- Similar to mobile
- Test landscape and portrait modes
- Verify responsive layouts

---

## Updating the Application

\`\`\`bash
# Pull latest changes
git pull origin main

# Install new dependencies
pnpm install

# Rebuild
pnpm run build

# Restart server
pm2 restart missing-child-alert
\`\`\`

---

## Support

For technical issues:
1. Check error messages in terminal
2. Check browser console (F12)
3. Verify Node.js version: `node --version`
4. Verify dependencies installed: `ls node_modules`
5. Try clean install:
   \`\`\`bash
   rm -rf node_modules
   pnpm install
   \`\`\`

---

**Remember**: This is a demonstration system. For production use with real cases, implement proper backend, authentication, and security measures.
