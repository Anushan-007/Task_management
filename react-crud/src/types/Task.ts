// TypeScript Interface - defines the structure of a Task
export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

// Filter types for showing different task views
export type FilterType = 'all' | 'active' | 'completed';
