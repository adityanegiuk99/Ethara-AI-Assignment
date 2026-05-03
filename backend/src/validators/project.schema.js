import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");

export const createProjectSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().max(2000).optional().default("")
  })
});

export const updateProjectSchema = z.object({
  params: z.object({
    projectId: objectId
  }),
  body: z.object({
    name: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().max(2000).optional()
  })
});

export const projectIdSchema = z.object({
  params: z.object({
    projectId: objectId
  })
});

export const addMemberSchema = z.object({
  params: z.object({
    projectId: objectId
  }),
  body: z.object({
    email: z.string().trim().email().toLowerCase(),
    role: z.enum(["ADMIN", "MEMBER"]).optional().default("MEMBER")
  })
});

export const removeMemberSchema = z.object({
  params: z.object({
    projectId: objectId,
    userId: objectId
  })
});
