import { Trash2 } from "lucide-react";
import { Task } from "../utils/storage";
import { Button } from "./ui/button";

interface TaskCardProps {
  task: Task;
  onDelete: (taskId: string) => void;
  isDragging?: boolean;
}

/**
 * Individual task card component with drag functionality
 */
export const TaskCard = ({ task, onDelete, isDragging = false }: TaskCardProps) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const getTaskAccent = () => {
    switch (task.status) {
      case 'todo':
        return 'border-l-kanban-todo/40 shadow-todo/20';
      case 'progress':
        return 'border-l-kanban-progress/40 shadow-progress/20';
      case 'done':
        return 'border-l-kanban-done/40 shadow-done/20 opacity-75';
      default:
        return 'border-l-border';
    }
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`
        group bg-gradient-card p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-card hover:shadow-card-hover
        cursor-move transition-all duration-300 border border-border/50 border-l-4 glass-effect
        relative overflow-hidden ${getTaskAccent()}
        ${isDragging ? 'opacity-50 rotate-2 scale-105 shadow-glow' : 'hover:scale-[1.02] hover:-translate-y-1'}
      `}
    >
      {/* Subtle shimmer effect */}
      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100" />
      
      {/* Status indicator */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className={`w-2 h-2 rounded-full ${
          task.status === 'todo' ? 'bg-kanban-todo' :
          task.status === 'progress' ? 'bg-kanban-progress' :
          'bg-kanban-done'
        }`} />
      </div>

      {/* Task Header */}
      <div className="flex justify-between items-start mb-2 sm:mb-3 relative z-10">
        <h3 className="font-semibold text-card-foreground text-sm sm:text-base leading-tight pr-8 flex-1">
          {task.status === 'done' && <span className="mr-2">✅</span>}
          {task.status === 'progress' && <span className="mr-2">⚡</span>}
          {task.status === 'todo' && <span className="mr-2">📋</span>}
          {task.title}
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="opacity-0 group-hover:opacity-100 transition-all duration-200 h-6 w-6 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>

      {/* Task Description */}
      {task.description && (
        <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed relative z-10">
          {task.description}
        </p>
      )}

      {/* Task Footer */}
      <div className="flex justify-between items-center text-xs text-muted-foreground relative z-10">
        <div className="flex items-center gap-2">
          <span className="font-mono bg-muted/50 px-2 py-1 rounded text-xs">
            #{task.id.slice(-4)}
          </span>
          <div className="flex items-center gap-1 opacity-60">
            <div className="w-1 h-1 rounded-full bg-current"></div>
            <span className="text-xs">
              {task.createdAt.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric'
              })}
            </span>
          </div>
        </div>
        
        {/* Priority indicator based on age */}
        <div className="flex items-center gap-1">
          {Date.now() - task.createdAt.getTime() > 7 * 24 * 60 * 60 * 1000 && (
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" title="Overdue" />
          )}
        </div>
      </div>
    </div>
  );
};