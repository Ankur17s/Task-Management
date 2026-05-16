export type Priority = "low" | "medium" | "high";
export type Status = "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate?: string;
  status: Status;
  createdAt: string;
  order: number;
}

export interface FilterState {
  status: "all" | Status;
  priority: "all" | Priority;
  search: string;
}

export interface SortState {
  by: "dueDate" | "priority" | "createdAt";
  direction: "asc" | "desc";
}

export type ViewMode = "list" | "card";
