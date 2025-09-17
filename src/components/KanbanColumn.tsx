import { useState } from "react";
import { TaskCard } from "./TaskCard";
import { Task } from "../utils/storage";

interface KanbanColumnProps {
  title: string;
  status: Task['status'];
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: Task['status']) => void;
  onTaskDelete: (taskId: string) => void;
  className?: string;
}

/**
 * Kanban column component with drag & drop functionality
 */
export const KanbanColumn = ({ 
  title, 
  status, 
  tasks, 
  onTaskMove, 
  onTaskDelete,
  className = ""
}: KanbanColumnProps) => {
  const [isDraggedOver, setIsDraggedOver] = useState(false);

  // Get column-specific styling with enhanced gradients
  const getColumnStyles = () => {
    switch (status) {
      case 'todo':
        return 'bg-gradient-todo border-kanban-todo/20 shadow-todo';
      case 'progress':
        return 'bg-gradient-progress border-kanban-progress/20 shadow-progress';
      case 'done':
        return 'bg-gradient-done border-kanban-done/20 shadow-done';
      default:
        return 'bg-muted';
    }
  };

  const getHeaderStyles = () => {
    switch (status) {
      case 'todo':
        return 'text-kanban-todo font-bold';
      case 'progress':
        return 'text-kanban-progress font-bold';
      case 'done':
        return 'text-kanban-done font-bold';
      default:
        return 'text-muted-foreground';
    }
  };

  const getCounterStyles = () => {
    switch (status) {
      case 'todo':
        return 'bg-kanban-todo/10 text-kanban-todo border border-kanban-todo/20';
      case 'progress':
        return 'bg-kanban-progress/10 text-kanban-progress border border-kanban-progress/20';
      case 'done':
        return 'bg-kanban-done/10 text-kanban-done border border-kanban-done/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDraggedOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    // Only trigger if we're leaving the column container
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDraggedOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggedOver(false);
    
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onTaskMove(taskId, status);
    }
  };

  return (
    <div className={`flex flex-col h-full ${className}`}>
      {/* Enhanced Column Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6 p-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <h2 className={`text-base sm:text-lg lg:text-xl ${getHeaderStyles()} tracking-tight`}>
            {title}
          </h2>
          <span className={`text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full font-bold transition-all duration-200 ${getCounterStyles()}`}>
            {tasks.length}
          </span>
        </div>
        {tasks.length > 0 && (
          <div className="flex -space-x-1">
            {tasks.slice(0, 3).map((_, index) => (
              <div 
                key={index}
                className="w-2 h-2 rounded-full bg-current opacity-60"
                style={{ animationDelay: `${index * 0.1}s` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Enhanced Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          flex-1 rounded-xl sm:rounded-2xl border-2 border-dashed p-3 sm:p-4 lg:p-6 
          transition-all duration-300 backdrop-blur-sm relative overflow-hidden
          ${getColumnStyles()}
          ${isDraggedOver 
            ? 'border-primary bg-primary/10 scale-[1.02] shadow-glow' 
            : 'hover:shadow-lg hover:scale-[1.01]'
          }
        `}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, currentColor 2px, transparent 2px)`,
            backgroundSize: '24px 24px'
          }} />
        </div>

        {/* Tasks Container */}
        <div className="space-y-3 sm:space-y-4 min-h-[200px] sm:min-h-[300px] lg:min-h-[400px] relative z-10">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 sm:h-48 text-muted-foreground">
              {isDraggedOver ? (
                <div className="text-center animate-bounce">
                  <div className="text-2xl sm:text-3xl mb-2">🎯</div>
                  <div className="text-primary font-bold text-sm sm:text-base">Drop task here!</div>
                  <div className="text-xs opacity-70">Release to add to {title.toLowerCase()}</div>
                </div>
              ) : (
                <div className="text-center float">
                  <div className="text-3xl sm:text-4xl mb-2 opacity-50">
                    {status === 'todo' ? '📝' : status === 'progress' ? '⚡' : '🎉'}
                  </div>
                  <div className="text-xs sm:text-sm font-medium opacity-70">No tasks yet</div>
                  <div className="text-xs opacity-50 mt-1">Drag tasks here to get started</div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {tasks.map((task, index) => (
                <div 
                  key={task.id}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  className="animate-fade-in"
                >
                  <TaskCard
                    task={task}
                    onDelete={onTaskDelete}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};