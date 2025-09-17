import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";

interface TaskFormProps {
  onAddTask: (title: string, description: string) => void;
}

/**
 * Form component for creating new tasks
 */
export const TaskForm = ({ onAddTask }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim()) {
      onAddTask(title, description);
      setTitle("");
      setDescription("");
      setIsExpanded(false);
    }
  };

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    setIsExpanded(false);
  };

  return (
    <Card className="p-4 sm:p-6 mb-6 bg-gradient-card shadow-card glass-effect border border-border/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-primary/5 opacity-50" />
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary/10 rounded-full blur-3xl" />
      
      <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
        {/* Enhanced Title Input */}
        <div className="flex gap-2 sm:gap-3">
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder="✨ What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              className="border-border/50 focus:border-primary transition-all duration-300 focus:shadow-glow text-sm sm:text-base pl-4 pr-12"
              maxLength={100}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
              {title.length}/100
            </div>
          </div>
          
          {!isExpanded && (
            <Button 
              type="submit" 
              disabled={!title.trim()}
              className="px-3 sm:px-4 bg-gradient-primary hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-glow"
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Expanded Form with animations */}
        {isExpanded && (
          <div className="space-y-4 animate-fade-in">
            <div className="relative">
              <Textarea
                placeholder="📝 Add more details about your task..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[80px] sm:min-h-[100px] border-border/50 focus:border-primary transition-all duration-300 resize-none focus:shadow-glow text-sm sm:text-base pr-12"
                maxLength={300}
              />
              <div className="absolute right-3 bottom-3 text-xs text-muted-foreground">
                {description.length}/300
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                className="px-4 sm:px-6 hover:bg-muted/50 transition-all duration-200 order-2 sm:order-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!title.trim()}
                className="px-4 sm:px-6 bg-gradient-primary hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-glow order-1 sm:order-2"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Task
              </Button>
            </div>
            
            {/* Enhanced Progress Indicators */}
            <div className="flex justify-between items-center pt-2 border-t border-border/30">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span>Title:</span>
                  <div className="w-16 bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-gradient-primary h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${title.length}%` }}
                    />
                  </div>
                  <span className="font-mono">{title.length}/100</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Details:</span>
                  <div className="w-16 bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-gradient-primary h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${(description.length / 300) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono">{description.length}/300</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </Card>
  );
};