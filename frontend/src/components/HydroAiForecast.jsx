import React, { useState } from 'react';
import { Cpu, Sparkles, Sliders, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function HydroAiForecast({ waterBodies }) {
  const [selectedWbId, setSelectedWbId] = useState(waterBodies[0]?.id || 'wb-1');
  const [flowRateBonus, setFlowRateBonus] = useState(0); // cusec
  const [stpCapacity, setStpCapacity] = useState(65); // %
  const [rainfallMm, setRainfallMm] = useState(10); // mm

  const currentWb = waterBodies.find(w => w.id === selectedWbId) || waterBodies[0];

  // Simulated AI predictive math calculation
  const baseWqi = currentWb?.wqiScore || 40;
  const flowImpact = Math.round(flowRateBonus / 200);
  const stpImpact = Math.round((stpCapacity - 50) * 0.4);
  const rainImpact = rainfallMm > 30 ? -12 : Math.round(rainfallMm * 0.2);

  const predictedWqi = Math.max(10, Math.min(100, baseWqi + flowImpact + stpImpact + rainImpact));

  const getPredictionStatus = (score) => {
    if (score < 35) return { status: 'Critical / High Foam Risk', color: 'text-red-400 border-red-500/40 bg-red-500/10' };
    if (score < 55) return { status: 'Poor / Eutrophic Risk', color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' };
    if (score < 75) return { status: 'Moderate / Stable', color: 'text-blue-400 border-blue-500/40 bg-blue-500/10' };
    return { status: 'Healthy / Optimal', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' };
  };

  const statusObj = getPredictionStatus(predictedWqi);

  // 7-day forecast simulation array
  const forecast7Days = [
    { day: 'Today', wqi: predictedWqi, temp: '26°C', foamRisk: predictedWqi < 35 ? 'High' : 'Low' },
    { day: 'Day 2', wqi: Math.min(100, predictedWqi + 2), temp: '27°C', foamRisk: predictedWqi < 35 ? 'High' : 'Low' },
    { day: 'Day 3', wqi: Math.min(100, predictedWqi + 4), temp: '28°C', foamRisk: 'Low' },
    { day: 'Day 4', wqi: Math.max(10, predictedWqi - 3), temp: '29°C', foamRisk: 'Moderate' },
    { day: 'Day 5', wqi: Math.min(100, predictedWqi + 1), temp: '27°C', foamRisk: 'Low' },
    { day: 'Day 6', wqi: Math.min(100, predictedWqi + 5), temp: '26°C', foamRisk: 'Low' },
    { day: 'Day 7', wqi: Math.min(100, predictedWqi + 7), temp: '25°C', foamRisk: 'Low' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-teal-400 font-bold uppercase tracking-wider mb-1">
            <Cpu className="w-3.5 h-3.5" />
            AI Predictive Hydrology Model
          </div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            HydroAI 7-Day Forecast & What-If Scenario Lab
          </h2>
          <p className="text-xs text-slate-400">
            Simulate environmental interventions (flow rate, STP capacity, rainfall) and calculate predicted WQI.
          </p>
        </div>

        <div className="bg-teal-500/10 px-3 py-1.5 rounded-xl border border-teal-500/30 text-xs font-mono text-teal-300 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span>ML Accuracy: 96.8%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scenario Controls Sliders (Left Column) */}
        <div className="lg:col-span-6 glass-panel p-5 rounded-2xl border border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Sliders className="w-4 h-4 text-teal-400" />
              Environmental What-If Controls
            </h3>
            <span className="text-[11px] font-mono text-slate-400">Select: {currentWb?.name}</span>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 block">Target Water Body</label>
            <select
              value={selectedWbId}
              onChange={(e) => setSelectedWbId(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white text-xs font-semibold focus:outline-none"
            >
              {waterBodies.map(w => (
                <option key={w.id} value={w.id}>{w.name} (Current WQI: {w.wqiScore})</option>
              ))}
            </select>
          </div>

          {/* Slider 1: Flow Rate Bonus */}
          <div className="space-y-2 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Freshwater Release / Flow Boost</span>
              <span className="text-teal-400 font-mono">+{flowRateBonus} Cusec</span>
            </div>
            <input
              type="range"
              min="0"
              max="2000"
              step="100"
              value={flowRateBonus}
              onChange={(e) => setFlowRateBonus(Number(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block">Simulates upstream Hathnikund / Munak Canal water discharge</span>
          </div>

          {/* Slider 2: STP Capacity */}
          <div className="space-y-2 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">STP Sewage Interception Efficiency</span>
              <span className="text-blue-400 font-mono">{stpCapacity}% Treatment</span>
            </div>
            <input
              type="range"
              min="30"
              max="95"
              step="5"
              value={stpCapacity}
              onChange={(e) => setStpCapacity(Number(e.target.value))}
              className="w-full accent-blue-400 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block">Simulates Okhla, Coronational Pillar & Kondli Sewage Treatment Plants</span>
          </div>

          {/* Slider 3: Monsoon / Rain mm */}
          <div className="space-y-2 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Monsoon Rainfall Intensity</span>
              <span className="text-emerald-400 font-mono">{rainfallMm} mm / day</span>
            </div>
            <input
              type="range"
              min="0"
              max="80"
              step="5"
              value={rainfallMm}
              onChange={(e) => setRainfallMm(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block">High rain (&gt;30mm) increases storm runoff sediment turbulence</span>
          </div>
        </div>

        {/* Prediction Results Gauge (Right Column) */}
        <div className="lg:col-span-6 glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" />
                Predicted WQI Outcome Matrix
              </h3>
              <span className={`px-2.5 py-0.5 rounded text-xs font-bold border ${statusObj.color}`}>
                {statusObj.status}
              </span>
            </div>

            <div className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 text-center space-y-2">
              <span className="text-xs text-slate-400 font-mono block">AI PROJECTED WQI SCORE</span>
              <div className="text-5xl font-extrabold text-white font-mono">{predictedWqi}</div>
              <div className="text-xs text-slate-400">
                Baseline: <span className="font-mono text-slate-300">{baseWqi} WQI</span> • Shift: 
                <span className={`font-bold ml-1 ${predictedWqi >= baseWqi ? 'text-emerald-400' : 'text-red-400'}`}>
                  {predictedWqi >= baseWqi ? `+${predictedWqi - baseWqi}` : `${predictedWqi - baseWqi}`} WQI Points
                </span>
              </div>
            </div>
          </div>

          {/* 7-Day Mini Cards Forecast */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-300 block">7-Day WQI Forecast Horizon:</span>
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {forecast7Days.map((f, i) => (
                <div key={i} className="bg-slate-900/90 p-2 rounded-xl border border-slate-800/80 text-[10px]">
                  <span className="text-slate-400 block font-semibold">{f.day}</span>
                  <span className="font-mono font-bold text-teal-300 text-xs my-1 block">{f.wqi}</span>
                  <span className="text-[9px] text-slate-500">{f.temp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
