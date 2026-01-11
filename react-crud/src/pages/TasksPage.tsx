import { useState, useEffect } from "react";
import type { Task, FilterType } from "../types/Task";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskFilter from "../components/TaskFilter";

const TasksPage = () => {
  // useState - Managing multiple pieces of state
  // Lazy initializer function - runs only once on mount, loads from localStorage
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);
      // Convert date strings back to Date objects
      return parsedTasks.map((task: Task) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      }));
    }
    return [];
  });
  const [filter, setFilter] = useState<FilterType>('all');
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // useEffect - Runs whenever tasks change (saves to localStorage)
  // [tasks] dependency means it runs when tasks state changes
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Function to add a new task
  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now(), // Simple ID generation
      createdAt: new Date()
    };
    
    // Immutable state update - create new array instead of modifying
    setTasks([newTask, ...tasks]);
    setIsModalOpen(false); // Close modal after adding
  };

  // Function to update an existing task
  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
    setIsModalOpen(false); // Close modal after updating
    setEditingTask(undefined);
  };

  // Toggle task completion status
  const handleToggleComplete = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete a task
  const handleDeleteTask = (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  // Set task for editing
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true); // Open modal for editing
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTask(undefined);
    setIsModalOpen(false); // Close modal
  };

  // Open modal to add new task
  const handleOpenModal = () => {
    setEditingTask(undefined); // Clear any editing task
    setIsModalOpen(true);
  };

  // Derived State - computed from existing state
  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Calculate task counts
  const taskCounts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  return (
    <div className="tasks-page">
      <div className="container">
        <header className="page-header">
          <div className="header-content">
            <div className="header-text">
              <h1>✅ Task Management System</h1>
              <p>Organize your tasks efficiently</p>
            </div>
            <button onClick={handleOpenModal} className="btn btn-add-task">
              ➕ Add New Task
            </button>
          </div>
        </header>

        {/* Modal for Task Form */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={handleCancelEdit}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={handleCancelEdit}>
                ✕
              </button>
              <TaskForm
                onAddTask={handleAddTask}
                editingTask={editingTask}
                onUpdateTask={handleUpdateTask}
                onCancelEdit={handleCancelEdit}
              />
            </div>
          </div>
        )}

        {/* Task Statistics */}
        <div className="task-stats">
          <div className="stat-card">
            <span className="stat-value">{taskCounts.all}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{taskCounts.active}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{taskCounts.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {/* Content Area with Filter and List */}
        <div className="content-wrapper">
          {/* Filter Component */}
          <TaskFilter
            currentFilter={filter}
            onFilterChange={setFilter}
            taskCounts={taskCounts}
          />

          {/* Task List Component */}
          <TaskList
            tasks={filteredTasks}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        </div>
      </div>
    </div>
  );
};

export default TasksPage;
