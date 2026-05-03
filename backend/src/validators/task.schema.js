import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");

export const createTaskSchema = z.object({
  params: z.object({
    projectId: objectId
  }),
  body: z.object({
    title: z.string().trim().min(2).max(160),
    description: z.string().trim().max(4000).optional().default(""),
    assignedTo: objectId,
    dueDate: z.coerce.date(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional().default("MEDIUM")
  })
});

export const updateTaskSchema = z.object({
  params: z.object({
    taskId: objectId
  }),
  body: z.object({
    title: z.string().trim().min(2).max(160).optional(),
    description: z.string().trim().max(4000).optional(),
    assignedTo: objectId.optional(),
    dueDate: z.coerce.date().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional()
  })
});

export const listTasksSchema = z.object({
  params: z.object({
    projectId: objectId
  }),
  query: z.object({
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    assignedTo: objectId.optional(),
    search: z.string().trim().max(120).optional()
  })
});

export const taskIdSchema = z.object({
  params: z.object({
    taskId: objectId
  })
});
