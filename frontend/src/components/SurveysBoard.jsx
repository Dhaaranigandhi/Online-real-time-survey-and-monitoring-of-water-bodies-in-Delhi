import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Clock, User, Filter, AlertTriangle } from 'lucide-react';

export default function SurveysBoard({ surveys, onUpdateStatus, onOpenSurveyModal }) {
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredSurveys = surveys.filter(s => {
    if (filterStatus === 'ALL') return true;
    return s.status === filterStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending Verification':
        return <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>;
      case 'In Progress':
        return <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> In Action</span>;
      case 'Resolved':
        return <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Resolved</span>;
      default:
        return <span className="bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full text-xs font-bold">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-teal-400" />
            Citizen Geotagged Survey & Incident Tracking Board
          </h2>
          <p className="text-xs text-slate-400">
            Real-time public incident reports logged across Yamuna riverbanks and Delhi lakes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900">All Statuses</option>
              <option value="Pending Verification" className="bg-slate-900">Pending</option>
              <option value="In Progress" className="bg-slate-900">In Progress</option>
              <option value="Resolved" className="bg-slate-900">Resolved</option>
            </select>
          </div>

          <button
            onClick={onOpenSurveyModal}
            className="px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-bold text-xs rounded-xl shadow hover:brightness-110"
          >
            + Submit New Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSurveys.map((srv) => (
          <div key={srv.id} className="glass-card rounded-2xl p-4 border border-slate-800/80 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="relative h-40 rounded-xl overflow-hidden border border-slate-800">
                <img
                  src={srv.photoUrl}
                  alt={srv.category}
                  className="w-full h-full object-cover transition duration-300"
                />
                <div className="absolute top-2 left-2">
                  {getStatusBadge(srv.status)}
                </div>
                <div className="absolute bottom-2 right-2 bg-slate-950/80 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-teal-300 font-bold border border-slate-700">
                  ID: {srv.id}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-widest block">
                  {srv.category}
                </span>
                <h4 className="font-bold text-base text-white line-clamp-1">{srv.location}</h4>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">{srv.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-slate-900/90 p-2.5 rounded-xl border border-slate-800/80 text-[11px] font-mono">
                <div>
                  <span className="text-slate-500 block text-[9px]">AI Foam Index</span>
                  <span className="text-amber-400 font-bold">{srv.aiFoamIndex || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">AI Algae Score</span>
                  <span className="text-emerald-400 font-bold">{srv.aiAlgaeScore || 'N/A'}</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 space-y-1 pt-1 border-t border-slate-800">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-500" />
                  <span>Reported by: <strong className="text-slate-200">{srv.reporterName}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>{new Date(srv.createdAt).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <span className="text-[10px] text-slate-400">Update Ticket:</span>
              <select
                value={srv.status}
                onChange={(e) => onUpdateStatus(srv.id, e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-200 text-xs font-semibold rounded-lg px-2.5 py-1 focus:border-teal-500 focus:outline-none cursor-pointer"
              >
                <option value="Pending Verification">Pending</option>
                <option value="In Progress">In Action</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
