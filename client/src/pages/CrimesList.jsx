import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCrimes, getZones } from '../services/api';

export default function CrimesList() {
  const [crimes, setCrimes] = useState([]);
  const [filteredCrimes, setFilteredCrimes] = useState([]);
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    zone: '',
    severity: '',
    status: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [crimes, filters]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [crimesData, zonesData] = await Promise.all([getCrimes(), getZones()]);
      setCrimes(crimesData);
      setZones(zonesData);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = crimes;

    if (filters.zone) {
      filtered = filtered.filter((c) => c.location?.zone === filters.zone);
    }

    if (filters.severity) {
      filtered = filtered.filter((c) => c.severity === filters.severity);
    }

    if (filters.status) {
      filtered = filtered.filter((c) => c.status === filters.status);
    }

    setFilteredCrimes(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const getSeverityBadgeClass = (severity) => {
    switch (severity) {
      case 'high':
        return 'badge-high';
      case 'medium':
        return 'badge-medium';
      case 'low':
        return 'badge-low';
      default:
        return 'badge';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'open':
        return 'badge-open';
      case 'investigating':
        return 'badge-investigating';
      case 'closed':
        return 'badge-closed';
      default:
        return 'badge';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-300 text-lg">Loading crimes...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white">Crime Reports</h1>
            <p className="text-slate-400 mt-2">Total: {filteredCrimes.length} incidents</p>
          </div>
          <Link to="/add-crime" className="btn-primary">
            + Report Crime
          </Link>
        </div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6 text-red-400">
            {error}
          </div>
        )}

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Filter by Zone
              </label>
              <select
                name="zone"
                value={filters.zone}
                onChange={handleFilterChange}
                className="select-field"
              >
                <option value="">All Zones</option>
                {zones.map((zone) => (
                  <option key={zone._id} value={zone.zone_name}>
                    {zone.zone_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Filter by Severity
              </label>
              <select
                name="severity"
                value={filters.severity}
                onChange={handleFilterChange}
                className="select-field"
              >
                <option value="">All Severities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Filter by Status
              </label>
              <select
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="select-field"
              >
                <option value="">All Statuses</option>
                <option value="open">Open</option>
                <option value="investigating">Investigating</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Crimes Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-red-500">
                  <th className="text-left py-4 px-4 font-semibold text-slate-300">
                    Report ID
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300">
                    Type
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300">
                    Location
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300">
                    Severity
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300">
                    Status
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCrimes.length > 0 ? (
                  filteredCrimes.map((crime) => (
                    <tr key={crime._id} className="table-row">
                      <td className="py-4 px-4">
                        <span className="font-mono text-red-400 font-semibold">
                          {crime.report_id}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-200">{crime.crime_type}</td>
                      <td className="py-4 px-4 text-slate-200 text-sm">
                        <div>{crime.location?.zone}</div>
                        <div className="text-gray-400">{crime.location?.area}</div>
                        {crime.location?.address && (
                          <div className="text-gray-500 text-xs italic max-w-xs truncate">
                            {crime.location?.address}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`badge ${getSeverityBadgeClass(crime.severity)}`}>
                          {crime.severity.charAt(0).toUpperCase() + crime.severity.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`badge ${getStatusBadgeClass(crime.status)}`}>
                          {crime.status.charAt(0).toUpperCase() + crime.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <Link
                          to={`/crime/${crime.report_id}`}
                          className="text-red-400 hover:text-red-500 font-semibold transition-colors"
                        >
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-8 px-4 text-center text-slate-400">
                      No crimes found matching the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
