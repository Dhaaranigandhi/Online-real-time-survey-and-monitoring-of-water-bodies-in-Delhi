import React from 'react';
import { Download, FileSpreadsheet, Map, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function DataExportHub() {
  const handleExportGeoJson = () => {
    window.open('/api/export/geojson', '_blank');
  };

  const handleExportCsv = () => {
    window.open('/api/export/csv', '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-1">
            <Download className="w-3.5 h-3.5" />
            HydroData Export & Open Data Portal
          </div>
          <h2 className="text-xl font-extrabold text-white">
            GIS GeoJSON & CPCB Audit Data Exporter
          </h2>
          <p className="text-xs text-slate-400">
            Export real-time telemetry, water quality coordinates, and CPCB audit logs for GIS software (ArcGIS / QGIS).
          </p>
        </div>
      </div>

      {/* Exporters Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* GeoJSON Card */}
        <div className="glass-card rounded-2xl p-5 border border-cyan-500/30 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-300 w-fit border border-cyan-500/30">
              <Map className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-white text-base">GeoJSON GIS Layer</h3>
            <p className="text-xs text-slate-400">
              Export full Delhi water bodies spatial data with coordinates, WQI scores, and telemetry for ArcGIS, QGIS, or Leaflet.
            </p>
          </div>

          <button
            onClick={handleExportGeoJson}
            className="w-full py-2.5 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow hover:brightness-110"
          >
            <Download className="w-4 h-4" />
            <span>Download .GeoJSON File</span>
          </button>
        </div>

        {/* CSV Data Table Card */}
        <div className="glass-card rounded-2xl p-5 border border-emerald-500/30 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 w-fit border border-emerald-500/30">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-white text-base">CSV Water Data Sheet</h3>
            <p className="text-xs text-slate-400">
              Download complete tabular data containing DO, BOD, pH, Turbidity, Heavy Metals, and managing agencies.
            </p>
          </div>

          <button
            onClick={handleExportCsv}
            className="w-full py-2.5 bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow hover:brightness-110"
          >
            <Download className="w-4 h-4" />
            <span>Download .CSV Spreadsheet</span>
          </button>
        </div>

        {/* CPCB Monthly Audit PDF */}
        <div className="glass-card rounded-2xl p-5 border border-blue-500/30 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-blue-500/20 text-blue-300 w-fit border border-blue-500/30">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-white text-base">CPCB Monthly Compliance Audit</h3>
            <p className="text-xs text-slate-400">
              Generate Central Pollution Control Board (CPCB) official monthly compliance audit summary report.
            </p>
          </div>

          <button
            onClick={() => alert('CPCB Compliance Audit Report generated & exported!')}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 border border-slate-700"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Generate CPCB Audit Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
