function StatsBar({ incidents }) {
  const total = incidents.length;
  const openCount = incidents.filter((item) => item.status === 'Open').length;
  const inProgressCount = incidents.filter((item) => item.status === 'In Progress').length;
  const resolvedCount = incidents.filter((item) => item.status === 'Resolved').length;
  const criticalCount = incidents.filter(
    (item) => item.severity === 'Critical' && item.status !== 'Resolved'
  ).length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Total Incidents</span>
        <strong className="stat-value">{total}</strong>
      </div>
      <div className="stat-card stat-open">
        <span className="stat-label">Open</span>
        <strong className="stat-value">{openCount}</strong>
      </div>
      <div className="stat-card stat-progress">
        <span className="stat-label">In Progress</span>
        <strong className="stat-value">{inProgressCount}</strong>
      </div>
      <div className="stat-card stat-resolved">
        <span className="stat-label">Resolved</span>
        <strong className="stat-value">{resolvedCount}</strong>
      </div>
      <div className="stat-card stat-critical">
        <span className="stat-label">Active Critical</span>
        <strong className="stat-value">{criticalCount}</strong>
      </div>
    </div>
  );
}

export default StatsBar;