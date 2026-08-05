import React, { useState } from 'react';
import { ShieldAlert, Bell, Volume2, Send, CheckCircle2, AlertOctagon, PhoneCall, Sliders } from 'lucide-react';

export default function HydroAlertCenter() {
  const [minDoThreshold, setMinDoThreshold] = useState(2.0);
  const [maxBodThreshold, setMaxBodThreshold] = useState(25.0);
  const [isSirenActive, setIsSirenActive] = useState(false);
  const [dispatchLogs, setDispatchLogs] = useState([
    { id: 'log-01', time: '10:42 AM', target: '+91 11 2353 8444 (DJB Emergency Response)', type: 'SMS & Automated IVR', status: 'Delivered', msg: 'CRITICAL: Yamuna Okhla DO fell to 1.2 mg/L! Anti-foam unit dispatched.' },
    { id: 'log-02', time: '08:15 AM', target: '+91 11 2381 4334 (CPCB Central Cell)', type: 'Automated Dispatch', status: 'Delivered', msg: 'WARNING: Najafgarh Drain BOD exceeded 58 mg/L. Outfall gate check triggered.' }
  ]);

  const handleToggleSiren = () => {
    setIsSirenActive(!isSirenActive);
  };

  const handleSimulateDispatch = () => {
    const newLog = {
      id: `log-${Date.now().toString().slice(-4)}`,
      time: new Date().toLocaleTimeString(),
      target: '+91 11 2353 8444 (DJB Command Center)',
      type: 'EMERGENCY DISPATCH',
      status: 'Delivered',
      msg: `ALERT TRIGGERED: Threshold breach DO < ${minDoThreshold} mg/L or BOD > ${maxBodThreshold} mg/L!`
    };
    setDispatchLogs([newLog, ...dispatchLogs]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-rose-400 font-bold uppercase tracking-wider mb-1">
            <AlertOctagon className="w-3.5 h-3.5" />
            HydroAlert Automated Dispatch & Siren Network
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Emergency Threshold Configurator & Automated Alarm Siren
          </h2>
          <p className="text-xs text-slate-400">
            Configure automated triggers for DJB anti-foam units, CPCB emergency dispatch, and siren alerts.
          </p>
        </div>

        <button
          onClick={handleToggleSiren}
          className={`px-4 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 transition ${
            isSirenActive
              ? 'bg-rose-500 text-white animate-bounce shadow-lg shadow-rose-500/50'
              : 'bg-slate-800 text-rose-300 border border-rose-500/40 hover:bg-slate-700'
          }`}
        >
          <Volume2 className={`w-4 h-4 ${isSirenActive ? 'animate-spin' : ''}`} />
          <span>{isSirenActive ? 'SIREN ALARM ACTIVE [CLICK TO MUTE]' : 'TEST EMERGENCY SIREN'}</span>
        </button>
      </div>

      {/* Active Siren Banner */}
      {isSirenActive && (
        <div className="bg-rose-500/20 border-2 border-rose-500 p-4 rounded-2xl flex items-center gap-3 animate-pulse text-xs font-bold text-rose-200">
          <AlertOctagon className="w-6 h-6 text-rose-400 shrink-0 animate-spin" />
          <div className="flex-1">
            <span className="text-sm font-extrabold block text-rose-300">EMERGENCY HYDRO-SIREN BROADCASTING LIVE</span>
            <span>Alerting DJB Okhla & Kalindi Kunj Field Stations • Automatic SMS Dispatched</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Threshold Configurator (Left 6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-5 rounded-2xl border border-slate-800 space-y-5">
          <h3 className="font-bold text-white text-sm border-b border-slate-800 pb-3 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Automated Alert Threshold Controls
          </h3>

          <div className="space-y-4 text-xs">
            <div className="space-y-2 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-300">Minimum DO Alert Level</span>
                <span className="text-rose-400 font-mono">{minDoThreshold} mg/L</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="4.0"
                step="0.1"
                value={minDoThreshold}
                onChange={(e) => setMinDoThreshold(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Triggers emergency siren if Dissolved Oxygen falls below limit</span>
            </div>

            <div className="space-y-2 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-300">Maximum BOD Alert Level</span>
                <span className="text-amber-400 font-mono">{maxBodThreshold} mg/L</span>
              </div>
              <input
                type="range"
                min="10"
                max="45"
                step="1"
                value={maxBodThreshold}
                onChange={(e) => setMaxBodThreshold(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Triggers DJB Inspector dispatch if BOD exceeds limit</span>
            </div>
          </div>

          <button
            onClick={handleSimulateDispatch}
            className="w-full py-2.5 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-slate-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow"
          >
            <Send className="w-4 h-4" />
            <span>Simulate SMS & Dispatch Emergency Alert</span>
          </button>
        </div>

        {/* Dispatch Log Matrix (Right 6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm border-b border-slate-800 pb-3 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-cyan-400" />
            Live Emergency SMS & Dispatch Activity Log
          </h3>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {dispatchLogs.map((log) => (
              <div key={log.id} className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-cyan-400 font-bold">{log.time}</span>
                  <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold border border-emerald-500/30">
                    {log.status}
                  </span>
                </div>
                <div className="font-bold text-white">{log.target}</div>
                <p className="text-[11px] text-slate-300 font-mono">{log.msg}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
