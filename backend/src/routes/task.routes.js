import { Router } from "express";
import {
  createTask,
  deleteTask,
  getMyTasks,
  getProjectTasks,
  updateTask
} from "../controllers/task.controller.js";
import { loadProjectMembership, requireProjectRole } from "../middleware/rbac.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createTaskSchema,
  listTasksSchema,
  taskIdSchema,
  updateTaskSchema
} from "../validators/task.schema.js";

const router = Router();

router.get("/my-tasks", getMyTasks);

router
  .route("/projects/:projectId/tasks")
  .get(validate(listTasksSchema), loadProjectMembership, getProjectTasks)
  .post(validate(createTaskSchema), loadProjectMembership, requireProjectRole("ADMIN"), createTask);

router
  .route("/:taskId")
  .patch(validate(updateTaskSchema), updateTask)
  .delete(validate(taskIdSchema), deleteTask);

export default router;
