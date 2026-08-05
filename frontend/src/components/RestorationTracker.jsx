import React from 'react';
import { Clock, Building2, Layers, CheckCircle2 } from 'lucide-react';

export default function RestorationTracker({ projects }) {
  return (
    <div className="space-y-6">
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-teal-400 font-bold uppercase tracking-wider mb-1">
            <Building2 className="w-3.5 h-3.5" />
            Delhi Jal Board & DDA Master Plan
          </div>
          <h2 className="text-xl font-extrabold text-white">
            "Jal Punaruddhar" Water Body Restoration Tracker
          </h2>
          <p className="text-xs text-slate-400">
            Active bio-remediation, sewage interception, and eco-restoration projects across Delhi water bodies.
          </p>
        </div>

        <div className="bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 text-xs font-mono text-slate-300">
          Total Sanctioned Budget: <span className="text-teal-400 font-bold font-mono">₹ 504.7 Crores</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => (
          <div key={proj.id} className="glass-card rounded-2xl p-5 border border-slate-800/80 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded-lg border border-teal-500/20">
                  {proj.agency}
                </span>
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Target: {proj.targetCompletion}
                </span>
              </div>

              <h3 className="font-extrabold text-base text-white">{proj.title}</h3>

              <div className="space-y-1.5 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Completion Milestone</span>
                  <span className="text-teal-300 font-mono">{proj.progressPercent}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-teal-500 via-emerald-400 to-blue-500 h-full rounded-full transition-all duration-700"
                    style={{ width: `${proj.progressPercent}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-teal-400" />
                  Key Eco-Interventions Implemented:
                </span>
                <div className="space-y-1">
                  {proj.interventions.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Project Allocation:</span>
              <span className="font-mono font-bold text-white bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                ₹ {proj.budgetCrores} Crores
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
