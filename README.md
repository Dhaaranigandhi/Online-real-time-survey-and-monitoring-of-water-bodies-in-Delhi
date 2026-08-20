# Monitoring of Water Bodies

A full-stack real-time survey, environmental telemetry, and predictive modeling system for water bodies (Yamuna River, Sanjay Lake, Hauz Khas Lake, Bhalswa Lake, Najafgarh Jheel, Smriti Van Lake, and Shahdara Jheel).

---

## 🔐 Multi-Page Client-Side Routes

The application features clean client-side routing via **React Router**:

| Route Path | Page Title | Description |
| :--- | :--- | :--- |
| `/dashboard` | **Overview Dashboard** | Real-time WQI scorecards, live telemetry stream, and GIS map preview |
| `/map` | **Delhi GIS Location Map** | Full-screen interactive dark Leaflet map with water body telemetry popups |
| `/compare` | **HydroCompare Matrix** | Side-by-side comparison tool for water quality parameters (DO, BOD, pH, Turbidity) |
| `/ai-forecast` | **HydroAI Predictor** | 7-day WQI predictive model and interactive what-if environmental scenario sliders |
| `/drains` | **DrainNet Outfalls** | Monitoring of Delhi major municipal drains (Najafgarh, Shahdara, Barapullah) |
| `/surveys` | **Citizen Survey Portal** | Public geotagged reporting with simulated Visual AI hazard detector |
| `/restoration` | **Restoration Tracker** | Master plan eco-restoration tracker for Delhi Jal Board (DJB) & DDA projects |
| `/community` | **JalMitra Network** | Citizen volunteer registration, eco-leaderboard, and CPCB standards reference |
| `/analytics` | **Telemetry Analytics** | Chart.js real-time line charts tracking DO vs BOD and 12-hour WQI profiles |

---

## 📁 Repository Directory Structure

```
Monitoring of Water Bodies/
├── backend/                  # Node.js & Express REST API & SSE Live Telemetry Stream
│   ├── index.js              # Server, SSE stream, WQI algorithm, drains & volunteer APIs
│   └── package.json          # Backend dependencies & npm scripts
│
├── frontend/                 # Vite + React Router Application
│   ├── index.html            # Title: "Monitoring of Water Bodies"
│   ├── package.json          # Frontend dependencies (react-router-dom, chart.js, leaflet)
│   ├── vite.config.js        # Vite configuration & proxy rules
│   └── src/
│       ├── main.jsx          # React entry point
│       ├── App.jsx           # React Router routes & master layout
│       ├── index.css         # Glassmorphic CSS design system
│       └── components/       # Modular UI components
│           ├── Navbar.jsx               # Navigation bar
│           ├── HeaderStats.jsx          # WQI summary metrics
│           ├── DelhiMap.jsx             # Interactive Leaflet GIS Map
│           ├── WqiGauge.jsx             # Radial WQI gauge & CPCB parameters
│           ├── TelemetryCharts.jsx      # Chart.js telemetry trend lines
│           ├── HydroCompare.jsx         # Side-by-side comparison matrix
│           ├── HydroAiForecast.jsx      # AI Predictor & scenario lab
│           ├── DrainNetPortal.jsx       # Sewage outfall & drain monitor
│           ├── CitizenSurveyModal.jsx   # Geotagged survey & AI scanner
│           ├── SurveysBoard.jsx         # Public survey ticket board
│           ├── RestorationTracker.jsx   # DJB & DDA project progress cards
│           └── JalMitraCommunity.jsx    # Volunteer sign-up & CPCB guide
│
├── database/                 # Dedicated Database Management Layer
│   ├── db.js                 # Database persistence manager
│   ├── schema.prisma         # Prisma Schema definition for SQLite
│   └── delhi_water_data.json # Pre-seeded water bodies dataset
│
├── package.json              # Workspace root runner (Concurrently)
└── README.md                 # Project documentation
```

---

## ⚡ Quick Start Guide

Start both backend and frontend servers simultaneously from the root directory:

```bash
npm run dev
```

- **Frontend Application**: [http://localhost:3000](http://localhost:3000)
- **Backend Express Server**: [http://localhost:5001](http://localhost:5001)
Prototype URL : https://drive.google.com/file/d/1-u9e7Sl7WEqvOfE3bEge4Wg2fjAw08vl/view?usp=drive_link
