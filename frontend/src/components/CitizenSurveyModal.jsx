import React, { useState } from 'react';
import { X, Camera, Upload, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function CitizenSurveyModal({ isOpen, onClose, waterBodies, onSubmitSurvey }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    waterBodyId: waterBodies[0]?.id || 'wb-1',
    reporterName: '',
    phone: '',
    category: 'Toxic Foam',
    location: '',
    description: '',
    photoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState(null);

  const categories = [
    { id: 'Toxic Foam', label: 'Toxic Chemical Foam / Froth', desc: 'White hazardous chemical accumulation' },
    { id: 'Industrial Waste Dumping', label: 'Industrial Waste / Heavy Metals', desc: 'Unfiltered chemical outflow or dark sludge dumping' },
    { id: 'Garbage & Construction Waste', label: 'Solid Debris & Plastic Dumping', desc: 'Plastic bottles, C&D waste on lake bank' },
    { id: 'Algae Bloom', label: 'Eutrophication / Dense Green Algae', desc: 'Excessive stagnant algal film blocking sunlight' },
    { id: 'Sewage Discharge', label: 'Untreated Raw Sewage Drain', desc: 'Direct municipal drain outflow into water body' }
  ];

  const handleSimulateAi = () => {
    let foam = '14%';
    let algae = '22%';
    let severity = 'Medium';

    if (formData.category === 'Toxic Foam') {
      foam = `${Math.floor(Math.random() * 20) + 80}%`;
      severity = 'CRITICAL';
    } else if (formData.category === 'Algae Bloom') {
      algae = `${Math.floor(Math.random() * 25) + 70}%`;
      severity = 'HIGH';
    } else if (formData.category === 'Industrial Waste Dumping') {
      severity = 'CRITICAL';
    }

    setAiAnalysisResult({
      foamIndex: foam,
      algaeScore: algae,
      severity,
      confidence: '98.4% AI Vision Accuracy',
      recommendation: 'Immediate dispatch of DJB Anti-Foam Spray Unit / DPCC Inspector'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await onSubmitSurvey(formData);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-glow w-full max-w-2xl rounded-2xl border border-teal-500/30 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg">Citizen Water Survey & Hazard Report</h3>
              <p className="text-xs text-slate-400">Monitoring of Water Bodies in Delhi Geo-Tagged Public Reporting Portal</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs text-slate-200">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-300 block">Select Delhi Water Body *</label>
            <select
              value={formData.waterBodyId}
              onChange={(e) => setFormData({ ...formData, waterBodyId: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-medium focus:border-teal-500 focus:outline-none"
            >
              {waterBodies.map(wb => (
                <option key={wb.id} value={wb.id}>
                  {wb.name} ({wb.zone}) - Current WQI: {wb.wqiScore}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-300 block">Hazard / Violation Category *</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => {
                    setFormData({ ...formData, category: cat.id });
                    setAiAnalysisResult(null);
                  }}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    formData.category === cat.id
                      ? 'bg-teal-500/15 border-teal-500 text-white shadow-inner'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold text-teal-300 text-xs mb-0.5">{cat.label}</div>
                  <div className="text-[10px] text-slate-400">{cat.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 block">GPS / Spot Location Description *</label>
              <input
                type="text"
                placeholder="e.g. Near Okhla Barrage Gate #4"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-teal-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 block">Reporter Name & Contact (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Aravind Sharma (+91 98765...)"
                value={formData.reporterName}
                onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-300 block">Detailed Description of Incident *</label>
            <textarea
              rows="3"
              placeholder="Describe color of water, foam height, smell intensity, or dumping vehicles..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-teal-500 focus:outline-none"
            ></textarea>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-300 flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-teal-400" />
                Upload Photo Evidence & Run AI Verification
              </span>
              <button
                type="button"
                onClick={handleSimulateAi}
                className="px-3 py-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-extrabold rounded-lg flex items-center gap-1 hover:brightness-110 shadow"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Run Visual AI Scanner</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={formData.photoUrl}
                alt="Water survey preview"
                className="w-24 h-20 object-cover rounded-lg border border-slate-700 shrink-0"
              />
              <div className="text-[11px] text-slate-400 space-y-1">
                <p className="font-medium text-slate-300">Geo-Tagged Image Metadata:</p>
                <p>Latitude: 28.5452° N • Longitude: 77.3065° E</p>
                <p className="text-teal-400 font-mono">Timestamp: {new Date().toLocaleString()}</p>
              </div>
            </div>

            {aiAnalysisResult && (
              <div className="mt-3 p-3 bg-teal-950/40 border border-teal-500/40 rounded-xl space-y-2 animate-fadeIn">
                <div className="flex items-center justify-between text-xs font-bold text-teal-300">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-teal-400" />
                    AI Hydro-Vision Assessment Completed
                  </span>
                  <span className="text-[10px] font-mono bg-teal-500/20 px-2 py-0.5 rounded text-teal-200">
                    {aiAnalysisResult.confidence}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-slate-300">
                  <div className="bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block text-[9px]">Foam Index</span>
                    <span className="text-amber-400 font-bold">{aiAnalysisResult.foamIndex}</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block text-[9px]">Algae Score</span>
                    <span className="text-emerald-400 font-bold">{aiAnalysisResult.algaeScore}</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-slate-500 block text-[9px]">Threat Level</span>
                    <span className="text-rose-400 font-bold">{aiAnalysisResult.severity}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold shadow-lg shadow-teal-500/25 flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>{isSubmitting ? 'Submitting Report...' : 'Submit Citizen Report'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
