const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'delhi_water_data.json');

const initialData = {
  waterBodies: [
    {
      id: 'wb-1',
      name: 'Yamuna River (Okhla Barrage Segment)',
      code: 'DEL-YM-01',
      type: 'River Segment',
      zone: 'East / South East Delhi',
      lat: 28.5447,
      lng: 77.3060,
      areaHectares: 340,
      wqiScore: 28,
      wqiStatus: 'Critical',
      ph: 7.9,
      dissolvedOxygen: 1.2,
      bod: 34.0,
      turbidity: 78,
      temp: 26.5,
      heavyMetalsPpm: 0.14,
      flowRateCusec: 1250,
      lastUpdated: new Date().toISOString(),
      threats: ['Toxic Foam Formation', 'Industrial Effluents', 'Untreated Sewage'],
      managingAgency: 'Delhi Jal Board (DJB) / CPCB'
    },
    {
      id: 'wb-2',
      name: 'Yamuna River (Wazirabad Barrage)',
      code: 'DEL-YM-02',
      type: 'River Segment',
      zone: 'North Delhi',
      lat: 28.7126,
      lng: 77.2312,
      areaHectares: 410,
      wqiScore: 48,
      wqiStatus: 'Poor',
      ph: 7.5,
      dissolvedOxygen: 3.4,
      bod: 18.2,
      turbidity: 45,
      temp: 25.1,
      heavyMetalsPpm: 0.07,
      flowRateCusec: 2100,
      lastUpdated: new Date().toISOString(),
      threats: ['Upstream Siltation', 'Agricultural Runoff'],
      managingAgency: 'Irrigation & Flood Control Dept'
    },
    {
      id: 'wb-3',
      name: 'Sanjay Lake (Mayur Vihar)',
      code: 'DEL-LK-01',
      type: 'Urban Lake',
      zone: 'East Delhi',
      lat: 28.6148,
      lng: 77.3055,
      areaHectares: 17.0,
      wqiScore: 68,
      wqiStatus: 'Moderate',
      ph: 7.4,
      dissolvedOxygen: 4.8,
      bod: 8.5,
      turbidity: 24,
      temp: 24.2,
      heavyMetalsPpm: 0.02,
      flowRateCusec: 0,
      lastUpdated: new Date().toISOString(),
      threats: ['Eutrophication', 'Littering'],
      managingAgency: 'DDA (Delhi Development Authority)'
    },
    {
      id: 'wb-4',
      name: 'Hauz Khas Lake & Heritage Park',
      code: 'DEL-LK-02',
      type: 'Heritage Lake',
      zone: 'South Delhi',
      lat: 28.5494,
      lng: 77.1952,
      areaHectares: 6.0,
      wqiScore: 78,
      wqiStatus: 'Healthy',
      ph: 7.2,
      dissolvedOxygen: 6.4,
      bod: 3.8,
      turbidity: 14,
      temp: 23.8,
      heavyMetalsPpm: 0.01,
      flowRateCusec: 0,
      lastUpdated: new Date().toISOString(),
      threats: ['Seasonal Algae Bloom'],
      managingAgency: 'DDA / INTACH Restored'
    },
    {
      id: 'wb-5',
      name: 'Bhalswa Horseshoe Lake',
      code: 'DEL-LK-03',
      type: 'Natural Lake',
      zone: 'North West Delhi',
      lat: 28.7368,
      lng: 77.1610,
      areaHectares: 34.5,
      wqiScore: 42,
      wqiStatus: 'Poor',
      ph: 8.2,
      dissolvedOxygen: 2.9,
      bod: 19.4,
      turbidity: 52,
      temp: 26.0,
      heavyMetalsPpm: 0.09,
      flowRateCusec: 0,
      lastUpdated: new Date().toISOString(),
      threats: ['Landfill Leachate', 'Encroachment'],
      managingAgency: 'MCD & Delhi Jal Board'
    },
    {
      id: 'wb-6',
      name: 'Najafgarh Jheel & Wetland',
      code: 'DEL-WT-01',
      type: 'Wetland / Basin',
      zone: 'South West Delhi',
      lat: 28.5175,
      lng: 76.9538,
      areaHectares: 120.0,
      wqiScore: 36,
      wqiStatus: 'Critical',
      ph: 7.6,
      dissolvedOxygen: 2.1,
      bod: 26.8,
      turbidity: 65,
      temp: 25.8,
      heavyMetalsPpm: 0.11,
      flowRateCusec: 450,
      lastUpdated: new Date().toISOString(),
      threats: ['Najafgarh Drain Effluents', 'Encroachment of Wetland Bed'],
      managingAgency: 'Wetland Authority of Delhi'
    },
    {
      id: 'wb-7',
      name: 'Smriti Van Lake (Vasant Kunj)',
      code: 'DEL-LK-04',
      type: 'Reclaimed Lake',
      zone: 'South West Delhi',
      lat: 28.5321,
      lng: 77.1512,
      areaHectares: 4.2,
      wqiScore: 84,
      wqiStatus: 'Excellent',
      ph: 7.1,
      dissolvedOxygen: 7.2,
      bod: 2.5,
      turbidity: 8,
      temp: 23.2,
      heavyMetalsPpm: 0.005,
      flowRateCusec: 0,
      lastUpdated: new Date().toISOString(),
      threats: ['Minimal / Maintained Eco-park'],
      managingAgency: 'Delhi Jal Board Eco-Restoration Cell'
    },
    {
      id: 'wb-8',
      name: 'Shahdara Jheel (Surajmal Park)',
      code: 'DEL-LK-05',
      type: 'Re-filled Urban Lake',
      zone: 'North East Delhi',
      lat: 28.6653,
      lng: 77.2995,
      areaHectares: 5.5,
      wqiScore: 65,
      wqiStatus: 'Moderate',
      ph: 7.3,
      dissolvedOxygen: 5.1,
      bod: 7.8,
      turbidity: 21,
      temp: 24.5,
      heavyMetalsPpm: 0.02,
      flowRateCusec: 0,
      lastUpdated: new Date().toISOString(),
      threats: ['Stormwater Contamination', 'Debris'],
      managingAgency: 'EDMC / DDA'
    }
  ],
  drains: [
    { id: 'dr-01', name: 'Najafgarh Drain Outfall', lengthKm: 51.0, dischargeMGD: 420.0, bodLevel: 58.0, status: 'Critical Sewage Load', stpInterception: '68% Treated' },
    { id: 'dr-02', name: 'Shahdara Outfall Drain', lengthKm: 28.5, dischargeMGD: 190.0, bodLevel: 44.0, status: 'High Industrial Sludge', stpInterception: '72% Treated' },
    { id: 'dr-03', name: 'Barapullah Drain System', lengthKm: 16.2, dischargeMGD: 125.0, bodLevel: 36.0, status: 'Active Interception Project', stpInterception: '81% Treated' },
    { id: 'dr-04', name: 'Delhi Gate Drain', lengthKm: 8.4, dischargeMGD: 45.0, bodLevel: 62.0, status: 'High Phosphate / Foam Risk', stpInterception: '55% Treated' },
    { id: 'dr-05', name: 'Sen Nursing Home Drain', lengthKm: 6.1, dischargeMGD: 32.0, bodLevel: 48.0, status: 'STP Trap Operational', stpInterception: '89% Treated' }
  ],
  volunteers: [
    { id: 'vol-101', name: 'Aarav Gupta', role: 'Community Hydro Sentinel', lake: 'Hauz Khas Lake', badge: 'Gold Conservator', reportsSubmitted: 14 },
    { id: 'vol-102', name: 'Riya Sen', role: 'Water Quality Student Researcher', lake: 'Sanjay Lake', badge: 'Silver Analyst', reportsSubmitted: 9 },
    { id: 'vol-103', name: 'Vikramjit Singh', role: 'Yamuna Riverbed Cleanup Lead', lake: 'Yamuna Okhla Ghats', badge: 'Eco Hero', reportsSubmitted: 22 }
  ],
  sensors: [
    { id: 'sns-101', waterBodyId: 'wb-1', name: 'Yamuna-Okhla-Buoy-01', type: 'Multiparameter Water Sonde', status: 'Online', battery: 94, signal: '4G-LTE' },
    { id: 'sns-102', waterBodyId: 'wb-1', name: 'Yamuna-Kalindi-Kunj-Node', type: 'Foam & Turbidity Radar', status: 'Warning', battery: 88, signal: '4G-LTE' },
    { id: 'sns-103', waterBodyId: 'wb-2', name: 'Wazirabad-Intake-Sensor', type: 'Optode DO & BOD Monitor', status: 'Online', battery: 99, signal: 'LoRaWAN' },
    { id: 'sns-104', waterBodyId: 'wb-3', name: 'SanjayLake-Center-Buoy', type: 'Solar Hydro-Probe', status: 'Online', battery: 91, signal: '4G-LTE' },
    { id: 'sns-105', waterBodyId: 'wb-4', name: 'HauzKhas-Island-Node', type: 'Bio-filtration Monitor', status: 'Online', battery: 100, signal: 'WiFi' },
    { id: 'sns-106', waterBodyId: 'wb-5', name: 'Bhalswa-North-Shore-Sonde', type: 'Leachate Sensor Array', status: 'Warning', battery: 76, signal: '4G-LTE' },
    { id: 'sns-107', waterBodyId: 'wb-6', name: 'Najafgarh-Outfall-02', type: 'Effluent Telemetry Node', status: 'Online', battery: 85, signal: '4G-LTE' },
    { id: 'sns-108', waterBodyId: 'wb-7', name: 'SmritiVan-Eco-Sensor', type: 'Micro-Climatic Hydro Node', status: 'Online', battery: 98, signal: 'WiFi' }
  ],
  surveys: [
    {
      id: 'srv-1001',
      waterBodyId: 'wb-1',
      reporterName: 'Aravind Sharma',
      phone: '+91 98765 43210',
      category: 'Toxic Foam',
      severity: 'Critical',
      location: 'Okhla Barrage Ghat #3',
      lat: 28.5452,
      lng: 77.3065,
      description: 'Heavy white chemical froth floating on Yamuna surface covering over 200 meters near the barrage gate.',
      aiFoamIndex: '88%',
      aiAlgaeScore: '12%',
      photoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      status: 'In Progress',
      assignedAgency: 'Delhi Jal Board Anti-Foam Unit',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: 'srv-1002',
      waterBodyId: 'wb-5',
      reporterName: 'Pooja Verma',
      phone: '+91 91234 56789',
      category: 'Garbage & Construction Waste',
      severity: 'High',
      location: 'Bhalswa Lake Eastern Embankment',
      lat: 28.7372,
      lng: 77.1625,
      description: 'Illegal dumping of plastic waste and construction debris along the water body shore.',
      aiFoamIndex: '5%',
      aiAlgaeScore: '64%',
      photoUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
      status: 'Pending Verification',
      assignedAgency: 'MCD Sanitation Department',
      createdAt: new Date(Date.now() - 3600000 * 18).toISOString()
    }
  ],
  restorationProjects: [
    {
      id: 'rst-01',
      waterBodyId: 'wb-1',
      title: 'Yamuna Riverbank Bio-Remediation & STP Interception',
      agency: 'Delhi Jal Board (DJB)',
      budgetCrores: 450.0,
      progressPercent: 62,
      status: 'Under Execution',
      targetCompletion: 'December 2026',
      interventions: ['Constructing 56 MGD Sewage Treatment Plant at Okhla', 'Installing Defoamer Spray Cannons', 'Constructing Wetland Belts']
    },
    {
      id: 'rst-02',
      waterBodyId: 'wb-4',
      title: 'Hauz Khas Floating Islands & Treated Effluent Rejuvenation',
      agency: 'DDA & INTACH',
      budgetCrores: 12.5,
      progressPercent: 95,
      status: 'Near Completion',
      targetCompletion: 'October 2026',
      interventions: ['Floating Wetland Bio-Islands', 'Solar Aerators', 'Treated Water Pipeline from Vasant Kunj STP']
    }
  ]
};

function loadDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database file, reinitializing...', err);
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
}

function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

module.exports = {
  loadDB,
  saveDB
};
