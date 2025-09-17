import { useState, useEffect } from "react";
import { TaskForm } from "./TaskForm";
import { KanbanColumn } from "./KanbanColumn";
import { TaskStorage, Task } from "../utils/storage";
import { useToast } from "../hooks/use-toast";

/**
 * Main Kanban board component managing state and task operations
 */
export const KanbanBoard = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { toast } = useToast();

  // Load tasks on component mount
  useEffect(() => {
    const loadedTasks = TaskStorage.loadTasks();
    setTasks(loadedTasks);
  }, []);

  // Filter tasks by status
  const todoTasks = tasks.filter(task => task.status === 'todo');
  const progressTasks = tasks.filter(task => task.status === 'progress');
  const doneTasks = tasks.filter(task => task.status === 'done');

  /**
   * Add a new task to the todo column
   */
  const handleAddTask = (title: string, description: string) => {
    const newTask = TaskStorage.addTask(title, description);
    setTasks(prev => [...prev, newTask]);
    
    toast({
      title: "Task created",
      description: `"${title}" has been added to your board.`,
    });
  };

  /**
   * Move task between columns
   */
  const handleTaskMove = (taskId: string, newStatus: Task['status']) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || task.status === newStatus) return;

    TaskStorage.updateTaskStatus(taskId, newStatus);
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );

    const statusNames = {
      todo: 'To Do',
      progress: 'In Progress', 
      done: 'Done'
    };

    toast({
      title: "Task moved",
      description: `"${task.title}" moved to ${statusNames[newStatus]}.`,
    });
  };

  /**
   * Delete a task
   */
  const handleTaskDelete = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    TaskStorage.deleteTask(taskId);
    setTasks(prev => prev.filter(task => task.id !== taskId));

    toast({
      title: "Task deleted",
      description: `"${task.title}" has been removed from your board.`,
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4 lg:p-6">
      <div className="max-w-8xl mx-auto">
        {/* Enhanced Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="relative">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold bg-gradient-header bg-clip-text text-transparent mb-3 sm:mb-4 float">
              ✨ Kanban Board
            </h1>
            <div className="absolute inset-0 bg-gradient-header bg-clip-text text-transparent blur-sm opacity-30 -z-10">
              ✨ Kanban Board
            </div>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            🚀 Organize your tasks with beautiful drag & drop simplicity
          </p>
          
          {/* Stats Cards */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <div className="glass-effect px-3 sm:px-4 py-2 rounded-lg border border-border/50">
              <span className="text-xs sm:text-sm font-medium text-muted-foreground">Total</span>
              <div className="text-lg sm:text-xl font-bold text-foreground">{tasks.length}</div>
            </div>
            <div className="glass-effect px-3 sm:px-4 py-2 rounded-lg border border-kanban-todo/20 bg-gradient-todo">
              <span className="text-xs sm:text-sm font-medium text-kanban-todo">Pending</span>
              <div className="text-lg sm:text-xl font-bold text-kanban-todo">{todoTasks.length}</div>
            </div>
            <div className="glass-effect px-3 sm:px-4 py-2 rounded-lg border border-kanban-progress/20 bg-gradient-progress">
              <span className="text-xs sm:text-sm font-medium text-kanban-progress">Active</span>
              <div className="text-lg sm:text-xl font-bold text-kanban-progress">{progressTasks.length}</div>
            </div>
            <div className="glass-effect px-3 sm:px-4 py-2 rounded-lg border border-kanban-done/20 bg-gradient-done">
              <span className="text-xs sm:text-sm font-medium text-kanban-done">Done</span>
              <div className="text-lg sm:text-xl font-bold text-kanban-done">{doneTasks.length}</div>
            </div>
          </div>
        </div>

        {/* Task Form */}
        <div className="mb-6 sm:mb-8">
          <TaskForm onAddTask={handleAddTask} />
        </div>

        {/* Responsive Kanban Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          <KanbanColumn
            title="📋 To Do"
            status="todo"
            tasks={todoTasks}
            onTaskMove={handleTaskMove}
            onTaskDelete={handleTaskDelete}
            className="order-1"
          />
          
          <KanbanColumn
            title="⚡ In Progress"
            status="progress"
            tasks={progressTasks}
            onTaskMove={handleTaskMove}
            onTaskDelete={handleTaskDelete}
            className="order-2"
          />
          
          <KanbanColumn
            title="✅ Done"
            status="done"
            tasks={doneTasks}
            onTaskMove={handleTaskMove}
            onTaskDelete={handleTaskDelete}
            className="order-3 md:col-span-2 xl:col-span-1"
          />
        </div>

        {/* Enhanced Footer */}
        <div className="mt-8 sm:mt-12 text-center">
          <div className="glass-effect inline-block px-4 sm:px-6 py-3 sm:py-4 rounded-xl border border-border/50">
            <div className="text-xs sm:text-sm text-muted-foreground mb-1">
              Productivity Dashboard
            </div>
            <div className="flex items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              {tasks.length > 0 && (
                <>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-kanban-done"></div>
                    <span className="font-medium">
                      {Math.round((doneTasks.length / tasks.length) * 100)}% Complete
                    </span>
                  </div>
                  <div className="w-20 sm:w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(doneTasks.length / tasks.length) * 100}%` }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};