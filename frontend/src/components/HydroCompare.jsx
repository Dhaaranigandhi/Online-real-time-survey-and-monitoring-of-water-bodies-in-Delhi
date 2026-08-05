import React, { useState } from 'react';
import { GitCompare, ArrowRightLeft, ShieldAlert, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';

export default function HydroCompare({ waterBodies }) {
  const [wbId1, setWbId1] = useState(waterBodies[0]?.id || 'wb-1');
  const [wbId2, setWbId2] = useState(waterBodies[3]?.id || 'wb-4');

  const wb1 = waterBodies.find(w => w.id === wbId1) || waterBodies[0];
  const wb2 = waterBodies.find(w => w.id === wbId2) || waterBodies[1];

  const compareParams = [
    { name: 'Water Quality Index (WQI)', key: 'wqiScore', unit: 'Score / 100', target: '> 75' },
    { name: 'Dissolved Oxygen (DO)', key: 'dissolvedOxygen', unit: 'mg/L', target: '> 5.0' },
    { name: 'Biochemical Oxygen Demand (BOD)', key: 'bod', unit: 'mg/L', target: '< 3.0' },
    { name: 'Turbidity Index', key: 'turbidity', unit: 'NTU', target: '< 10' },
    { name: 'pH Hydro-Acidity', key: 'ph', unit: 'pH', target: '6.5 - 8.5' },
    { name: 'Heavy Metal Concentration', key: 'heavyMetalsPpm', unit: 'PPM', target: '< 0.01' },
    { name: 'Surface Area Coverage', key: 'areaHectares', unit: 'Hectares', target: 'N/A' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-teal-400 font-bold uppercase tracking-wider mb-1">
            <GitCompare className="w-3.5 h-3.5" />
            HydroCompare Analytics Engine
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Water Body Side-by-Side Parameter Matrix
          </h2>
          <p className="text-xs text-slate-400">
            Compare water quality parameters, environmental health, and threats between Delhi water bodies.
          </p>
        </div>
      </div>

      {/* Selectors Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="space-y-1">
          <label className="text-xs font-bold text-teal-400 uppercase tracking-wider block">Primary Water Body (A)</label>
          <select
            value={wbId1}
            onChange={(e) => setWbId1(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-semibold focus:border-teal-500 focus:outline-none"
          >
            {waterBodies.map(w => (
              <option key={w.id} value={w.id}>{w.name} ({w.zone}) - WQI: {w.wqiScore}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-blue-400 uppercase tracking-wider block">Secondary Water Body (B)</label>
          <select
            value={wbId2}
            onChange={(e) => setWbId2(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-semibold focus:border-blue-500 focus:outline-none"
          >
            {waterBodies.map(w => (
              <option key={w.id} value={w.id}>{w.name} ({w.zone}) - WQI: {w.wqiScore}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Side by Side Comparison Table */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800">
        <div className="grid grid-cols-3 bg-slate-900/90 px-6 py-4 border-b border-slate-800 text-xs font-bold uppercase tracking-wider text-slate-300">
          <div>Water Metric / Parameter</div>
          <div className="text-center text-teal-400">{wb1?.name}</div>
          <div className="text-center text-blue-400">{wb2?.name}</div>
        </div>

        <div className="divide-y divide-slate-800/60 text-xs">
          {compareParams.map((param, index) => {
            const val1 = wb1 ? wb1[param.key] : 'N/A';
            const val2 = wb2 ? wb2[param.key] : 'N/A';

            return (
              <div key={index} className="grid grid-cols-3 px-6 py-4 items-center hover:bg-slate-900/40 transition">
                <div>
                  <span className="font-bold text-white block">{param.name}</span>
                  <span className="text-[10px] text-slate-500 font-mono">CPCB Safe Standard: {param.target}</span>
                </div>
                <div className="text-center font-mono font-extrabold text-sm text-teal-300">
                  {val1} <span className="text-[10px] text-slate-500 font-sans">{param.unit}</span>
                </div>
                <div className="text-center font-mono font-extrabold text-sm text-blue-300">
                  {val2} <span className="text-[10px] text-slate-500 font-sans">{param.unit}</span>
                </div>
              </div>
            );
          })}

          {/* Managing Agency Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center bg-slate-950/40">
            <div>
              <span className="font-bold text-white block">Managing Nodal Agency</span>
            </div>
            <div className="text-center font-medium text-slate-300 text-xs">{wb1?.managingAgency}</div>
            <div className="text-center font-medium text-slate-300 text-xs">{wb2?.managingAgency}</div>
          </div>

          {/* Environmental Threats Row */}
          <div className="grid grid-cols-3 px-6 py-4 items-center">
            <div>
              <span className="font-bold text-white block">Key Environmental Vulnerabilities</span>
            </div>
            <div className="text-center text-xs">
              {wb1?.threats?.map((t, i) => (
                <span key={i} className="inline-block bg-red-500/15 text-red-300 text-[10px] px-2 py-0.5 rounded m-0.5 border border-red-500/20">
                  {t}
                </span>
              ))}
            </div>
            <div className="text-center text-xs">
              {wb2?.threats?.map((t, i) => (
                <span key={i} className="inline-block bg-amber-500/15 text-amber-300 text-[10px] px-2 py-0.5 rounded m-0.5 border border-amber-500/20">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
