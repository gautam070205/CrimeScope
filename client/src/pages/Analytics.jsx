import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  getAnalyticsByZone,
  getAnalyticsByType,
  getEvidenceStats,
  getSeverityAverage,
} from '../services/api';

export default function Analytics() {
  const [zoneData, setZoneData] = useState([]);
  const [typeData, setTypeData] = useState([]);
  const [evidenceData, setEvidenceData] = useState([]);
  const [severityData, setSeverityData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const [zones, types, evidence, severity] = await Promise.all([
        getAnalyticsByZone(),
        getAnalyticsByType(),
        getEvidenceStats(),
        getSeverityAverage(),
      ]);
      setZoneData(zones);
      setTypeData(types);
      setEvidenceData(evidence);
      setSeverityData(severity);
    } catch (err) {
      setError('Failed to fetch analytics data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Colors for charts
  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6'];
  const ZONE_COLORS = ['#dc2626', '#991b1b', '#b91c1c', '#7f1d1d', '#450a0a'];

  const MetricCard = ({ title, value, color, icon, subtitle }) => (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium">{title}</p>
          <p className={`text-4xl font-bold mt-2 ${color}`}>{value}</p>
          {subtitle && <p className="text-slate-500 text-xs mt-1">{subtitle}</p>}
        </div>
        <span className="text-5xl">{icon}</span>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-300 text-lg">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">Crime Analytics</h1>
          <p className="text-slate-400 mt-2">
            Detailed crime statistics and aggregated insights
          </p>
        </div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6 text-red-400">
            {error}
          </div>
        )}

        {/* Row 1: Zone and Type Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Crime Count by Zone - Bar Chart */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-lg">
            <h2 className="text-xl font-bold text-red-500 mb-6">Crimes by Zone</h2>
            {zoneData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={zoneData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '0.5rem',
                    }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Bar dataKey="value" fill="#ef4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400 text-center py-8">No data available</p>
            )}
          </div>

          {/* Crime Type Distribution - Pie Chart */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-lg">
            <h2 className="text-xl font-bold text-red-500 mb-6">Crime Type Distribution</h2>
            {typeData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={typeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {typeData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '0.5rem',
                      color: '#e2e8f0',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400 text-center py-8">No data available</p>
            )}
          </div>
        </div>

        {/* Row 2: Severity Metric Cards */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Severity Breakdown</h2>
          {severityData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {severityData.map((item) => (
                <MetricCard
                  key={item.severity}
                  title={`${item.severity.charAt(0).toUpperCase() + item.severity.slice(1)} Severity`}
                  value={item.avg_evidence.toFixed(2)}
                  color={
                    item.severity === 'high'
                      ? 'text-red-500'
                      : item.severity === 'medium'
                      ? 'text-yellow-400'
                      : 'text-green-500'
                  }
                  icon={item.severity === 'high' ? '🔴' : item.severity === 'medium' ? '🟡' : '🟢'}
                  subtitle={`${item.total_crimes} crimes, ${item.total_evidence} evidence items`}
                />
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-center py-8">No data available</p>
          )}
        </div>

        {/* Row 3: Evidence Statistics Table */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-lg">
          <h2 className="text-xl font-bold text-red-500 mb-6">Evidence Statistics</h2>
          {evidenceData.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-red-500">
                    <th className="text-left py-4 px-4 font-semibold text-slate-300">
                      Evidence Type
                    </th>
                    <th className="text-center py-4 px-4 font-semibold text-slate-300">
                      Total
                    </th>
                    <th className="text-center py-4 px-4 font-semibold text-green-400">
                      Collected
                    </th>
                    <th className="text-center py-4 px-4 font-semibold text-yellow-400">
                      Pending
                    </th>
                    <th className="text-center py-4 px-4 font-semibold text-slate-300">
                      Completion %
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {evidenceData.map((item, idx) => {
                    const completionPercent =
                      item.total > 0
                        ? ((item.collected / item.total) * 100).toFixed(1)
                        : 0;
                    return (
                      <tr key={idx} className="border-b border-slate-700 hover:bg-slate-700 transition-colors">
                        <td className="py-4 px-4 text-slate-200">{item.type}</td>
                        <td className="py-4 px-4 text-center font-semibold text-slate-300">
                          {item.total}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="px-3 py-1 bg-green-900 text-green-200 rounded-full text-sm font-semibold">
                            {item.collected}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="px-3 py-1 bg-yellow-900 text-yellow-200 rounded-full text-sm font-semibold">
                            {item.pending}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-24 bg-slate-700 rounded-full h-2">
                              <div
                                className="h-2 rounded-full bg-gradient-to-r from-red-500 to-green-500"
                                style={{ width: `${completionPercent}%` }}
                              />
                            </div>
                            <span className="text-sm font-semibold text-slate-300 w-12">
                              {completionPercent}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-slate-400 text-center py-8">No evidence data available</p>
          )}
        </div>

        {/* Refresh Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={fetchAnalytics}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
          >
            🔄 Refresh Analytics
          </button>
        </div>
      </div>
    </div>
  );
}
