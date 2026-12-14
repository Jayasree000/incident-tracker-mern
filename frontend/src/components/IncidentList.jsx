import { useState } from 'react';

function IncidentList({ incidents, loading, onStatusChange, onDelete }) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  if (loading) {
    return <div className="state-box">Loading incidents...</div>;
  }

  if (incidents.length === 0) {
    return (
      <div className="state-box">
        No incidents found. Create one on the left or adjust your filters.
      </div>
    );
  }

  const handleStatus = async (id, newStatus) => {
    setBusyId(id);
    try {
      await onStatusChange(id, newStatus);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    setBusyId(id);
    try {
      await onDelete(id);
      setConfirmDeleteId(null);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="incident-list">
      {incidents.map((incident) => (
        <article key={incident._id} className="incident-card">
          <div className="card-header">
            <div>
              <span className="service-tag">{incident.service}</span>
              <span className={`badge severity-${incident.severity.toLowerCase()}`}>
                {incident.severity}
              </span>
            </div>

            <select
              aria-label={`Status for ${incident.title}`}
              className={`status-select status-${incident.status.toLowerCase().replace(' ', '-')}`}
              value={incident.status}
              disabled={busyId === incident._id}
              onChange={(e) => handleStatus(incident._id, e.target.value)}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <h3 className="card-title">{incident.title}</h3>
          <p className="card-desc">{incident.description}</p>

          <div className="card-footer">
            <span className="meta-text">
              Reported by <strong>{incident.reportedBy}</strong> •{' '}
              {new Date(incident.createdAt).toLocaleString()}
            </span>

            {confirmDeleteId === incident._id ? (
              <div className="delete-confirm">
                <button
                  type="button"
                  className="btn-danger-sm"
                  disabled={busyId === incident._id}
                  onClick={() => handleDelete(incident._id)}
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  className="btn-secondary-sm"
                  onClick={() => setConfirmDeleteId(null)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-delete"
                onClick={() => setConfirmDeleteId(incident._id)}
              >
                Delete
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default IncidentList;