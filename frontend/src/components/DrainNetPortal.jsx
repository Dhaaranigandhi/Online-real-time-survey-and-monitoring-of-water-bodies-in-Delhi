import React, { useState, useEffect } from 'react';
import { Droplets, Activity, ShieldAlert, CheckCircle2, Building, Flame } from 'lucide-react';

export default function DrainNetPortal() {
  const [drains, setDrains] = useState([]);

  useEffect(() => {
    fetch('/api/drains')
      .then(res => res.json())
      .then(data => {
        if (data.success) setDrains(data.data);
      })
      .catch(err => console.error('Error fetching drains:', err));
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-teal-400 font-bold uppercase tracking-wider mb-1">
            <Droplets className="w-3.5 h-3.5" />
            Delhi Municipal DrainNet Outfalls
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Major Sewage Drain Outfalls & STP Interception Tracker
          </h2>
          <p className="text-xs text-slate-400">
            Monitoring flow volume (MGD), BOD load, and sewage treatment plant (STP) interception efficiency.
          </p>
        </div>

        <div className="bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 text-xs font-mono text-slate-300">
          Total Drain Discharge: <span className="text-teal-400 font-bold font-mono">812 MGD</span>
        </div>
      </div>

      {/* Drains Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {drains.map((dr) => (
          <div key={dr.id} className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                  {dr.id}
                </span>
                <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                  {dr.status}
                </span>
              </div>

              <h3 className="font-extrabold text-base text-white">{dr.name}</h3>

              <div className="grid grid-cols-2 gap-2 bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-xs font-mono">
                <div>
                  <span className="text-slate-500 text-[10px] block">Flow Discharge</span>
                  <span className="text-teal-300 font-bold text-sm">{dr.dischargeMGD} MGD</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Effluent BOD</span>
                  <span className="text-rose-400 font-bold text-sm">{dr.bodLevel} mg/L</span>
                </div>
              </div>

              {/* STP Interception progress bar */}
              <div className="space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">STP Trap Interception</span>
                  <span className="text-emerald-400 font-mono">{dr.stpInterception}</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full rounded-full"
                    style={{ width: dr.stpInterception }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-between text-[11px] text-slate-400 font-mono">
              <span>Channel Length: {dr.lengthKm} km</span>
              <span className="text-teal-400 font-semibold">Live Telemetry</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
