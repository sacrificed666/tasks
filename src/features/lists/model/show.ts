import type { Task } from "@/features/tasks/model/task";

export const SHOW_FILTERS = ["all", "dated", "undated", "subtasks", "notes", "repeating", "tagged"] as const;

export type ShowFilter = (typeof SHOW_FILTERS)[number];

// Whether a stored value is one of the filters
export const isShowFilter = (value: unknown): value is ShowFilter =>
  typeof value === "string" && (SHOW_FILTERS as readonly string[]).includes(value);

// Whether a task is of the kind the filter shows
export const showsTask = (task: Task, filter: ShowFilter): boolean => {
  if (filter === "dated") return task.dueDate !== null;
  if (filter === "undated") return task.dueDate === null;
  if (filter === "subtasks") return task.subtasks.length > 0;
  if (filter === "notes") return task.notes.trim() !== "";
  if (filter === "repeating") return task.repeat !== null;
  if (filter === "tagged") return task.tags.length > 0;
  return true;
};
