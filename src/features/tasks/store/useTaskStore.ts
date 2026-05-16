import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Task, FilterState, SortState, ViewMode } from "../types";
import { v4 as uuidv4 } from "uuid";

interface TaskStore {
  tasks: Task[];
  filters: FilterState;
  sort: SortState;
  viewMode: ViewMode;
  
  // Actions
  addTask: (task: Omit<Task, "id" | "createdAt" | "order">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  reorderTasks: (startIndex: number, endIndex: number) => void;
  
  setFilters: (filters: Partial<FilterState>) => void;
  setSort: (sort: Partial<SortState>) => void;
  setViewMode: (mode: ViewMode) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      filters: {
        status: "all",
        priority: "all",
        search: "",
      },
      sort: {
        by: "createdAt",
        direction: "desc",
      },
      viewMode: "list",

      addTask: (taskData) => {
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              ...taskData,
              id: uuidv4(),
              createdAt: new Date().toISOString(),
              order: state.tasks.length,
            },
          ],
        }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      toggleTaskStatus: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status: task.status === "pending" ? "completed" : "pending",
                }
              : task
          ),
        }));
      },

      reorderTasks: (startIndex, endIndex) => {
        set((state) => {
          const result = Array.from(state.tasks);
          const [removed] = result.splice(startIndex, 1);
          result.splice(endIndex, 0, removed);
          
          // Update order property
          const reorderedTasks = result.map((task, index) => ({
            ...task,
            order: index,
          }));

          return { tasks: reorderedTasks };
        });
      },

      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }));
      },

      setSort: (newSort) => {
        set((state) => ({
          sort: { ...state.sort, ...newSort },
        }));
      },

      setViewMode: (mode) => {
        set({ viewMode: mode });
      },
    }),
    {
      name: "task-storage",
    }
  )
);
