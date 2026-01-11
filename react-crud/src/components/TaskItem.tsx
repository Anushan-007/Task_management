import type { Task } from "../types/Task";

// Props interface - defines what data this component receives
interface Props {
  task: Task;
  onToggleComplete: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onEditTask: (task: Task) => void;
}

const TaskItem = ({ task, onToggleComplete, onDeleteTask, onEditTask }: Props) => {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-cell task-checkbox-cell">
        {/* Checkbox for marking complete */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          className="task-checkbox"
          aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
      </div>
      
      <div className="task-cell task-info-cell">
        <h3 className="task-title">{task.title}</h3>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
      </div>

      <div className="task-cell task-status-cell">
        <span className={`status-badge ${task.completed ? 'status-completed' : 'status-active'}`}>
          {task.completed ? '✓ Completed' : '○ Active'}
        </span>
      </div>

      <div className="task-cell task-date-cell">
        <small className="task-date">
          {new Date(task.createdAt).toLocaleDateString()}
        </small>
      </div>

      {/* Action buttons */}
      <div className="task-cell task-actions-cell">
        <button
          onClick={() => onEditTask(task)}
          className="btn btn-edit"
          title="Edit task"
        >
          ✏️
        </button>
        <button
          onClick={() => onDeleteTask(task.id)}
          className="btn btn-delete"
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
