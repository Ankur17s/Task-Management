import { useMemo } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useTaskStore } from "../store/useTaskStore";
import { TaskCard } from "./TaskCard";
import { AnimatePresence, motion } from "framer-motion";
import { Inbox } from "lucide-react";

export function TaskList() {
  const { tasks, filters, sort, viewMode, reorderTasks } = useTaskStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Filter
    if (filters.status !== "all") {
      result = result.filter((t) => t.status === filters.status);
    }
    if (filters.priority !== "all") {
      result = result.filter((t) => t.priority === filters.priority);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      );
    }

    // Sort - Only sort if not actively filtering or if sorting is specifically requested
    // If no active filters/sorts, we preserve custom order for DND
    const isCustomOrder = sort.by === "createdAt" && sort.direction === "desc" && !filters.search && filters.status === "all" && filters.priority === "all";

    if (!isCustomOrder) {
      result.sort((a, b) => {
        let valA, valB;
        if (sort.by === "dueDate") {
          valA = a.dueDate ? new Date(a.dueDate).getTime() : 0;
          valB = b.dueDate ? new Date(b.dueDate).getTime() : 0;
        } else if (sort.by === "priority") {
          const pOrder = { high: 3, medium: 2, low: 1 };
          valA = pOrder[a.priority];
          valB = pOrder[b.priority];
        } else {
          valA = new Date(a.createdAt).getTime();
          valB = new Date(b.createdAt).getTime();
        }

        if (valA < valB) return sort.direction === "asc" ? -1 : 1;
        if (valA > valB) return sort.direction === "asc" ? 1 : -1;
        return 0;
      });
    } else {
      // Default to order property
      result.sort((a, b) => a.order - b.order);
    }

    return result;
  }, [tasks, filters, sort]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex((t) => t.id === active.id);
      const newIndex = tasks.findIndex((t) => t.id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderTasks(oldIndex, newIndex);
      }
    }
  };

  if (filteredAndSortedTasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center px-4">
        <div className="h-16 w-16 bg-secondary rounded-full flex items-center justify-center mb-4 text-muted-foreground">
          <Inbox className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-medium">No tasks found</h3>
        <p className="text-muted-foreground mt-1 max-w-sm">
          {tasks.length === 0
            ? "Get started by creating a new task. Your command center awaits."
            : "No tasks match your current filters. Try adjusting them."}
        </p>
      </div>
    );
  }

  const isListView = viewMode === "list";

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext 
        items={filteredAndSortedTasks.map((t) => t.id)} 
        strategy={isListView ? verticalListSortingStrategy : rectSortingStrategy}
      >
        <motion.div
          layout
          className={
            isListView
              ? "flex flex-col gap-3"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          }
        >
          <AnimatePresence mode="popLayout">
            {filteredAndSortedTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
              >
                <TaskCard task={task} viewMode={viewMode} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </SortableContext>
    </DndContext>
  );
}
