import { useState } from "react";
import type { Task } from "../types/Task";

// Props - data passed from parent component
interface Props {
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  editingTask?: Task;
  onUpdateTask?: (task: Task) => void;
  onCancelEdit?: () => void;
}

const TaskForm = ({ onAddTask, editingTask, onUpdateTask, onCancelEdit }: Props) => {
  // useState Hook - manages component state
  // State persists between re-renders
  const [title, setTitle] = useState(editingTask?.title || "");
  const [description, setDescription] = useState(editingTask?.description || "");

  // Event Handler - runs when form is submitted
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload
    
    // Validation
    if (!title.trim()) {
      alert("Please enter a task title!");
      return;
    }

    if (editingTask && onUpdateTask) {
      // Update existing task
      onUpdateTask({
        ...editingTask,
        title,
        description
      });
    } else {
      // Add new task
      onAddTask({
        title,
        description,
        completed: false
      });
    }

    // Clear form after submission
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>{editingTask ? "📝 Edit Task" : "➕ Add New Task"}</h2>
      
      {/* Controlled Input - value controlled by React state */}
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Enter task description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="form-input"
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTask ? "💾 Update Task" : "➕ Add Task"}
        </button>
        
        {/* Conditional Rendering - only show if editing */}
        {editingTask && onCancelEdit && (
          <button 
            type="button" 
            onClick={onCancelEdit}
            className="btn btn-secondary"
          >
            ❌ Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
