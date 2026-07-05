import { FiSearch } from 'react-icons/fi';

const filters = ['All', 'Pending', 'Completed', 'High Priority'];

function TaskFilter({ searchTerm, onSearchChange, filter, onFilterChange }) {
  return (
    <div>
      <div className="search-row">
        <label className="search-box" htmlFor="search">
          <FiSearch />
          <input
            id="search"
            type="text"
            placeholder="Search tasks by title or note"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </label>
      </div>
      <div className="filter-group">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            className={`filter-btn ${filter === option ? 'active' : ''}`}
            onClick={() => onFilterChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TaskFilter;
