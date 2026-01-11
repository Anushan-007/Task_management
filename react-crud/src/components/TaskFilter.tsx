import type { FilterType } from "../types/Task";

interface Props {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  taskCounts: {
    all: number;
    active: number;
    completed: number;
  };
}

const TaskFilter = ({ currentFilter, onFilterChange, taskCounts }: Props) => {
  return (
    <div className="task-filter">
      <button
        onClick={() => onFilterChange('all')}
        className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
      >
        All ({taskCounts.all})
      </button>
      <button
        onClick={() => onFilterChange('active')}
        className={`filter-btn ${currentFilter === 'active' ? 'active' : ''}`}
      >
        Active ({taskCounts.active})
      </button>
      <button
        onClick={() => onFilterChange('completed')}
        className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`}
      >
        Completed ({taskCounts.completed})
      </button>
    </div>
  );
};

export default TaskFilter;
