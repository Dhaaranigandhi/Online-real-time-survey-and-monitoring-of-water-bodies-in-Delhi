import React from 'react';
import { NavLink } from 'react-router-dom';
import { Waves, Activity, Map, FileText, Wrench, BarChart2, ShieldAlert, GitCompare, Cpu, Droplets, Users, Camera, Bell, Clock, Download } from 'lucide-react';

export default function Navbar({ sseConnected, activeAlertCount, onOpenSurveyModal }) {
  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: Activity },
    { path: '/map', label: 'GIS Map', icon: Map },
    { path: '/vision-lab', label: 'HydroVision AI', icon: Camera },
    { path: '/compare', label: 'HydroCompare', icon: GitCompare },
    { path: '/ai-forecast', label: 'AI Predictor', icon: Cpu },
    { path: '/time-machine', label: 'Time Machine', icon: Clock },
    { path: '/alert-center', label: 'HydroAlert', icon: Bell },
    { path: '/drains', label: 'DrainNet', icon: Droplets },
    { path: '/export-hub', label: 'Export Data', icon: Download },
    { path: '/surveys', label: 'Citizen Portal', icon: FileText, badge: activeAlertCount },
    { path: '/restoration', label: 'Restoration', icon: Wrench },
    { path: '/community', label: 'JalMitra', icon: Users },
    { path: '/analytics', label: 'Telemetry', icon: BarChart2 },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-cyan-500/20 shadow-xl shadow-cyan-950/20">
      <div className="bg-gradient-to-r from-slate-950 via-cyan-950/60 to-slate-950 px-4 py-1.5 text-xs flex justify-between items-center border-b border-slate-800/80">
        <div className="flex items-center gap-2.5 text-slate-300 overflow-hidden">
          <span className="flex h-2.5 w-2.5 relative">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${sseConnected ? 'bg-cyan-400' : 'bg-amber-400'} opacity-75`}></span>
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${sseConnected ? 'bg-cyan-400' : 'bg-amber-400'}`}></span>
          </span>
          <span className="font-mono text-cyan-400 uppercase tracking-widest text-[11px] font-bold">
            {sseConnected ? 'LIVE TELEMETRY STREAM ONLINE' : 'CONNECTING STREAM SERVER...'}
          </span>
          <span className="text-slate-700">|</span>
          <span className="truncate text-slate-400 font-sans">
            Monitoring of Water Bodies • Real-Time Environmental GIS & AI Vision System
          </span>
        </div>
        <div className="flex items-center gap-4 shrink-0 text-slate-400 font-mono text-[11px]">
          <span className="hidden sm:inline text-slate-400">CPCB / DJB Standard</span>
          <span className="text-slate-700">|</span>
          <span className="text-cyan-400 font-bold">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/dashboard" className="flex items-center gap-3 group">
            <div className="p-2.5 rounded-2xl bg-gradient-to-br from-cyan-400 via-teal-500 to-emerald-500 text-slate-950 shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400/30 group-hover:scale-105 transition">
              <Waves className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5">
                  Monitoring of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">Water Bodies</span>
                </h1>
                <span className="bg-cyan-500/15 text-cyan-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-cyan-500/40">
                  ULTRA v4.5
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Environmental GIS Survey & Water Telemetry System
              </p>
            </div>
          </NavLink>

          <nav className="hidden 2xl:flex items-center space-x-1">
            {navLinks.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.path}
                  to={tab.path}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 relative ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400 animate-pulse' : 'text-slate-400'}`} />
                      {tab.label}
                      {tab.badge > 0 && (
                        <span className="ml-1 px-1.5 py-0.5 text-[9px] font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 rounded-full animate-bounce">
                          {tab.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSurveyModal}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition hover:scale-105 active:scale-95"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Report Issue</span>
            </button>
          </div>
        </div>
      </div>

      <div className="2xl:hidden flex overflow-x-auto border-t border-slate-800 px-2 py-1.5 gap-1.5 scrollbar-none bg-slate-950/80">
        {navLinks.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:bg-slate-800/40'
                }`
              }
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </NavLink>
          );
        })}
      </div>
    </header>
  );
}
