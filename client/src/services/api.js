import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Crime Reports API
export const getCrimes = async () => {
  try {
    const response = await api.get('/crimes');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching crimes:', error);
    throw error;
  }
};

export const getCrimeById = async (reportId) => {
  try {
    const response = await api.get(`/crimes/${reportId}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching crime:', error);
    throw error;
  }
};

export const createCrime = async (crimeData) => {
  try {
    const response = await api.post('/crimes', crimeData);
    return response.data.data;
  } catch (error) {
    console.error('Error creating crime:', error);
    throw error;
  }
};

export const updateCrimeStatus = async (reportId, status) => {
  try {
    const response = await api.put(`/crimes/${reportId}/status`, { status });
    return response.data.data;
  } catch (error) {
    console.error('Error updating crime status:', error);
    throw error;
  }
};

export const addEvidence = async (reportId, evidence) => {
  try {
    const response = await api.put(`/crimes/${reportId}/evidence`, { evidence });
    return response.data.data;
  } catch (error) {
    console.error('Error adding evidence:', error);
    throw error;
  }
};

export const assignOfficer = async (reportId, officerId) => {
  try {
    const response = await api.put(`/crimes/${reportId}/officer`, { officer_id: officerId });
    return response.data.data;
  } catch (error) {
    console.error('Error assigning officer:', error);
    throw error;
  }
};

export const deleteCrime = async (reportId) => {
  try {
    await api.delete(`/crimes/${reportId}`);
  } catch (error) {
    console.error('Error deleting crime:', error);
    throw error;
  }
};

// Officers API
export const getOfficers = async () => {
  try {
    const response = await api.get('/officers');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching officers:', error);
    throw error;
  }
};

export const getOfficerById = async (officerId) => {
  try {
    const response = await api.get(`/officers/${officerId}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching officer:', error);
    throw error;
  }
};

export const createOfficer = async (officerData) => {
  try {
    const response = await api.post('/officers', officerData);
    return response.data.data;
  } catch (error) {
    console.error('Error creating officer:', error);
    throw error;
  }
};

// Zones API
export const getZones = async () => {
  try {
    const response = await api.get('/zones');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching zones:', error);
    throw error;
  }
};

export const getZoneByName = async (zoneName) => {
  try {
    const response = await api.get(`/zones/${zoneName}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching zone:', error);
    throw error;
  }
};

// Analytics API
export const getAnalyticsByZone = async () => {
  try {
    const response = await api.get('/analytics/by-zone');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching zone analytics:', error);
    throw error;
  }
};

export const getAnalyticsByType = async () => {
  try {
    const response = await api.get('/analytics/by-type');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching type analytics:', error);
    throw error;
  }
};

export const getEvidenceStats = async () => {
  try {
    const response = await api.get('/analytics/evidence-stats');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching evidence stats:', error);
    throw error;
  }
};

export const getSeverityAverage = async () => {
  try {
    const response = await api.get('/analytics/severity-avg');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching severity average:', error);
    throw error;
  }
};

export default api;
