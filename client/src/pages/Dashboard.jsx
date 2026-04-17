import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCrimes } from '../services/api';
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

export default function Dashboard() {
  const [crimes, setCrimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCrimes();
  }, []);

  const fetchCrimes = async () => {
    try {
      setLoading(true);
      const data = await getCrimes();
      setCrimes(data);
    } catch (err) {
      setError('Failed to fetch crime data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const totalCrimes = crimes.length;
  const openCases = crimes.filter((c) => c.status === 'open').length;
  const highSeverity = crimes.filter((c) => c.severity === 'high').length;
  const closedCases = crimes.filter((c) => c.status === 'closed').length;

  // Get data for zone chart
  const zoneData = {};
  crimes.forEach((crime) => {
    const zone = crime.location?.zone || 'Unknown';
    zoneData[zone] = (zoneData[zone] || 0) + 1;
  });
  const zoneChartData = Object.entries(zoneData)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // Get data for crime type pie chart
  const crimeTypeData = {};
  crimes.forEach((crime) => {
    crimeTypeData[crime.crime_type] = (crimeTypeData[crime.crime_type] || 0) + 1;
  });
  const crimeTypeChartData = Object.entries(crimeTypeData)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // Get 3 most recent open cases
  const recentOpenCases = crimes
    .filter((c) => c.status === 'open')
    .sort((a, b) => new Date(b.reported_at) - new Date(a.reported_at))
    .slice(0, 3);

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
        <p className="text-slate-300 text-lg">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">Crime Dashboard</h1>
          <p className="text-slate-400 mt-2">
            Real-time crime monitoring and analysis
          </p>
        </div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6 text-red-400">
            {error}
          </div>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Crimes"
            value={totalCrimes}
            color="text-red-500"
            icon="📊"
            subtitle="All incidents"
          />
          <MetricCard
            title="Open Cases"
            value={openCases}
            color="text-yellow-400"
            icon="🔴"
            subtitle="Active investigations"
          />
          <MetricCard
            title="High Severity"
            value={highSeverity}
            color="text-red-600"
            icon="⚠️"
            subtitle="Priority cases"
          />
          <MetricCard
            title="Closed Cases"
            value={closedCases}
            color="text-green-500"
            icon="✓"
            subtitle="Resolved incidents"
          />
        </div>

        {/* Charts Row 1: Bar Chart and Pie Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Zone Crime Count Bar Chart */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-lg">
            <h2 className="text-xl font-bold text-red-500 mb-6">Crime Count by Zone</h2>
            {zoneChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={zoneChartData}>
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

          {/* Crime Type Distribution Pie Chart */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-lg">
            <h2 className="text-xl font-bold text-red-500 mb-6">Crime Type Distribution</h2>
            {crimeTypeChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={crimeTypeChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {crimeTypeChartData.map((entry, index) => (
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

        {/* Most Recent Open Cases */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-lg">
          <h2 className="text-xl font-bold text-red-500 mb-6">
            3 Most Recent Open Cases
          </h2>
          {recentOpenCases.length > 0 ? (
            <div className="space-y-4">
              {recentOpenCases.map((crime) => (
                <Link
                  key={crime._id}
                  to={`/crime/${crime.report_id}`}
                  className="block bg-slate-700 hover:bg-slate-600 rounded-lg p-4 border border-slate-600 transition-all hover:border-red-500 group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-red-400 font-semibold">
                          {crime.report_id}
                        </span>
                        <span className="text-sm px-2 py-1 bg-yellow-900 text-yellow-200 rounded">
                          {crime.status.toUpperCase()}
                        </span>
                        <span
                          className={`text-sm px-2 py-1 rounded ${
                            crime.severity === 'high'
                              ? 'bg-red-900 text-red-200'
                              : crime.severity === 'medium'
                              ? 'bg-yellow-900 text-yellow-200'
                              : 'bg-green-900 text-green-200'
                          }`}
                        >
                          {crime.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-white font-semibold text-lg group-hover:text-red-400 transition-colors">
                        {crime.crime_type}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-slate-400 text-sm">
                        <span>📍 {crime.location?.zone} - {crime.location?.area}</span>
                        {crime.location?.address && (
                          <span className="text-slate-500 italic truncate max-w-xs">{crime.location?.address}</span>
                        )}
                        <span>
                          📅{' '}
                          {new Date(crime.reported_at).toLocaleDateString()}{' '}
                          {new Date(crime.reported_at).toLocaleTimeString()}
                        </span>
                      </div>
                      {crime.officers_assigned.length > 0 && (
                        <div className="mt-2 text-slate-400 text-sm">
                          👮 {crime.officers_assigned.length} officer(s) assigned
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-red-400 font-semibold group-hover:translate-x-1 transition-transform inline-block">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-center py-8">
              No open cases. Great work! 🎉
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
