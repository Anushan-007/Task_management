import type { Task } from "../types/Task";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  onToggleComplete: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onEditTask: (task: Task) => void;
}

const TaskList = ({ tasks, onToggleComplete, onDeleteTask, onEditTask }: Props) => {
  // Conditional Rendering - show message if no tasks
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 No tasks yet. Add your first task above!</p>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      {/* Table Header */}
      <div className="task-list-header">
        <div className="header-cell header-checkbox"></div>
        <div className="header-cell header-task">Task</div>
        <div className="header-cell header-status">Status</div>
        <div className="header-cell header-date">Created</div>
        <div className="header-cell header-actions">Actions</div>
      </div>

      {/* Task List */}
      <div className="task-list">
        {/* List Rendering - map array to components */}
        {/* Key prop - helps React identify which items changed */}
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
