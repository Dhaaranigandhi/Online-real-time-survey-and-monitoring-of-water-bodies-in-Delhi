import React, { useState } from 'react';
import { Calendar, Clock, Sun, CloudRain, Sparkles, AlertTriangle, ArrowRight } from 'lucide-react';

export default function HydroTimeMachine({ waterBodies }) {
  const [seasonIdx, setSeasonIdx] = useState(0);

  const seasons = [
    {
      id: 'spring',
      title: 'Spring Season (March)',
      icon: '🌸',
      yamunaWqi: 48,
      foamIndex: '18%',
      doVal: '3.2 mg/L',
      desc: 'Moderate baseline flow rate. Stable water quality in Delhi lakes.',
      photo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'summer',
      title: 'Peak Summer (May - June)',
      icon: '☀️',
      yamunaWqi: 34,
      foamIndex: '42%',
      doVal: '1.8 mg/L',
      desc: 'High ambient evaporation, low river flow, and organic algae bloom accumulation.',
      photo: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'monsoon',
      title: 'Monsoon Rains (July - August)',
      icon: '🌧️',
      yamunaWqi: 66,
      foamIndex: '5%',
      doVal: '5.8 mg/L',
      desc: 'Upstream Hathnikund freshwater release dilutes chemical effluents and restores dissolved oxygen.',
      photo: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'chhath',
      title: 'Post-Monsoon / Chhath Festival (November)',
      icon: '🪔',
      yamunaWqi: 22,
      foamIndex: '94%',
      doVal: '0.8 mg/L',
      desc: 'Peak toxic chemical froth accumulation at Okhla Barrage due to phosphate detergents & industrial surfactants.',
      photo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const currentSeason = seasons[seasonIdx];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-1">
            <Clock className="w-3.5 h-3.5" />
            HydroTime Machine Historical Scrubber
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Seasonal Water Quality Scrubbing & Chhath Foam Cycle
          </h2>
          <p className="text-xs text-slate-400">
            Scrub through Delhi's 4 annual weather seasons to observe foam accumulation and WQI shifts over time.
          </p>
        </div>
      </div>

      {/* Season Scrubber Bar */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex justify-between items-center text-xs font-bold text-slate-300">
          <span>Drag Time Slider to Scrub Seasons:</span>
          <span className="text-cyan-400 font-mono text-sm">{currentSeason.icon} {currentSeason.title}</span>
        </div>

        <input
          type="range"
          min="0"
          max="3"
          step="1"
          value={seasonIdx}
          onChange={(e) => setSeasonIdx(Number(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer h-3 bg-slate-900 rounded-lg"
        />

        <div className="grid grid-cols-4 gap-2 text-center text-xs font-semibold">
          {seasons.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setSeasonIdx(i)}
              className={`p-2 rounded-xl border transition ${
                seasonIdx === i
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold shadow'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="block text-base">{s.icon}</span>
              <span className="text-[11px] truncate block">{s.title.split('(')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Season Insights Visual Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-extrabold text-white text-base flex items-center gap-2">
              <span>{currentSeason.icon}</span>
              <span>{currentSeason.title} Overview</span>
            </h3>
            <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
              currentSeason.yamunaWqi < 30 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            }`}>
              Yamuna WQI: {currentSeason.yamunaWqi}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{currentSeason.desc}</p>

          <div className="grid grid-cols-3 gap-3 bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-xs font-mono">
            <div>
              <span className="text-slate-500 text-[10px] block">Yamuna WQI Score</span>
              <span className="text-cyan-300 font-extrabold text-lg">{currentSeason.yamunaWqi}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Toxic Foam Index</span>
              <span className="text-amber-400 font-extrabold text-lg">{currentSeason.foamIndex}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Dissolved Oxygen</span>
              <span className="text-emerald-400 font-extrabold text-lg">{currentSeason.doVal}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative h-64 rounded-2xl overflow-hidden glass-panel border border-slate-800">
          <img src={currentSeason.photo} alt={currentSeason.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-4">
            <span className="text-xs font-mono text-cyan-300 font-bold bg-slate-900/90 px-3 py-1 rounded-lg border border-slate-700">
              Seasonal Photo Archive Snapshot • Delhi Basin
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
