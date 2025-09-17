// Storage utility for managing tasks in localStorage
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'progress' | 'done';
  createdAt: Date;
}

const STORAGE_KEY = 'kanban-tasks';

/**
 * Storage wrapper for managing Kanban tasks
 */
export class TaskStorage {
  /**
   * Save tasks to localStorage
   */
  static saveTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  }

  /**
   * Load tasks from localStorage
   */
  static loadTasks(): Task[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      
      const tasks = JSON.parse(stored);
      // Convert createdAt strings back to Date objects
      return tasks.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      }));
    } catch (error) {
      console.error('Failed to load tasks:', error);
      return [];
    }
  }

  /**
   * Add a new task
   */
  static addTask(title: string, description: string): Task {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      status: 'todo',
      createdAt: new Date()
    };

    const tasks = this.loadTasks();
    tasks.push(newTask);
    this.saveTasks(tasks);
    
    return newTask;
  }

  /**
   * Update task status
   */
  static updateTaskStatus(taskId: string, status: Task['status']): void {
    const tasks = this.loadTasks();
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    
    if (taskIndex !== -1) {
      tasks[taskIndex].status = status;
      this.saveTasks(tasks);
    }
  }

  /**
   * Delete a task
   */
  static deleteTask(taskId: string): void {
    const tasks = this.loadTasks();
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    this.saveTasks(filteredTasks);
  }
}