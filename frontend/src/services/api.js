const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/incidents';

const parseError = async (response) => {
  try {
    const data = await response.json();
    throw new Error(data.message || 'Request failed');
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error('Request failed');
    }
    throw err;
  }
};

export const fetchIncidents = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.status) params.append('status', filters.status);
  if (filters.severity) params.append('severity', filters.severity);
  if (filters.title) params.append('title', filters.title);
  if (filters.service) params.append('service', filters.service);

  const query = params.toString();
  const response = await fetch(query ? `${API_BASE}?${query}` : API_BASE);

  if (!response.ok) {
    throw await parseError(response);
  }

  return response.json();
};

export const createIncident = async (data) => {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw await parseError(response);
  }

  return response.json();
};

export const updateIncident = async (id, updates) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw await parseError(response);
  }

  if (response.status === 204) {
    return;
  }

  return response.json();
};

export const deleteIncident = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw await parseError(response);
  }

  if (response.status !== 204) {
    throw new Error(`Unexpected status code: ${response.status}`);
  }
};