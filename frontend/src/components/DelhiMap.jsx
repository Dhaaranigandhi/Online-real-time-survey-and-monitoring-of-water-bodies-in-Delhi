import React, { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Navigation, AlertTriangle, ArrowUpRight } from 'lucide-react';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 13, { duration: 1.5 });
    }
  }, [center, map]);
  return null;
}

export default function DelhiMap({ waterBodies, selectedWaterBody, onSelectWaterBody, onOpenSurveyModal }) {
  const defaultCenter = [28.6139, 77.2090];
  const activeCenter = selectedWaterBody ? [selectedWaterBody.lat, selectedWaterBody.lng] : defaultCenter;

  const getMarkerColor = (status) => {
    switch (status) {
      case 'Critical': return '#ef4444';
      case 'Poor': return '#f59e0b';
      case 'Moderate': return '#3b82f6';
      case 'Healthy':
      case 'Excellent': return '#10b981';
      default: return '#64748b';
    }
  };

  return (
    <div className="relative w-full h-[600px] rounded-2xl overflow-hidden glass-panel border border-slate-800 shadow-2xl">
      <div className="absolute top-4 left-4 z-[1000] glass-panel px-4 py-3 rounded-xl border border-slate-700/60 max-w-xs shadow-xl">
        <div className="flex items-center gap-2 mb-1">
          <Navigation className="w-4 h-4 text-teal-400" />
          <h3 className="font-bold text-sm text-white">Delhi Water Bodies GIS</h3>
        </div>
        <p className="text-xs text-slate-400">
          Showing real-time WQI status markers across NCT of Delhi & Yamuna Basin.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-semibold">
          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span> Critical (&lt;35)
          </span>
          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Poor (35-55)
          </span>
          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Moderate (55-75)
          </span>
          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Healthy (&gt;75)
          </span>
        </div>
      </div>

      <MapContainer
        center={defaultCenter}
        zoom={11}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <ChangeView center={activeCenter} />

        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {waterBodies.map((wb) => {
          const color = getMarkerColor(wb.wqiStatus);
          const isSelected = selectedWaterBody?.id === wb.id;

          return (
            <React.Fragment key={wb.id}>
              <CircleMarker
                center={[wb.lat, wb.lng]}
                radius={isSelected ? 22 : (wb.wqiStatus === 'Critical' ? 18 : 12)}
                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: isSelected ? 0.35 : 0.15,
                  weight: isSelected ? 2 : 1
                }}
              />
              
              <CircleMarker
                center={[wb.lat, wb.lng]}
                radius={isSelected ? 10 : 7}
                pathOptions={{
                  color: '#ffffff',
                  fillColor: color,
                  fillOpacity: 0.9,
                  weight: 2
                }}
                eventHandlers={{
                  click: () => onSelectWaterBody(wb)
                }}
              >
                <Popup className="dark-popup">
                  <div className="p-1 max-w-xs font-sans text-slate-100">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-700 pb-2 mb-2">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-wider">{wb.code}</span>
                        <h4 className="font-bold text-sm text-white leading-snug">{wb.name}</h4>
                      </div>
                      <span
                        className="px-2 py-1 rounded text-xs font-extrabold uppercase shadow-sm"
                        style={{ backgroundColor: `${color}25`, color: color, border: `1px solid ${color}50` }}
                      >
                        WQI {wb.wqiScore}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mb-2">{wb.zone} • {wb.type}</p>

                    <div className="grid grid-cols-2 gap-1.5 mb-3 bg-slate-900/80 p-2 rounded-lg border border-slate-800 text-xs">
                      <div>
                        <span className="text-slate-500 text-[10px] block">Dissolved Oxygen</span>
                        <span className="font-mono font-semibold text-slate-200">{wb.dissolvedOxygen} mg/L</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] block">BOD (5-Day)</span>
                        <span className="font-mono font-semibold text-slate-200">{wb.bod} mg/L</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] block">Turbidity</span>
                        <span className="font-mono font-semibold text-slate-200">{wb.turbidity} NTU</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] block">pH Level</span>
                        <span className="font-mono font-semibold text-slate-200">{wb.ph}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => onSelectWaterBody(wb)}
                        className="flex-1 py-1.5 px-2 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 rounded text-xs font-semibold border border-teal-500/40 flex items-center justify-center gap-1"
                      >
                        <span>Telemetry</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                      <button
                        onClick={onOpenSurveyModal}
                        className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold border border-slate-700 flex items-center gap-1"
                      >
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        <span>Report</span>
                      </button>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}
