import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "../types";
import { useTaskStore } from "../store/useTaskStore";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { GripVertical, Pencil, Trash2, Calendar, Clock } from "lucide-react";
import { TaskForm } from "./TaskForm";
import { format, isPast, isToday } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface TaskCardProps {
  task: Task;
  viewMode: "list" | "card";
}

export function TaskCard({ task, viewMode }: TaskCardProps) {
  const { toggleTaskStatus, deleteTask } = useTaskStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 1,
  };

  const priorityColors = {
    low: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    medium: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800",
    high: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
  };

  const isCompleted = task.status === "completed";
  const dueDateObj = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDateObj && isPast(dueDateObj) && !isToday(dueDateObj) && !isCompleted;

  const handleDelete = () => {
    deleteTask(task.id);
    setIsDeleting(false);
    toast.success("Task deleted");
  };

  const content = (
    <Card
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative bg-card text-card-foreground border overflow-hidden transition-all duration-200",
        isCompleted && "opacity-60 bg-muted/50",
        isDragging && "shadow-xl border-primary scale-[1.02]",
        !isDragging && "hover:shadow-md hover:border-border",
        viewMode === "list" ? "flex flex-row items-center p-4 gap-4" : "flex flex-col h-full"
      )}
      data-testid={`card-task-${task.id}`}
    >
      <div
        {...attributes}
        {...listeners}
        className={cn(
          "cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors",
          viewMode === "card" && "absolute top-4 right-4"
        )}
      >
        <GripVertical className="h-5 w-5" />
      </div>

      <div className={cn("flex-none", viewMode === "card" && "px-6 pt-6")}>
        <Checkbox
          checked={isCompleted}
          onCheckedChange={() => toggleTaskStatus(task.id)}
          className="h-5 w-5 rounded-sm border-2 transition-all data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
          data-testid={`checkbox-status-${task.id}`}
        />
      </div>

      <div className={cn("flex-1 min-w-0", viewMode === "card" && "px-6 py-4 flex-1")}>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={cn("capitalize px-2 py-0.5 font-medium", priorityColors[task.priority])}>
              {task.priority}
            </Badge>
            {isOverdue && (
              <Badge variant="destructive" className="px-2 py-0.5 text-xs font-semibold">
                Overdue
              </Badge>
            )}
          </div>
          <h3
            className={cn(
              "font-semibold text-base leading-tight tracking-tight transition-all",
              isCompleted && "line-through text-muted-foreground"
            )}
          >
            {task.title}
          </h3>
          <p className={cn("text-sm text-muted-foreground line-clamp-2", isCompleted && "line-through")}>
            {task.description}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "flex items-center gap-4 text-sm text-muted-foreground whitespace-nowrap",
          viewMode === "card" ? "px-6 pb-6 mt-auto border-t pt-4" : "flex-none justify-end"
        )}
      >
        <div className="flex items-center gap-3 mr-auto md:mr-0">
          {task.dueDate && (
            <div className={cn("flex items-center gap-1.5", isOverdue && "text-destructive font-medium")}>
              <Calendar className="h-3.5 w-3.5" />
              <span>{format(new Date(task.dueDate), "MMM d")}</span>
            </div>
          )}
        </div>

        <div className={cn("flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity", isDragging && "opacity-0")}>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
            onClick={() => setIsEditing(true)}
            data-testid={`button-edit-${task.id}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => setIsDeleting(true)}
            data-testid={`button-delete-${task.id}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <>
      {content}

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>
          <TaskForm task={task} onSuccess={() => setIsEditing(false)} onCancel={() => setIsEditing(false)} />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleting} onOpenChange={setIsDeleting}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the task "{task.title}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
