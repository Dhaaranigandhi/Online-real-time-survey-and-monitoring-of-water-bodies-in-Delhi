import React, { useState, useEffect } from 'react';
import { Users, Award, BookOpen, UserPlus, CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function JalMitraCommunity({ waterBodies }) {
  const [volunteers, setVolunteers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    role: 'Water Body Sentinel',
    lake: waterBodies[0]?.name || 'Hauz Khas Lake'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchVolunteers = async () => {
    try {
      const res = await fetch('/api/volunteers');
      const data = await res.json();
      if (data.success) setVolunteers(data.data);
    } catch (err) {
      console.error('Error fetching volunteers:', err);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setFormData({ name: '', role: 'Water Body Sentinel', lake: waterBodies[0]?.name || 'Hauz Khas Lake' });
        fetchVolunteers();
      }
    } catch (err) {
      console.error('Error adding volunteer:', err);
    }
    setIsSubmitting(false);
  };

  const cpcbStandards = [
    { class: 'Class A', use: 'Drinking water source without conventional treatment', do: '> 6.0 mg/L', bod: '< 2.0 mg/L', ph: '6.5 - 8.5' },
    { class: 'Class B', use: 'Outdoor bathing & swimming (Yamuna Target)', do: '> 5.0 mg/L', bod: '< 3.0 mg/L', ph: '6.5 - 8.5' },
    { class: 'Class C', use: 'Drinking water source after conventional treatment', do: '> 4.0 mg/L', bod: '< 3.0 mg/L', ph: '6.0 - 9.0' },
    { class: 'Class D', use: 'Propagation of wildlife and fisheries', do: '> 4.0 mg/L', bod: 'N/A', ph: '6.5 - 8.5' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-teal-400 font-bold uppercase tracking-wider mb-1">
            <Users className="w-3.5 h-3.5" />
            JalMitra Citizen Science Network
          </div>
          <h2 className="text-xl font-extrabold text-white">
            JalMitra Community & CPCB Standards Center
          </h2>
          <p className="text-xs text-slate-400">
            Join riverbank cleanup drives, log lake observations, and consult Indian Central Pollution Control Board standards.
          </p>
        </div>

        <div className="bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-extrabold text-xs px-3.5 py-2 rounded-xl shadow">
          Active Sentinels: {volunteers.length + 140}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Volunteer Sign-up & Leaderboard (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Sign up card */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3">
              <UserPlus className="w-4 h-4 text-teal-400" />
              Register as a JalMitra Citizen Volunteer
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <input
                type="text"
                placeholder="Your Full Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none"
              />
              <select
                value={formData.lake}
                onChange={(e) => setFormData({ ...formData, lake: e.target.value })}
                className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
              >
                {waterBodies.map(w => (
                  <option key={w.id} value={w.name}>{w.name}</option>
                ))}
              </select>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-bold rounded-xl px-4 py-2 hover:brightness-110 shadow"
              >
                {isSubmitting ? 'Joining...' : '+ Join Network'}
              </button>
            </form>
          </div>

          {/* Volunteer Leaderboard */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              Active JalMitra Eco-Leaderboard
            </h3>

            <div className="divide-y divide-slate-800/60 text-xs">
              {volunteers.map((vol) => (
                <div key={vol.id} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs border border-teal-500/30">
                      {vol.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{vol.name}</h4>
                      <span className="text-[10px] text-slate-400">{vol.role} • {vol.lake}</span>
                    </div>
                  </div>
                  <span className="bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-500/30">
                    {vol.badge} ({vol.reportsSubmitted} Reports)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CPCB Educational Reference Standards (Right 5 Cols) */}
        <div className="lg:col-span-5 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3">
            <BookOpen className="w-4 h-4 text-teal-400" />
            CPCB Water Quality Standard Guide
          </h3>

          <div className="space-y-3">
            {cpcbStandards.map((std, i) => (
              <div key={i} className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-teal-300 font-mono">{std.class}</span>
                  <span className="text-[10px] text-slate-400 font-normal">{std.use}</span>
                </div>
                <div className="grid grid-cols-3 gap-1 font-mono text-[11px] text-slate-300 pt-1 border-t border-slate-800/60">
                  <div><span className="text-[9px] text-slate-500 block">DO</span>{std.do}</div>
                  <div><span className="text-[9px] text-slate-500 block">BOD</span>{std.bod}</div>
                  <div><span className="text-[9px] text-slate-500 block">pH</span>{std.ph}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
