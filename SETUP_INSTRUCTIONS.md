# Missing Child Alert System - Setup Instructions

## Overview
A comprehensive real-time web application for reporting missing children, displaying alerts, mapping locations, and enabling authority monitoring.

## Features
✅ **Parent Reporting** - Detailed missing child report form with GPS location capture  
✅ **Database Storage** - Persistent data storage using localStorage  
✅ **Real-time Alerts** - Live alert dashboard with search and filtering  
✅ **Interactive Map** - Location mapping with clickable markers  
✅ **Authority Dashboard** - Case management for law enforcement  
✅ **Role-Based Views** - Public and Authority access modes  
✅ **Priority Management** - Critical, High, Medium priority levels  
✅ **Case Tracking** - Unique case numbers and status tracking  

---

## Prerequisites

Before running this application, ensure you have the following installed on your laptop:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **pnpm** (recommended package manager)
   - Install: `npm install -g pnpm`
   - Verify: `pnpm --version`
   - Alternative: You can use `npm` instead if preferred

---

## Installation Steps

### Step 1: Navigate to Project Directory
Open your terminal/command prompt and navigate to the project folder:

\`\`\`bash
cd /path/to/your/project
\`\`\`

### Step 2: Install Dependencies
Install all required packages:

\`\`\`bash
pnpm install
\`\`\`

Or if using npm:
\`\`\`bash
npm install
\`\`\`

This will install:
- React 18.3.1
- React Leaflet (for maps)
- Lucide React (for icons)
- Tailwind CSS v4
- All UI components and utilities

### Step 3: Start Development Server
Start the local development server:

\`\`\`bash
pnpm run dev
\`\`\`

Or with npm:
\`\`\`bash
npm run dev
\`\`\`

### Step 4: Access the Application
The application will start and you'll see output similar to:

\`\`\`
  VITE v6.3.5  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.100:5173/
\`\`\`

Open your browser and navigate to: **http://localhost:5173/**

---

## How to Use the Application

### For Public Users

1. **View Active Alerts**
   - Click on "Active Alerts" tab to see all missing children
   - Use search to filter by name or location
   - Click "View Full Details" to see complete information
   - View different statuses: Active, Found, Resolved

2. **View Map**
   - Click on "Map View" tab
   - See red markers showing last known locations
   - Click markers to see case details
   - Zoom and pan to explore different areas

3. **Report a Missing Child**
   - Click on "Report Missing Child" tab
   - Fill in all required fields (marked with *)
   - Optionally click "Get Location" to capture GPS coordinates
   - Submit the report - it will be saved and appear in alerts

### For Authorities

1. **Switch to Authority View**
   - Click "Authority" button in the top-right corner
   - Access the Authority Monitoring Dashboard

2. **Case Management**
   - View statistics: Total, Active, Found, Critical cases
   - Filter cases by status and priority
   - Click "Manage" on any case to:
     - Update priority level
     - Change case status
     - Add investigation notes
     - View full case details

3. **Monitor Cases**
   - Track all reported cases in table format
   - See case numbers, dates, and locations
   - Update statuses when children are found

---

## Data Storage

### localStorage
- All data is stored in your browser's localStorage
- Data persists between sessions
- Data is saved automatically when you add or update cases
- To clear all data: Open browser console and run `localStorage.clear()`

### Mock Data
- The application comes with 2 sample cases for demonstration
- These are only shown if no saved data exists
- Once you add your own cases, they replace the samples

---

## Building for Production

To create an optimized production build:

\`\`\`bash
pnpm run build
\`\`\`

Or with npm:
\`\`\`bash
npm run build
\`\`\`

The build will be created in the `dist/` folder and can be deployed to any static hosting service.

---

## Deploying to a Web Server

### Option 1: Local Network Access
To access from other devices on your network:

1. Start the dev server: `pnpm run dev`
2. Note the "Network" URL (e.g., http://192.168.1.100:5173/)
3. Other devices on the same network can access this URL

### Option 2: Deploy to Production

**Recommended Hosting Platforms:**

1. **Vercel** (Free, Easy)
   - Visit: https://vercel.com
   - Connect your Git repository or upload the `dist/` folder
   - Automatic deployment on every push

2. **Netlify** (Free, Easy)
   - Visit: https://netlify.com
   - Drag and drop the `dist/` folder
   - Or connect your Git repository

3. **GitHub Pages** (Free)
   - Build: `pnpm run build`
   - Push `dist/` contents to `gh-pages` branch
   - Enable GitHub Pages in repository settings

---

## Troubleshooting

### Port Already in Use
If port 5173 is already in use:
\`\`\`bash
pnpm run dev --port 3000
\`\`\`

### Map Not Loading
- Check your internet connection (map tiles load from OpenStreetMap)
- Ensure leaflet CSS is properly loaded
- Check browser console for errors

### GPS Location Not Working
- Allow location permissions when browser prompts
- HTTPS is required for geolocation on production sites
- Manually enter coordinates if geolocation fails

### Data Not Persisting
- Check if localStorage is enabled in your browser
- Some browsers in private/incognito mode may not persist data
- Check browser console for localStorage errors

---

## Technical Stack

- **Frontend Framework**: React 18.3.1
- **Styling**: Tailwind CSS v4.1
- **Maps**: React Leaflet + OpenStreetMap
- **Icons**: Lucide React
- **UI Components**: Radix UI
- **Forms**: React Hook Form
- **Notifications**: Sonner
- **Build Tool**: Vite 6.3.5
- **Type Safety**: TypeScript

---

## Important Notes

⚠️ **This is a demonstration application**
- Not intended for production use with real missing children data
- Does not replace official law enforcement channels
- Always contact 911 or local authorities in emergencies
- No backend server - data only stored locally in browser
- For a real system, you would need:
  - Secure backend database (e.g., Supabase, PostgreSQL)
  - User authentication
  - Admin verification
  - SMS/Email notifications
  - Integration with law enforcement systems
  - Compliance with data protection regulations

---

## File Structure

\`\`\`
/src
  /app
    /components
      - ReportMissingChild.tsx    # Reporting form
      - AlertDashboard.tsx         # Public alert view
      - AuthorityDashboard.tsx     # Authority management
      - LocationMap.tsx            # Interactive map
      /ui                          # UI components
    /utils
      - storage.ts                 # localStorage utilities
    - App.tsx                      # Main app
    - types.ts                     # TypeScript types
  /styles
    - tailwind.css                 # Tailwind imports
    - leaflet.css                  # Map styles
\`\`\`

---

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify all dependencies are installed correctly
3. Check browser console for error messages
4. Ensure you're using Node.js 18 or higher

---

## License

This is a demonstration application created for educational purposes.

---

**Remember**: Always contact local authorities (911) in case of a real missing child emergency.
