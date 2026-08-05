import React from 'react';
import { Waves, Cpu, AlertTriangle, Droplet } from 'lucide-react';

export default function HeaderStats({ summary }) {
  if (!summary) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Metric 1: Yamuna Pollution Meter */}
      <div className="glass-card rounded-2xl p-4 border border-rose-500/30 bg-gradient-to-br from-slate-900/90 via-slate-900 to-rose-950/20 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <Waves className="w-4 h-4 text-rose-400 animate-pulse" />
            Yamuna River WQI
          </span>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/40 neon-glow-red">
            CRITICAL
          </span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight">{summary.yamunaAvgWqi}</span>
            <span className="text-xs text-slate-400 font-mono">/ 100 WQI</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-rose-400 block font-bold">Toxic Foam Alert</span>
            <span className="text-[10px] text-slate-400">Okhla Barrage Zone</span>
          </div>
        </div>
        <div className="mt-3.5 w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-rose-500 to-red-600 h-full rounded-full" style={{ width: `${summary.yamunaAvgWqi}%` }}></div>
        </div>
      </div>

      {/* Metric 2: Delhi Lakes Average WQI */}
      <div className="glass-card rounded-2xl p-4 border border-cyan-500/30 bg-gradient-to-br from-slate-900/90 via-slate-900 to-cyan-950/20">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <Droplet className="w-4 h-4 text-cyan-400" />
            Lakes Health Index
          </span>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 neon-glow-teal">
            MODERATE
          </span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight">{summary.overallAvgWqi}</span>
            <span className="text-xs text-slate-400 font-mono">/ 100 Avg</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-emerald-400 block font-bold">2 Restored Lakes</span>
            <span className="text-[10px] text-slate-400">Hauz Khas & Smriti Van</span>
          </div>
        </div>
        <div className="mt-3.5 w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-cyan-400 to-teal-500 h-full rounded-full" style={{ width: `${summary.overallAvgWqi}%` }}></div>
        </div>
      </div>

      {/* Metric 3: Active IoT Sensor Telemetry Nodes */}
      <div className="glass-card rounded-2xl p-4 border border-blue-500/30 bg-gradient-to-br from-slate-900/90 via-slate-900 to-blue-950/20">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <Cpu className="w-4 h-4 text-blue-400" />
            IoT Telemetry Nodes
          </span>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-blue-500/20 text-blue-300 border border-blue-500/40 neon-glow-blue">
            ONLINE
          </span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight">{summary.onlineSensors}</span>
            <span className="text-xs text-slate-400 font-mono">/ {summary.totalSensors} Active</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-cyan-400 block font-bold">4G LTE / LoRaWAN</span>
            <span className="text-[10px] text-slate-400">3s Stream Refresh</span>
          </div>
        </div>
        <div className="mt-3.5 w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full" style={{ width: '100%' }}></div>
        </div>
      </div>

      {/* Metric 4: Public Geotagged Reports */}
      <div className="glass-card rounded-2xl p-4 border border-amber-500/30 bg-gradient-to-br from-slate-900/90 via-slate-900 to-amber-950/20">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Active Survey Tickets
          </span>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40">
            DISPATCHED
          </span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight">{summary.activeSurveys}</span>
            <span className="text-xs text-slate-400 font-mono">Pending Tickets</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-amber-400 block font-bold">DJB Anti-Foam Unit</span>
            <span className="text-[10px] text-slate-400">Field Officer Active</span>
          </div>
        </div>
        <div className="mt-3.5 w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full" style={{ width: '70%' }}></div>
        </div>
      </div>
    </div>
  );
}
