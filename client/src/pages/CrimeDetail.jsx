import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getCrimeById, updateCrimeStatus, addEvidence } from '../services/api';

export default function CrimeDetail() {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const [crime, setCrime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [newEvidence, setNewEvidence] = useState({
    type: '',
    description: '',
    collected: false,
  });

  useEffect(() => {
    fetchCrime();
  }, [reportId]);

  const fetchCrime = async () => {
    try {
      setLoading(true);
      const data = await getCrimeById(reportId);
      setCrime(data);
      setNewStatus(data.status);
    } catch (err) {
      setError('Failed to fetch crime details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    try {
      const updated = await updateCrimeStatus(reportId, newStatus);
      setCrime(updated);
      setShowStatusModal(false);
    } catch (err) {
      setError('Failed to update status');
      console.error(err);
    }
  };

  const handleAddEvidence = async () => {
    try {
      if (!newEvidence.type || !newEvidence.description) {
        setError('Please fill in evidence type and description');
        return;
      }

      const updated = await addEvidence(reportId, newEvidence);
      setCrime(updated);
      setNewEvidence({ type: '', description: '', collected: false });
      setShowEvidenceModal(false);
    } catch (err) {
      setError('Failed to add evidence');
      console.error(err);
    }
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
        <p className="text-slate-300 text-lg">Loading crime details...</p>
      </div>
    );
  }

  if (!crime) {
    return (
      <div className="min-h-screen bg-slate-900 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card text-center">
            <p className="text-crime-red text-lg">Crime not found</p>
            <Link to="/crimes" className="text-gray-300 hover:text-crime-red mt-4">
              ← Back to Crimes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <Link to="/crimes" className="text-red-400 hover:text-red-500 mb-4 inline-block">
            ← Back to Crimes
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white">{crime.crime_type}</h1>
              <p className="text-gray-400 mt-2">Report ID: {crime.report_id}</p>
            </div>
            <div className="flex gap-2">
              <span className={`badge ${getSeverityBadgeClass(crime.severity)} text-lg py-2 px-4`}>
                {crime.severity.toUpperCase()}
              </span>
              <span className={`badge ${getStatusBadgeClass(crime.status)} text-lg py-2 px-4`}>
                {crime.status.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6 text-red-400">
            {error}
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Location Card */}
          <div className="card">
            <h2 className="card-title">📍 Location</h2>
            <div className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm">Zone</p>
                <p className="text-white font-semibold">{crime.location?.zone}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Area</p>
                <p className="text-white font-semibold">{crime.location?.area}</p>
              </div>
              {crime.location?.address && (
                <div>
                  <p className="text-gray-400 text-sm">Address</p>
                  <p className="text-white text-sm whitespace-pre-wrap">{crime.location?.address}</p>
                </div>
              )}
              <div>
                <p className="text-gray-400 text-sm">Coordinates</p>
                <p className="text-white font-mono text-xs">
                  ({crime.location?.coordinates?.lat}, {crime.location?.coordinates?.lng})
                </p>
              </div>
            </div>
          </div>

          {/* Timeline Card */}
          <div className="card">
            <h2 className="card-title">Timeline</h2>
            <div className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm">Reported</p>
                <p className="text-white font-semibold">
                  {new Date(crime.reported_at).toLocaleDateString()} at{' '}
                  {new Date(crime.reported_at).toLocaleTimeString()}
                </p>
              </div>
              {crime.resolved_at && (
                <div>
                  <p className="text-gray-400 text-sm">Resolved</p>
                  <p className="text-white font-semibold">
                    {new Date(crime.resolved_at).toLocaleDateString()} at{' '}
                    {new Date(crime.resolved_at).toLocaleTimeString()}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Stats Card */}
          <div className="card">
            <h2 className="card-title">Statistics</h2>
            <div className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm">Updates Count</p>
                <p className="text-white font-semibold text-2xl">{crime.stats?.updates_count || 0}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Evidence Count</p>
                <p className="text-white font-semibold text-2xl">{crime.stats?.evidence_count || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tags */}
        {crime.tags && crime.tags.length > 0 && (
          <div className="card mb-6">
            <h2 className="card-title">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {crime.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-navy-700 text-gray-300 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Officers Assigned */}
        <div className="card mb-6">
          <h2 className="card-title">Officers Assigned</h2>
          {crime.officers_assigned && crime.officers_assigned.length > 0 ? (
            <div className="space-y-2">
              {crime.officers_assigned.map((officer, idx) => (
                <div key={idx} className="flex items-center justify-between bg-navy-700 p-3 rounded">
                  <span className="text-gray-200">{officer}</span>
                  <span className="text-green-400">✓ Assigned</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No officers assigned yet</p>
          )}
        </div>

        {/* Evidence */}
        <div className="card mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="card-title">Evidence</h2>
            <button
              onClick={() => setShowEvidenceModal(true)}
              className="btn-primary text-sm"
            >
              + Add Evidence
            </button>
          </div>

          {crime.evidence && crime.evidence.length > 0 ? (
            <div className="space-y-4">
              {crime.evidence.map((item, idx) => (
                <div key={idx} className="bg-navy-700 p-4 rounded-lg border border-navy-600">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-white">{item.type}</p>
                      <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                    </div>
                    <span
                      className={`text-sm font-semibold px-2 py-1 rounded ${
                        item.collected
                          ? 'bg-green-600 text-white'
                          : 'bg-yellow-600 text-white'
                      }`}
                    >
                      {item.collected ? 'Collected' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No evidence added yet</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="card bg-navy-700">
          <div className="flex gap-4">
            <button
              onClick={() => setShowStatusModal(true)}
              className="btn-primary"
            >
              Update Status
            </button>
            <button
              onClick={() => navigate('/crimes')}
              className="btn-secondary"
            >
              Back to List
            </button>
          </div>
        </div>

        {/* Status Update Modal */}
        {showStatusModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="card max-w-md w-full">
              <h2 className="card-title">Update Status</h2>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="select-field mb-4"
              >
                <option value="open">Open</option>
                <option value="investigating">Investigating</option>
                <option value="closed">Closed</option>
              </select>
              <div className="flex gap-4">
                <button
                  onClick={handleStatusUpdate}
                  className="btn-primary flex-1"
                >
                  Update
                </button>
                <button
                  onClick={() => setShowStatusModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Evidence Modal */}
        {showEvidenceModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="card max-w-md w-full">
              <h2 className="card-title">Add Evidence</h2>
              <div className="space-y-4 mb-4">
                <input
                  type="text"
                  placeholder="Evidence Type (e.g., CCTV, Photo)"
                  value={newEvidence.type}
                  onChange={(e) =>
                    setNewEvidence((prev) => ({ ...prev, type: e.target.value }))
                  }
                  className="input-field"
                />
                <textarea
                  placeholder="Evidence Description"
                  value={newEvidence.description}
                  onChange={(e) =>
                    setNewEvidence((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="input-field h-24"
                />
                <label className="flex items-center gap-2 text-gray-300">
                  <input
                    type="checkbox"
                    checked={newEvidence.collected}
                    onChange={(e) =>
                      setNewEvidence((prev) => ({ ...prev, collected: e.target.checked }))
                    }
                    className="w-4 h-4"
                  />
                  Mark as Collected
                </label>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleAddEvidence}
                  className="btn-primary flex-1"
                >
                  Add Evidence
                </button>
                <button
                  onClick={() => setShowEvidenceModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
