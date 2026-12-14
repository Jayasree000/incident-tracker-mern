import { useState } from 'react';

const initialForm = {
  title: '',
  service: '',
  severity: 'Medium',
  reportedBy: '',
  description: '',
};

function IncidentForm({ onCreate }) {
  const [formData, setFormData] = useState(initialForm);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation before sending API request
    if (formData.title.trim().length < 3) {
      setFormError('Title must be at least 3 characters.');
      return;
    }
    if (!formData.service.trim()) {
      setFormError('Affected service is required (e.g., Auth, API, Database).');
      return;
    }
    if (formData.description.trim().length < 5) {
      setFormError('Description must be at least 5 characters.');
      return;
    }

    try {
      setSubmitting(true);
      setFormError('');
      await onCreate({
        title: formData.title.trim(),
        service: formData.service.trim(),
        severity: formData.severity,
        reportedBy: formData.reportedBy.trim() || 'DevOps Team',
        description: formData.description.trim(),
      });
      setFormData(initialForm);
    } catch (err) {
      setFormError(err.message || 'Failed to create incident.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="panel">
      <h2>Report New Incident</h2>
      <form onSubmit={handleSubmit} className="incident-form" noValidate>
        {formError && <div className="alert-error">{formError}</div>}

        <div className="form-group">
          <label htmlFor="title">Incident Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g., Payment API returning 504 timeout"
            value={formData.title}
            onChange={handleChange}
            maxLength={120}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="service">Service *</label>
            <input
              id="service"
              name="service"
              type="text"
              placeholder="e.g., Auth, Database, Gateway"
              value={formData.service}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="severity">Severity</label>
            <select
              id="severity"
              name="severity"
              value={formData.severity}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="reportedBy">Reported By</label>
          <input
            id="reportedBy"
            name="reportedBy"
            type="text"
            placeholder="e.g., Jayasree (defaults to DevOps Team)"
            value={formData.reportedBy}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            placeholder="Describe what happened and impact..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Create Incident'}
        </button>
      </form>
    </section>
  );
}

export default IncidentForm;