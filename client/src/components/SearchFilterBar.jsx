import { Search, X } from 'lucide-react';

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortChange,
}) {
  const filterOptions = [
    { value: 'all', label: 'All' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'due today', label: 'Due Today' },
    { value: 'ok', label: 'Healthy' },
  ];

  return (
    <div className="search-filter-bar" id="search-filter-bar">
      {/* Search */}
      <div className="search-filter-bar__search">
        <span className="search-filter-bar__search-icon">
          <Search size={16} />
        </span>
        <input
          className="search-filter-bar__input"
          type="text"
          placeholder="Search plants by name or species..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          id="search-input"
        />
        {searchQuery && (
          <button
            className="search-filter-bar__clear"
            onClick={() => onSearchChange('')}
            id="clear-search-btn"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter + Sort Row */}
      <div className="search-filter-bar__controls">
        <div className="search-filter-bar__filters">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              className={`search-filter-bar__filter-btn${statusFilter === opt.value ? ' search-filter-bar__filter-btn--active' : ''}`}
              onClick={() => onStatusFilterChange(opt.value)}
              id={`filter-btn-${opt.value}`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <select
          className="search-filter-bar__sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          id="sort-select"
        >
          <option value="recent">Recently Added</option>
          <option value="name">Name (A-Z)</option>
          <option value="overdue">Most Overdue</option>
        </select>
      </div>
    </div>
  );
}
