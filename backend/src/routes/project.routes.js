import { Router } from "express";
import {
  addMember,
  createProject,
  deleteProject,
  getProject,
  getProjects,
  removeMember,
  updateProject
} from "../controllers/project.controller.js";
import { loadProjectMembership, requireProjectRole } from "../middleware/rbac.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  addMemberSchema,
  createProjectSchema,
  projectIdSchema,
  removeMemberSchema,
  updateProjectSchema
} from "../validators/project.schema.js";

const router = Router();

router.route("/").get(getProjects).post(validate(createProjectSchema), createProject);

router
  .route("/:projectId")
  .get(validate(projectIdSchema), loadProjectMembership, getProject)
  .patch(validate(updateProjectSchema), loadProjectMembership, requireProjectRole("ADMIN"), updateProject)
  .delete(validate(projectIdSchema), loadProjectMembership, requireProjectRole("ADMIN"), deleteProject);

router.post(
  "/:projectId/members",
  validate(addMemberSchema),
  loadProjectMembership,
  requireProjectRole("ADMIN"),
  addMember
);

router.delete(
  "/:projectId/members/:userId",
  validate(removeMemberSchema),
  loadProjectMembership,
  requireProjectRole("ADMIN"),
  removeMember
);

export default router;
