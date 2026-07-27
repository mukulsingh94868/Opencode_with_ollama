import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be 200 characters or less"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(1000, "Description must be 1000 characters or less"),
  status: z.enum(["todo", "in-progress", "review", "done"], {
    message: "Status must be one of: todo, in-progress, review, done",
  }),
  priority: z.enum(["low", "medium", "high", "critical"], {
    message: "Priority must be one of: low, medium, high, critical",
  }),
  assignee: z
    .string()
    .min(1, "Assignee is required")
    .max(100, "Assignee must be 100 characters or less"),
  dueDate: z
    .string()
    .min(1, "Due date is required")
    .refine((val) => !isNaN(Date.parse(val)), "Due date must be a valid date"),
  tags: z
    .array(z.string().min(1).max(50))
    .max(5, "Maximum 5 tags allowed")
    .optional()
    .default([]),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
