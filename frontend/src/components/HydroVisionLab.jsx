import React, { useState } from 'react';
import { Camera, Sparkles, CheckCircle2, ShieldAlert, Download, RefreshCw, Layers, FileSpreadsheet } from 'lucide-react';

export default function HydroVisionLab({ waterBodies }) {
  const [selectedWbId, setSelectedWbId] = useState(waterBodies[0]?.id || 'wb-1');
  const [selectedSamplePhoto, setSelectedSamplePhoto] = useState(
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiReport, setAiReport] = useState(null);

  const samplePhotos = [
    { label: 'Yamuna Toxic Foam Froth', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80', cat: 'Toxic Foam' },
    { label: 'Lake Eutrophication / Algae', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80', cat: 'Algae Bloom' },
    { label: 'Solid Waste & Plastic Dumping', url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80', cat: 'Plastic Debris' }
  ];

  const handleRunAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAiReport(null);

    try {
      const res = await fetch('/api/ai-analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: selectedSamplePhoto, waterBodyId: selectedWbId })
      });
      const data = await res.json();
      if (data.success) {
        setTimeout(() => {
          setAiReport(data.data);
          setIsAnalyzing(false);
        }, 800);
      }
    } catch (err) {
      console.error('Error running AI image analysis:', err);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-1">
            <Camera className="w-3.5 h-3.5" />
            HydroVision Neural AI Computer Vision Lab
          </div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            AI Water Surface Image Classifier & Threat Detector
          </h2>
          <p className="text-xs text-slate-400">
            Upload or select a water body photo to compute chemical foam index, algae bloom density, and micro-plastics.
          </p>
        </div>

        <button
          onClick={handleRunAiAnalysis}
          disabled={isAnalyzing}
          className="px-4 py-2 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg flex items-center gap-1.5 hover:brightness-110"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isAnalyzing ? 'Running AI Transformer Model...' : 'Run Vision AI Analysis'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Image Selector Controls (Left 6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm border-b border-slate-800 pb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Target Photo Evidence Input
          </h3>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 block">Select Target Water Body</label>
            <select
              value={selectedWbId}
              onChange={(e) => setSelectedWbId(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white text-xs font-semibold focus:outline-none"
            >
              {waterBodies.map(w => (
                <option key={w.id} value={w.id}>{w.name} ({w.zone})</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 block">Select Sample Image Evidence:</label>
            <div className="grid grid-cols-3 gap-2">
              {samplePhotos.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSamplePhoto(item.url)}
                  className={`p-2 rounded-xl border text-left transition space-y-1 ${
                    selectedSamplePhoto === item.url
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <img src={item.url} alt={item.label} className="w-full h-16 object-cover rounded-lg" />
                  <span className="text-[10px] font-bold block truncate">{item.cat}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Preview Frame */}
          <div className="relative h-56 rounded-2xl overflow-hidden border border-slate-800">
            <img src={selectedSamplePhoto} alt="Active preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-4">
              <span className="text-xs font-mono text-cyan-300 font-bold bg-slate-900/90 px-3 py-1 rounded-lg border border-slate-700">
                Resolution: 1920x1080 • RGB Spectrum Analysis
              </span>
            </div>
          </div>
        </div>

        {/* AI Inference Report Card (Right 6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                AI HydroVision Inspection Certificate
              </h3>
              {aiReport && (
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30">
                  {aiReport.confidence}
                </span>
              )}
            </div>

            {aiReport ? (
              <div className="space-y-4 animate-fadeIn">
                {/* Result metrics grid */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="bg-slate-950/80 p-3.5 rounded-xl border border-amber-500/30">
                    <span className="text-slate-400 text-[10px] block font-sans">Toxic Foam Index</span>
                    <span className="text-amber-400 font-extrabold text-xl">{aiReport.foamIndex}</span>
                  </div>
                  <div className="bg-slate-950/80 p-3.5 rounded-xl border border-emerald-500/30">
                    <span className="text-slate-400 text-[10px] block font-sans">Algal Bloom Score</span>
                    <span className="text-emerald-400 font-extrabold text-xl">{aiReport.algaeScore}</span>
                  </div>
                  <div className="bg-slate-950/80 p-3.5 rounded-xl border border-cyan-500/30">
                    <span className="text-slate-400 text-[10px] block font-sans">Micro-Plastics Score</span>
                    <span className="text-cyan-300 font-extrabold text-xl">{aiReport.microPlasticsIndex}</span>
                  </div>
                  <div className="bg-slate-950/80 p-3.5 rounded-xl border border-rose-500/30">
                    <span className="text-slate-400 text-[10px] block font-sans">Turbidity Estimate</span>
                    <span className="text-rose-400 font-extrabold text-xl">{aiReport.estimatedTurbidity}</span>
                  </div>
                </div>

                <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-1 text-xs">
                  <span className="text-slate-400 font-bold block">AI Recommended Response:</span>
                  <p className="text-cyan-300 font-medium">{aiReport.recommendedAction}</p>
                </div>
              </div>
            ) : (
              <div className="bg-slate-950/60 p-12 rounded-2xl border border-slate-800 text-center text-slate-500 space-y-2">
                <Sparkles className="w-8 h-8 text-cyan-400 animate-bounce mx-auto mb-2" />
                <p className="text-xs">Click 'Run Vision AI Analysis' to execute neural computer vision classification.</p>
              </div>
            )}
          </div>

          {aiReport && (
            <button
              onClick={() => alert('HydroVision AI Inspection Report Certificate generated & saved!')}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center justify-center gap-2 border border-slate-700"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Inspection Certificate PDF</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
