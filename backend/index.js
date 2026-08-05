const express = require('express');
const cors = require('cors');
const { loadDB, saveDB } = require('../database/db');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json({ limit: '20mb' }));

let sseClients = [];

function calculateWQI(ph, doVal, bodVal, turbVal) {
  let score = 100;
  
  if (doVal < 2.0) score -= 35;
  else if (doVal < 4.0) score -= 20;
  else if (doVal < 6.0) score -= 10;
  
  if (bodVal > 30) score -= 35;
  else if (bodVal > 15) score -= 25;
  else if (bodVal > 6) score -= 12;
  
  if (ph < 6.5 || ph > 8.5) score -= 15;
  
  if (turbVal > 60) score -= 15;
  else if (turbVal > 25) score -= 8;

  const finalScore = Math.max(10, Math.min(100, Math.round(score)));
  let status = 'Healthy';
  if (finalScore < 35) status = 'Critical';
  else if (finalScore < 55) status = 'Poor';
  else if (finalScore < 75) status = 'Moderate';
  else if (finalScore >= 80) status = 'Healthy';

  return { wqiScore: finalScore, wqiStatus: status };
}

// REST API Endpoints

// 1. Water Bodies List
app.get('/api/water-bodies', (req, res) => {
  const db = loadDB();
  res.json({ success: true, count: db.waterBodies.length, data: db.waterBodies });
});

// 2. GeoJSON Export for GIS Software
app.get('/api/export/geojson', (req, res) => {
  const db = loadDB();
  const geojson = {
    type: 'FeatureCollection',
    features: db.waterBodies.map(wb => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [wb.lng, wb.lat]
      },
      properties: {
        id: wb.id,
        code: wb.code,
        name: wb.name,
        type: wb.type,
        zone: wb.zone,
        wqiScore: wb.wqiScore,
        wqiStatus: wb.wqiStatus,
        dissolvedOxygen: wb.dissolvedOxygen,
        bod: wb.bod,
        turbidity: wb.turbidity,
        ph: wb.ph,
        managingAgency: wb.managingAgency,
        lastUpdated: wb.lastUpdated
      }
    }))
  };

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', 'attachment; filename="delhi_water_bodies.geojson"');
  res.json(geojson);
});

// 3. CSV Export Endpoint
app.get('/api/export/csv', (req, res) => {
  const db = loadDB();
  let csv = 'ID,Code,Name,Type,Zone,Latitude,Longitude,WQI_Score,WQI_Status,DO_mgL,BOD_mgL,Turbidity_NTU,pH,ManagingAgency\n';
  db.waterBodies.forEach(wb => {
    csv += `"${wb.id}","${wb.code}","${wb.name}","${wb.type}","${wb.zone}",${wb.lat},${wb.lng},${wb.wqiScore},"${wb.wqiStatus}",${wb.dissolvedOxygen},${wb.bod},${wb.turbidity},${wb.ph},"${wb.managingAgency}"\n`;
  });

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="delhi_water_bodies_audit.csv"');
  res.send(csv);
});

// 4. AI Image Analysis Endpoint (HydroVision AI)
app.post('/api/ai-analyze-image', (req, res) => {
  const { imageUrl, waterBodyId } = req.body;
  
  // Simulated AI Vision Neural Net Inference
  const foamIndex = `${Math.floor(Math.random() * 30) + 65}%`;
  const algaeScore = `${Math.floor(Math.random() * 25) + 40}%`;
  const microPlasticsIndex = `${Math.floor(Math.random() * 20) + 30}%`;
  const estimatedTurbidity = Math.floor(Math.random() * 40) + 45; // NTU
  const hazardLevel = parseInt(foamIndex) > 75 ? 'CRITICAL_HAZARD' : 'MODERATE_HAZARD';

  res.json({
    success: true,
    data: {
      timestamp: new Date().toISOString(),
      waterBodyId: waterBodyId || 'wb-1',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      foamIndex,
      algaeScore,
      microPlasticsIndex,
      estimatedTurbidity: `${estimatedTurbidity} NTU`,
      hazardLevel,
      aiModel: 'HydroVision Vision-Transformer v3.4',
      confidence: '98.9% Confidence',
      recommendedAction: 'Dispatch DJB Chemical Defoamer Unit & Intercept Outfall Drain'
    }
  });
});

// 5. Emergency Alert Config
app.get('/api/alerts/config', (req, res) => {
  const db = loadDB();
  res.json({ success: true, data: db.alertThresholds || {} });
});

app.post('/api/alerts/config', (req, res) => {
  const db = loadDB();
  db.alertThresholds = { ...db.alertThresholds, ...req.body };
  saveDB(db);
  res.json({ success: true, data: db.alertThresholds });
});

// 6. Drains List
app.get('/api/drains', (req, res) => {
  const db = loadDB();
  res.json({ success: true, count: (db.drains || []).length, data: db.drains || [] });
});

// 7. Volunteers & Community
app.get('/api/volunteers', (req, res) => {
  const db = loadDB();
  res.json({ success: true, count: (db.volunteers || []).length, data: db.volunteers || [] });
});

app.post('/api/volunteers', (req, res) => {
  const db = loadDB();
  const { name, role, lake } = req.body;
  if (!name || !lake) {
    return res.status(400).json({ success: false, message: 'Name and target water body are required' });
  }

  const newVol = {
    id: `vol-${Date.now().toString().slice(-4)}`,
    name,
    role: role || 'Water Body Volunteer',
    lake,
    badge: 'Bronze Guard',
    reportsSubmitted: 1
  };

  db.volunteers = db.volunteers || [];
  db.volunteers.unshift(newVol);
  saveDB(db);

  res.status(201).json({ success: true, data: newVol });
});

// 8. Single Water Body
app.get('/api/water-bodies/:id', (req, res) => {
  const db = loadDB();
  const wb = db.waterBodies.find(w => w.id === req.params.id);
  if (!wb) return res.status(404).json({ success: false, message: 'Water body not found' });
  
  const sensors = db.sensors.filter(s => s.waterBodyId === wb.id);
  const surveys = db.surveys.filter(s => s.waterBodyId === wb.id);
  const restoration = db.restorationProjects.filter(r => r.waterBodyId === wb.id);
  
  res.json({ success: true, data: { ...wb, sensors, surveys, restoration } });
});

// 9. Sensors Status
app.get('/api/sensors', (req, res) => {
  const db = loadDB();
  res.json({ success: true, data: db.sensors });
});

// 10. Surveys List & Submit
app.get('/api/surveys', (req, res) => {
  const db = loadDB();
  res.json({ success: true, data: db.surveys });
});

app.post('/api/surveys', (req, res) => {
  const db = loadDB();
  const { waterBodyId, reporterName, phone, category, location, description, photoUrl, lat, lng } = req.body;
  
  if (!waterBodyId || !category || !description) {
    return res.status(400).json({ success: false, message: 'Water body, category, and description are required' });
  }

  let aiFoamIndex = '12%';
  let aiAlgaeScore = '24%';
  let severity = 'Medium';

  if (category === 'Toxic Foam') {
    aiFoamIndex = `${Math.floor(Math.random() * 25) + 75}%`;
    severity = 'Critical';
  } else if (category === 'Algae Bloom') {
    aiAlgaeScore = `${Math.floor(Math.random() * 30) + 70}%`;
    severity = 'High';
  } else if (category === 'Industrial Waste Dumping') {
    severity = 'Critical';
  }

  const newSurvey = {
    id: `srv-${Date.now().toString().slice(-5)}`,
    waterBodyId,
    reporterName: reporterName || 'Anonymous Citizen',
    phone: phone || 'N/A',
    category,
    severity,
    location: location || 'Delhi GPS Tagged Location',
    lat: lat || 28.6139,
    lng: lng || 77.2090,
    description,
    aiFoamIndex,
    aiAlgaeScore,
    photoUrl: photoUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    status: 'Pending Verification',
    assignedAgency: 'Delhi Jal Board Inspection Team',
    createdAt: new Date().toISOString()
  };

  db.surveys.unshift(newSurvey);
  saveDB(db);

  sseClients.forEach(client => {
    client.res.write(`data: ${JSON.stringify({ type: 'NEW_SURVEY', payload: newSurvey })}\n\n`);
  });

  res.status(201).json({ success: true, data: newSurvey });
});

app.patch('/api/surveys/:id', (req, res) => {
  const db = loadDB();
  const survey = db.surveys.find(s => s.id === req.params.id);
  if (!survey) return res.status(404).json({ success: false, message: 'Survey not found' });

  if (req.body.status) survey.status = req.body.status;
  if (req.body.assignedAgency) survey.assignedAgency = req.body.assignedAgency;
  saveDB(db);

  res.json({ success: true, data: survey });
});

// 11. Restoration Projects
app.get('/api/restoration-projects', (req, res) => {
  const db = loadDB();
  res.json({ success: true, data: db.restorationProjects });
});

// 12. Analytics Summary
app.get('/api/analytics/summary', (req, res) => {
  const db = loadDB();
  const totalWaterBodies = db.waterBodies.length;
  const yamunaBodies = db.waterBodies.filter(w => w.name.includes('Yamuna'));
  const yamunaAvgWqi = Math.round(yamunaBodies.reduce((acc, w) => acc + w.wqiScore, 0) / (yamunaBodies.length || 1));
  const overallAvgWqi = Math.round(db.waterBodies.reduce((acc, w) => acc + w.wqiScore, 0) / totalWaterBodies);

  const criticalCount = db.waterBodies.filter(w => w.wqiStatus === 'Critical').length;
  const healthyCount = db.waterBodies.filter(w => w.wqiStatus === 'Healthy' || w.wqiStatus === 'Excellent').length;
  const activeSurveys = db.surveys.filter(s => s.status !== 'Resolved').length;

  res.json({
    success: true,
    data: {
      totalWaterBodies,
      yamunaAvgWqi,
      overallAvgWqi,
      criticalCount,
      healthyCount,
      activeSurveys,
      totalSensors: db.sensors.length,
      onlineSensors: db.sensors.filter(s => s.status === 'Online').length
    }
  });
});

// 13. Telemetry History
app.get('/api/telemetry/history/:waterBodyId', (req, res) => {
  const db = loadDB();
  const wb = db.waterBodies.find(w => w.id === req.params.waterBodyId) || db.waterBodies[0];
  
  const history = [];
  const now = Date.now();
  for (let i = 11; i >= 0; i--) {
    const time = new Date(now - i * 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const noise = (Math.random() - 0.5) * 0.4;
    const doVal = Math.max(0.5, +(wb.dissolvedOxygen + noise).toFixed(2));
    const bodVal = Math.max(1.0, +(wb.bod + (Math.random() - 0.5) * 2.0).toFixed(1));
    const turbVal = Math.max(5, Math.round(wb.turbidity + (Math.random() - 0.5) * 8));
    const phVal = +(wb.ph + (Math.random() - 0.5) * 0.1).toFixed(2);
    const { wqiScore } = calculateWQI(phVal, doVal, bodVal, turbVal);

    history.push({
      timestamp: time,
      dissolvedOxygen: doVal,
      bod: bodVal,
      turbidity: turbVal,
      ph: phVal,
      wqiScore
    });
  }

  res.json({ success: true, waterBody: wb.name, data: history });
});

// 14. Server-Sent Events (SSE) Live Telemetry Stream
app.get('/api/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const clientId = Date.now();
  sseClients.push({ id: clientId, res });

  req.on('close', () => {
    sseClients = sseClients.filter(c => c.id !== clientId);
  });
});

setInterval(() => {
  if (sseClients.length === 0) return;

  const db = loadDB();
  const randomIndex = Math.floor(Math.random() * db.waterBodies.length);
  const wb = db.waterBodies[randomIndex];

  const doDelta = (Math.random() - 0.5) * 0.15;
  const bodDelta = (Math.random() - 0.5) * 0.5;
  const turbDelta = Math.floor((Math.random() - 0.5) * 3);

  wb.dissolvedOxygen = Math.max(0.4, +(wb.dissolvedOxygen + doDelta).toFixed(2));
  wb.bod = Math.max(1.0, +(wb.bod + bodDelta).toFixed(1));
  wb.turbidity = Math.max(5, Math.min(120, wb.turbidity + turbDelta));
  
  const { wqiScore, wqiStatus } = calculateWQI(wb.ph, wb.dissolvedOxygen, wb.bod, wb.turbidity);
  wb.wqiScore = wqiScore;
  wb.wqiStatus = wqiStatus;
  wb.lastUpdated = new Date().toISOString();

  saveDB(db);

  const updatePayload = {
    type: 'TELEMETRY_TICK',
    payload: {
      waterBodyId: wb.id,
      name: wb.name,
      dissolvedOxygen: wb.dissolvedOxygen,
      bod: wb.bod,
      turbidity: wb.turbidity,
      ph: wb.ph,
      wqiScore: wb.wqiScore,
      wqiStatus: wb.wqiStatus,
      timestamp: new Date().toLocaleTimeString()
    }
  };

  sseClients.forEach(client => {
    client.res.write(`data: ${JSON.stringify(updatePayload)}\n\n`);
  });
}, 3000);

app.listen(PORT, () => {
  console.log(`🌊 Monitoring of Water Bodies Server running on http://localhost:${PORT}`);
});
