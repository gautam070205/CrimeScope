import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCrime, getOfficers, createOfficer } from '../services/api';
import { CRIME_TYPES, ZONES, AREAS } from '../constants/crimes';

export default function AddCrime() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [officers, setOfficers] = useState([]);
  const [showAddOfficer, setShowAddOfficer] = useState(false);
  const [newOfficerData, setNewOfficerData] = useState({
    name: '',
    rank: 'Officer',
    zone: '',
  });

  const [formData, setFormData] = useState({
    report_id: '',
    crime_type: '',
    severity: 'medium',
    status: 'open',
    tags: '',
    location_zone: '',
    location_area: '',
    location_address: '',
    location_lat: '',
    location_lng: '',
    officers_assigned: [],
  });

  // Generate auto Report ID and load officers
  useEffect(() => {
    generateReportId();
    loadOfficers();
  }, []);

  const generateReportId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const id = `CR${timestamp}`;
    setFormData((prev) => ({ ...prev, report_id: id }));
  };

  const loadOfficers = async () => {
    try {
      const data = await getOfficers();
      setOfficers(data || []);
    } catch (err) {
      console.error('Error loading officers:', err);
    }
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          // Fetch address using reverse geocoding
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          const address = data.address?.road || data.address?.name || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          const fullAddress = data.display_name || address;

          setFormData((prev) => ({
            ...prev,
            location_lat: latitude.toFixed(4),
            location_lng: longitude.toFixed(4),
            location_address: fullAddress,
          }));
          setError(null);
          setLoading(false);
        } catch (err) {
          // Fallback if geocoding fails
          setFormData((prev) => ({
            ...prev,
            location_lat: latitude.toFixed(4),
            location_lng: longitude.toFixed(4),
            location_address: `Latitude: ${latitude.toFixed(4)}, Longitude: ${longitude.toFixed(4)}`,
          }));
          setError(null);
          setLoading(false);
        }
      },
      (error) => {
        setError(`Location detection failed: ${error.message}`);
        setLoading(false);
      }
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOfficerToggle = (officerId) => {
    setFormData((prev) => {
      const newAssigned = prev.officers_assigned.includes(officerId)
        ? prev.officers_assigned.filter((id) => id !== officerId)
        : [...prev.officers_assigned, officerId];
      return { ...prev, officers_assigned: newAssigned };
    });
  };

  const handleAddOfficer = async () => {
    if (!newOfficerData.name || !newOfficerData.rank || !newOfficerData.zone) {
      setError('Please fill all officer details');
      return;
    }

    try {
      const officerId = `OFC${String(officers.length + 1).padStart(4, '0')}`;
      const newOfficer = {
        officer_id: officerId,
        name: newOfficerData.name,
        rank: newOfficerData.rank,
        zone: newOfficerData.zone,
        active_cases: [],
        contact: {
          phone: '555-0000',
          email: `${newOfficerData.name.toLowerCase().replace(' ', '.')}@pd.gov`,
        },
      };

      await createOfficer(newOfficer);
      
      // Update local state
      setOfficers([...officers, newOfficer]);
      setFormData((prev) => ({
        ...prev,
        officers_assigned: [...prev.officers_assigned, officerId],
      }));

      // Reset form
      setNewOfficerData({ name: '', rank: 'Officer', zone: '' });
      setShowAddOfficer(false);
      setError(null);
    } catch (err) {
      setError('Failed to create officer');
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      setLoading(true);

      // Validate required fields
      if (
        !formData.report_id ||
        !formData.crime_type ||
        !formData.location_zone ||
        !formData.location_area ||
        !formData.location_address
      ) {
        setError('Please fill in all required fields');
        return;
      }

      const crimeData = {
        report_id: formData.report_id,
        crime_type: formData.crime_type,
        severity: formData.severity,
        status: formData.status,
        tags: formData.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter((tag) => tag),
        location: {
          zone: formData.location_zone,
          area: formData.location_area,
          address: formData.location_address,
          coordinates: {
            lat: formData.location_lat ? parseFloat(formData.location_lat) : 0,
            lng: formData.location_lng ? parseFloat(formData.location_lng) : 0,
          },
        },
        officers_assigned: formData.officers_assigned,
        evidence: [],
        stats: {
          updates_count: 0,
          evidence_count: 0,
        },
      };

      await createCrime(crimeData);
      navigate('/crimes');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create crime report');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">🚨 Report Crime</h1>
          <p className="text-gray-400 mt-2">Create a new crime incident report</p>
        </div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6 text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="card space-y-8">
          {/* Report ID and Crime Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Report ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="report_id"
                value={formData.report_id}
                readOnly
                className="input-field bg-slate-800 cursor-not-allowed"
              />
              <p className="text-xs text-slate-400 mt-1">Auto-generated</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Crime Type <span className="text-red-500">*</span>
              </label>
              <select
                name="crime_type"
                value={formData.crime_type}
                onChange={handleChange}
                className="select-field"
                required
              >
                <option value="">-- Select Crime Type --</option>
                {CRIME_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Severity and Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Severity <span className="text-red-500">*</span>
              </label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                className="select-field"
                required
              >
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Status <span className="text-red-500">*</span>
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="select-field"
                required
              >
                <option value="open">📂 Open</option>
                <option value="investigating">🔍 Investigating</option>
                <option value="closed">✅ Closed</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div>
            <h2 className="text-lg font-semibold text-red-500 mb-4">📍 Location</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Zone <span className="text-red-500">*</span>
                </label>
                <select
                  name="location_zone"
                  value={formData.location_zone}
                  onChange={handleChange}
                  className="select-field"
                  required
                >
                  <option value="">-- Select Zone --</option>
                  {ZONES.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Area <span className="text-red-500">*</span>
                </label>
                <select
                  name="location_area"
                  value={formData.location_area}
                  onChange={handleChange}
                  className="select-field"
                  required
                  disabled={!formData.location_zone}
                >
                  <option value="">-- Select Area --</option>
                  {formData.location_zone && AREAS[formData.location_zone]?.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-slate-300">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={detectLocation}
                    disabled={loading}
                    className="text-xs bg-red-500 hover:bg-red-600 disabled:bg-red-400 text-white px-3 py-1 rounded transition"
                  >
                    📍 Detect Location
                  </button>
                </div>
                <textarea
                  name="location_address"
                  value={formData.location_address}
                  onChange={handleChange}
                  placeholder="Enter address or street location (or click Detect Location)"
                  className="input-field resize-none h-20"
                  required
                />
                {formData.location_lat && formData.location_lng && (
                  <p className="text-xs text-green-400 mt-2">
                    ✓ Coordinates detected: ({formData.location_lat}, {formData.location_lng})
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Officers Selection */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-red-500">👮 Assign Officers</h2>
              <button
                type="button"
                onClick={() => setShowAddOfficer(!showAddOfficer)}
                className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                + Add Officer
              </button>
            </div>

            {showAddOfficer && (
              <div className="bg-slate-800 p-4 rounded-lg mb-4 border border-red-500">
                <h3 className="text-red-400 font-semibold mb-3">New Officer</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Officer Name"
                    value={newOfficerData.name}
                    onChange={(e) =>
                      setNewOfficerData({ ...newOfficerData, name: e.target.value })
                    }
                    className="input-field"
                  />
                  <select
                    value={newOfficerData.rank}
                    onChange={(e) =>
                      setNewOfficerData({ ...newOfficerData, rank: e.target.value })
                    }
                    className="select-field"
                  >
                    <option value="Officer">Officer</option>
                    <option value="Sergeant">Sergeant</option>
                    <option value="Detective">Detective</option>
                    <option value="Captain">Captain</option>
                    <option value="Lieutenant">Lieutenant</option>
                  </select>
                  <select
                    value={newOfficerData.zone}
                    onChange={(e) =>
                      setNewOfficerData({ ...newOfficerData, zone: e.target.value })
                    }
                    className="select-field"
                  >
                    <option value="">-- Select Zone --</option>
                    {ZONES.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    type="button"
                    onClick={handleAddOfficer}
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Add Officer
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddOfficer(false)}
                    className="btn-secondary text-sm px-4 py-2"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 bg-slate-800 p-4 rounded-lg border border-slate-700">
              {officers.length === 0 ? (
                <p className="text-slate-400 col-span-2">No officers available. Add one above.</p>
              ) : (
                officers.map((officer) => (
                  <label key={officer.officer_id} className="flex items-center p-3 bg-slate-700 rounded hover:bg-slate-600 cursor-pointer transition">
                    <input
                      type="checkbox"
                      checked={formData.officers_assigned.includes(officer.officer_id)}
                      onChange={() => handleOfficerToggle(officer.officer_id)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="ml-3">
                      <div className="text-sm font-medium text-white">{officer.name}</div>
                      <div className="text-xs text-slate-400">
                        {officer.rank} • {officer.zone}
                      </div>
                    </span>
                  </label>
                ))
              )}
            </div>
            {formData.officers_assigned.length > 0 && (
              <p className="text-xs text-slate-400 mt-2">
                Selected: {formData.officers_assigned.join(', ')}
              </p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Tags <span className="text-slate-400 text-xs">(comma separated)</span>
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g., street-crime, priority, robbery"
              className="input-field"
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Report...' : '✅ Create Crime Report'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/crimes')}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
