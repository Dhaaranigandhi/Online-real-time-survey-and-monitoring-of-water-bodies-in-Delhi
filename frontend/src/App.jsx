import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeaderStats from './components/HeaderStats';
import DelhiMap from './components/DelhiMap';
import WqiGauge from './components/WqiGauge';
import TelemetryCharts from './components/TelemetryCharts';
import CitizenSurveyModal from './components/CitizenSurveyModal';
import SurveysBoard from './components/SurveysBoard';
import RestorationTracker from './components/RestorationTracker';
import HydroCompare from './components/HydroCompare';
import HydroAiForecast from './components/HydroAiForecast';
import DrainNetPortal from './components/DrainNetPortal';
import JalMitraCommunity from './components/JalMitraCommunity';
import HydroVisionLab from './components/HydroVisionLab';
import HydroAlertCenter from './components/HydroAlertCenter';
import HydroTimeMachine from './components/HydroTimeMachine';
import DataExportHub from './components/DataExportHub';
import { ShieldAlert, MapPin } from 'lucide-react';

function DashboardView({ waterBodies, selectedWaterBody, setSelectedWaterBody, telemetryHistory, liveTicks, onOpenSurveyModal }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              Delhi Water Bodies GIS Location Map
            </h2>
            <span className="text-xs text-slate-400">Click marker to inspect live telemetry</span>
          </div>
          <DelhiMap
            waterBodies={waterBodies}
            selectedWaterBody={selectedWaterBody}
            onSelectWaterBody={setSelectedWaterBody}
            onOpenSurveyModal={onOpenSurveyModal}
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-300 block uppercase tracking-wider">
              Select Water Body Monitor:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {waterBodies.map((wb) => {
                const isSelected = selectedWaterBody?.id === wb.id;
                return (
                  <button
                    key={wb.id}
                    onClick={() => setSelectedWaterBody(wb)}
                    className={`p-2.5 rounded-xl border text-left transition flex items-center justify-between ${
                      isSelected
                        ? 'bg-cyan-500/20 border-cyan-500/50 text-white shadow-inner'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="truncate">
                      <div className="font-bold text-xs truncate">{wb.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{wb.zone}</div>
                    </div>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded font-mono shrink-0 ${
                      wb.wqiStatus === 'Critical' ? 'bg-rose-500/20 text-rose-400' :
                      wb.wqiStatus === 'Poor' ? 'bg-amber-500/20 text-amber-400' :
                      wb.wqiStatus === 'Moderate' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {wb.wqiScore}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <WqiGauge waterBody={selectedWaterBody} />
        </div>
      </div>

      <TelemetryCharts
        telemetryHistory={telemetryHistory}
        selectedWaterBody={selectedWaterBody}
        liveTicks={liveTicks}
      />
    </div>
  );
}

function MainAppLayout() {
  const [waterBodies, setWaterBodies] = useState([]);
  const [selectedWaterBody, setSelectedWaterBody] = useState(null);
  const [surveys, setSurveys] = useState([]);
  const [restorationProjects, setRestorationProjects] = useState([]);
  const [summary, setSummary] = useState(null);
  const [telemetryHistory, setTelemetryHistory] = useState([]);
  const [sseConnected, setSseConnected] = useState(false);
  const [liveTicks, setLiveTicks] = useState(0);
  const [isSurveyModalOpen, setIsSurveyModalOpen] = useState(false);
  const [recentNotification, setRecentNotification] = useState(null);

  const fetchData = async () => {
    try {
      const [wbRes, srvRes, rstRes, sumRes] = await Promise.all([
        fetch('/api/water-bodies'),
        fetch('/api/surveys'),
        fetch('/api/restoration-projects'),
        fetch('/api/analytics/summary')
      ]);

      const wbData = await wbRes.json();
      const srvData = await srvRes.json();
      const rstData = await rstRes.json();
      const sumData = await sumRes.json();

      if (wbData.success) {
        setWaterBodies(wbData.data);
        if (!selectedWaterBody && wbData.data.length > 0) {
          setSelectedWaterBody(wbData.data[0]);
        }
      }
      if (srvData.success) setSurveys(srvData.data);
      if (rstData.success) setRestorationProjects(rstData.data);
      if (sumData.success) setSummary(sumData.data);
    } catch (err) {
      console.error('Error loading API data:', err);
    }
  };

  const fetchTelemetryHistory = async (wbId) => {
    try {
      const res = await fetch(`/api/telemetry/history/${wbId}`);
      const data = await res.json();
      if (data.success) {
        setTelemetryHistory(data.data);
      }
    } catch (err) {
      console.error('Error fetching telemetry history:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedWaterBody) {
      fetchTelemetryHistory(selectedWaterBody.id);
    }
  }, [selectedWaterBody]);

  useEffect(() => {
    const eventSource = new EventSource('/api/stream');

    eventSource.onopen = () => setSseConnected(true);

    eventSource.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.type === 'TELEMETRY_TICK') {
          const tick = payload.payload;
          setLiveTicks(prev => prev + 1);

          setWaterBodies(prev => prev.map(wb => {
            if (wb.id === tick.waterBodyId) {
              return {
                ...wb,
                dissolvedOxygen: tick.dissolvedOxygen,
                bod: tick.bod,
                turbidity: tick.turbidity,
                ph: tick.ph,
                wqiScore: tick.wqiScore,
                wqiStatus: tick.wqiStatus,
                lastUpdated: new Date().toISOString()
              };
            }
            return wb;
          }));

          if (selectedWaterBody && selectedWaterBody.id === tick.waterBodyId) {
            setSelectedWaterBody(prev => ({
              ...prev,
              dissolvedOxygen: tick.dissolvedOxygen,
              bod: tick.bod,
              turbidity: tick.turbidity,
              ph: tick.ph,
              wqiScore: tick.wqiScore,
              wqiStatus: tick.wqiStatus
            }));

            setTelemetryHistory(prevHistory => {
              const updated = [...prevHistory, {
                timestamp: tick.timestamp,
                dissolvedOxygen: tick.dissolvedOxygen,
                bod: tick.bod,
                turbidity: tick.turbidity,
                ph: tick.ph,
                wqiScore: tick.wqiScore
              }];
              return updated.slice(-15);
            });
          }
        } else if (payload.type === 'NEW_SURVEY') {
          const newSurvey = payload.payload;
          setSurveys(prev => [newSurvey, ...prev]);
          setRecentNotification(`Alert: New ${newSurvey.category} report submitted at ${newSurvey.location}!`);
          setTimeout(() => setRecentNotification(null), 6000);
        }
      } catch (err) {
        console.error('Error handling SSE tick:', err);
      }
    };

    eventSource.onerror = () => setSseConnected(false);

    return () => eventSource.close();
  }, [selectedWaterBody]);

  const handleSurveySubmit = async (formData) => {
    try {
      const res = await fetch('/api/surveys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) fetchData();
    } catch (err) {
      console.error('Error submitting survey:', err);
    }
  };

  const handleUpdateSurveyStatus = async (surveyId, newStatus) => {
    try {
      const res = await fetch(`/api/surveys/${surveyId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setSurveys(prev => prev.map(s => s.id === surveyId ? { ...s, status: newStatus } : s));
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans">
      <Navbar
        sseConnected={sseConnected}
        activeAlertCount={surveys.filter(s => s.status === 'Pending Verification').length}
        onOpenSurveyModal={() => setIsSurveyModalOpen(true)}
      />

      {recentNotification && (
        <div className="fixed bottom-6 right-6 z-50 glass-panel-glow border-cyan-500/40 p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-slideUp text-xs font-semibold text-cyan-200">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
          <span>{recentNotification}</span>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <HeaderStats summary={summary} waterBodies={waterBodies} />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <DashboardView
                waterBodies={waterBodies}
                selectedWaterBody={selectedWaterBody}
                setSelectedWaterBody={setSelectedWaterBody}
                telemetryHistory={telemetryHistory}
                liveTicks={liveTicks}
                onOpenSurveyModal={() => setIsSurveyModalOpen(true)}
              />
            }
          />
          <Route
            path="/map"
            element={
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-white">Full-Screen Interactive Delhi GIS Map</h2>
                  <span className="text-xs text-slate-400">CPCB & DJB Monitoring Network</span>
                </div>
                <DelhiMap
                  waterBodies={waterBodies}
                  selectedWaterBody={selectedWaterBody}
                  onSelectWaterBody={setSelectedWaterBody}
                  onOpenSurveyModal={() => setIsSurveyModalOpen(true)}
                />
              </div>
            }
          />
          <Route path="/vision-lab" element={<HydroVisionLab waterBodies={waterBodies} />} />
          <Route path="/compare" element={<HydroCompare waterBodies={waterBodies} />} />
          <Route path="/ai-forecast" element={<HydroAiForecast waterBodies={waterBodies} />} />
          <Route path="/time-machine" element={<HydroTimeMachine waterBodies={waterBodies} />} />
          <Route path="/alert-center" element={<HydroAlertCenter />} />
          <Route path="/drains" element={<DrainNetPortal />} />
          <Route path="/export-hub" element={<DataExportHub />} />
          <Route
            path="/surveys"
            element={
              <SurveysBoard
                surveys={surveys}
                onUpdateStatus={handleUpdateSurveyStatus}
                onOpenSurveyModal={() => setIsSurveyModalOpen(true)}
              />
            }
          />
          <Route path="/restoration" element={<RestorationTracker projects={restorationProjects} />} />
          <Route path="/community" element={<JalMitraCommunity waterBodies={waterBodies} />} />
          <Route
            path="/analytics"
            element={
              <div className="space-y-6">
                <TelemetryCharts
                  telemetryHistory={telemetryHistory}
                  selectedWaterBody={selectedWaterBody}
                  liveTicks={liveTicks}
                />
              </div>
            }
          />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>

      <CitizenSurveyModal
        isOpen={isSurveyModalOpen}
        onClose={() => setIsSurveyModalOpen(false)}
        waterBodies={waterBodies}
        onSubmitSurvey={handleSurveySubmit}
      />

      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">Monitoring of Water Bodies</span>
            <span>• Online Real-Time Environmental Telemetry & AI System</span>
          </div>
          <div className="font-mono text-[11px] text-slate-400">
            Delhi Jal Board (DJB) • DDA • CPCB • Wetland Authority of Delhi
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainAppLayout />
    </BrowserRouter>
  );
}
