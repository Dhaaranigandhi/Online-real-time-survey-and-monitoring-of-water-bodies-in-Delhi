import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Activity, Clock, TrendingUp } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TelemetryCharts({ telemetryHistory, selectedWaterBody, liveTicks }) {
  if (!telemetryHistory || telemetryHistory.length === 0) {
    return (
      <div className="glass-panel p-8 rounded-2xl border border-slate-800 text-center text-slate-400">
        <Activity className="w-8 h-8 text-teal-400 animate-pulse mx-auto mb-2" />
        <p>Loading real-time telemetry stream...</p>
      </div>
    );
  }

  const labels = telemetryHistory.map(item => item.timestamp);
  const doValues = telemetryHistory.map(item => item.dissolvedOxygen);
  const bodValues = telemetryHistory.map(item => item.bod);
  const wqiValues = telemetryHistory.map(item => item.wqiScore);

  const doBodData = {
    labels,
    datasets: [
      {
        label: 'Dissolved Oxygen (DO mg/L)',
        data: doValues,
        borderColor: '#2dd4bf',
        backgroundColor: 'rgba(45, 212, 191, 0.12)',
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#2dd4bf',
      },
      {
        label: 'Biochemical Oxygen Demand (BOD mg/L)',
        data: bodValues,
        borderColor: '#f43f5e',
        backgroundColor: 'rgba(244, 63, 94, 0.08)',
        borderWidth: 2,
        borderDash: [4, 4],
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#f43f5e',
      }
    ]
  };

  const wqiData = {
    labels,
    datasets: [
      {
        label: 'Water Quality Index (WQI)',
        data: wqiValues,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#60a5fa',
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94a3b8',
          font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#38bdf8',
        bodyColor: '#f8fafc',
        borderColor: 'rgba(45, 212, 191, 0.3)',
        borderWidth: 1,
        padding: 10
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 10 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 10 } }
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-teal-400 font-bold uppercase tracking-wider mb-1">
            <Clock className="w-3.5 h-3.5" />
            Live Sensors Telemetry Stream (3s Refresh)
          </div>
          <h3 className="text-lg font-bold text-white">
            {selectedWaterBody ? selectedWaterBody.name : 'Yamuna River Monitoring'} Analytics
          </h3>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-slate-300">Live Ticks Received:</span>
          <span className="font-bold text-teal-400">{liveTicks}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal-400" />
              Dissolved Oxygen (DO) vs BOD Trend
            </h4>
            <span className="text-[10px] font-mono text-slate-400">Unit: mg/L</span>
          </div>
          <div className="h-64 w-full">
            <Line data={doBodData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-400" />
              Water Quality Index (WQI) 12-Hour Profile
            </h4>
            <span className="text-[10px] font-mono text-slate-400">Score Range: 0-100</span>
          </div>
          <div className="h-64 w-full">
            <Line data={wqiData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
