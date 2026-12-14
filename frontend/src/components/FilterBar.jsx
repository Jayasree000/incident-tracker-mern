function FilterBar({ filters, onFilterChange, onReset }) {
  const hasActiveFilters =
    filters.search || filters.status || filters.severity;

  return (
    <div className="filter-bar">
      <input
        type="text"
        className="filter-input"
        placeholder="Search by title or service..."
        value={filters.search}
        onChange={(e) => onFilterChange('search', e.target.value)}
      />

      <select
        className="filter-select"
        value={filters.status}
        onChange={(e) => onFilterChange('status', e.target.value)}
      >
        <option value="">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <select
        className="filter-select"
        value={filters.severity}
        onChange={(e) => onFilterChange('severity', e.target.value)}
      >
        <option value="">All Severities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
      </select>

      {hasActiveFilters && (
        <button type="button" className="btn-secondary" onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}

export default FilterBar;