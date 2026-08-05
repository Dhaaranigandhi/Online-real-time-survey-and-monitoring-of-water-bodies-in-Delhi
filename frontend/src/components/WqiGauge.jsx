import React from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';

export default function WqiGauge({ waterBody }) {
  if (!waterBody) return null;

  const getWqiColor = (score) => {
    if (score < 35) return { bg: 'from-red-500 to-rose-600', text: 'text-red-400', border: 'border-red-500/40', badge: 'bg-red-500/20 text-red-300' };
    if (score < 55) return { bg: 'from-amber-500 to-orange-600', text: 'text-amber-400', border: 'border-amber-500/40', badge: 'bg-amber-500/20 text-amber-300' };
    if (score < 75) return { bg: 'from-blue-500 to-indigo-600', text: 'text-blue-400', border: 'border-blue-500/40', badge: 'bg-blue-500/20 text-blue-300' };
    return { bg: 'from-emerald-500 to-teal-600', text: 'text-emerald-400', border: 'border-emerald-500/40', badge: 'bg-emerald-500/20 text-emerald-300' };
  };

  const colors = getWqiColor(waterBody.wqiScore);

  const params = [
    {
      name: 'Dissolved Oxygen (DO)',
      value: `${waterBody.dissolvedOxygen} mg/L`,
      standard: '> 5.0 mg/L (CPCB Class SW-II)',
      percent: Math.min(100, Math.round((waterBody.dissolvedOxygen / 7.0) * 100)),
      isHealthy: waterBody.dissolvedOxygen >= 4.0,
      impact: waterBody.dissolvedOxygen < 2.0 ? 'Fish Mortality Hazard' : 'Adequate Aquatic Life Support'
    },
    {
      name: 'Biochemical Oxygen Demand (BOD)',
      value: `${waterBody.bod} mg/L`,
      standard: '< 3.0 mg/L (Bathing Quality)',
      percent: Math.min(100, Math.round((waterBody.bod / 40.0) * 100)),
      isHealthy: waterBody.bod <= 6.0,
      impact: waterBody.bod > 25 ? 'Severe Organic Effluent Pollution' : 'Moderate Organic Load'
    },
    {
      name: 'pH Hydro-Acidity',
      value: `${waterBody.ph}`,
      standard: '6.5 - 8.5 (Standard Range)',
      percent: Math.round(((waterBody.ph - 6) / 4) * 100),
      isHealthy: waterBody.ph >= 6.5 && waterBody.ph <= 8.5,
      impact: 'Balanced Alkalinity'
    },
    {
      name: 'Turbidity',
      value: `${waterBody.turbidity} NTU`,
      standard: '< 10 NTU (Desirable)',
      percent: Math.min(100, Math.round((waterBody.turbidity / 100.0) * 100)),
      isHealthy: waterBody.turbidity <= 25,
      impact: waterBody.turbidity > 50 ? 'High Suspended Solids / Foam' : 'Clear Water Clarity'
    }
  ];

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-5">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">{waterBody.code}</span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${colors.badge} ${colors.border}`}>
              {waterBody.wqiStatus}
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-white">{waterBody.name}</h2>
          <p className="text-xs text-slate-400">
            Managed by: <span className="text-slate-300 font-medium">{waterBody.managingAgency}</span> • {waterBody.areaHectares} Hectares
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 bg-slate-950/70 p-3.5 rounded-2xl border border-slate-800">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={`${colors.text}`}
                strokeDasharray={`${waterBody.wqiScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-extrabold text-xl text-white font-mono leading-none">{waterBody.wqiScore}</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">WQI INDEX</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-300">Water Quality Index</div>
            <div className="text-[11px] text-slate-500 max-w-[140px] leading-tight">
              Computed in real-time via CPCB Water Quality Index Algorithm.
            </div>
          </div>
        </div>
      </div>

      {waterBody.threats && waterBody.threats.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-amber-300 block mb-1">Active Environmental Vulnerabilities:</span>
            <div className="flex flex-wrap gap-1.5">
              {waterBody.threats.map((threat, idx) => (
                <span key={idx} className="bg-amber-950/80 text-amber-200 text-[11px] px-2 py-0.5 rounded border border-amber-500/20 font-medium">
                  • {threat}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {params.map((param, index) => (
          <div key={index} className="glass-card rounded-xl p-4 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                {param.isHealthy ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                )}
                {param.name}
              </span>
              <span className="font-mono font-extrabold text-sm text-white bg-slate-900 px-2.5 py-1 rounded border border-slate-700/60">
                {param.value}
              </span>
            </div>

            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  param.isHealthy ? 'bg-gradient-to-r from-teal-500 to-emerald-400' : 'bg-gradient-to-r from-amber-500 to-rose-500'
                }`}
                style={{ width: `${param.percent}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>CPCB Safe Standard: <span className="text-slate-300 font-mono">{param.standard}</span></span>
              <span className={param.isHealthy ? 'text-emerald-400' : 'text-amber-400'}>{param.impact}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
