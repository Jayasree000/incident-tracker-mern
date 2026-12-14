import { useEffect, useState, useCallback } from 'react';
import {
  fetchIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
} from './services/api';
import StatsBar from './components/StatsBar';
import IncidentForm from './components/IncidentForm';
import FilterBar from './components/FilterBar';
import IncidentList from './components/IncidentList';
import './App.css';

const initialFilters = {
  search: '',
  status: '',
  severity: '',
};

function App() {
  const [incidents, setIncidents] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadIncidents = useCallback(async (activeFilters) => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchIncidents(activeFilters);
      setIncidents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Reload incidents whenever filters change (250ms debounce for smooth typing)
  useEffect(() => {
    const timer = setTimeout(() => {
      loadIncidents(filters);
    }, 250);

    return () => clearTimeout(timer);
  }, [filters, loadIncidents]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  const handleCreate = async (newIncidentData) => {
    await createIncident(newIncidentData);
    await loadIncidents(filters);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setError('');
      const updated = await updateIncident(id, { status: newStatus });
      setIncidents((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await deleteIncident(id);
      setIncidents((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete incident.');
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>DevOps Incident Tracker</h1>
          <p className="subtitle">
            Log, prioritize, and resolve production incidents in real time
          </p>
        </div>
      </header>

      <main className="app-main">
        <StatsBar incidents={incidents} />

        {error && (
          <div className="banner-error">
            <span>{error}</span>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => loadIncidents(filters)}
            >
              Retry
            </button>
          </div>
        )}

        <div className="workspace-grid">
          <aside>
            <IncidentForm onCreate={handleCreate} />
          </aside>

          <section className="panel">
            <div className="list-header">
              <h2>Incidents ({incidents.length})</h2>
            </div>
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
            />
            <IncidentList
              incidents={incidents}
              loading={loading}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;