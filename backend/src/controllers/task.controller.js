import Project from "../models/Project.js";
import Task from "../models/Task.js";

function taskPopulate(query) {
  return query.populate("assignedTo", "name email").populate("createdBy", "name email");
}

function isProjectMember(project, userId) {
  return project.members.some((member) => member.user.toString() === userId.toString());
}

export async function createTask(req, res, next) {
  try {
    if (!isProjectMember(req.project, req.body.assignedTo)) {
      return res.status(400).json({ message: "Assignee must be a project member" });
    }

    const task = await Task.create({
      ...req.body,
      project: req.project._id,
      createdBy: req.user._id
    });

    await task.populate("assignedTo", "name email");
    await task.populate("createdBy", "name email");
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

export async function getProjectTasks(req, res, next) {
  try {
    const { status, priority, assignedTo, search } = req.query;
    const filter = { project: req.project._id };

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (assignedTo) filter.assignedTo = assignedTo;
    if (search) filter.$text = { $search: search };

    const tasks = await taskPopulate(Task.find(filter)).sort({ dueDate: 1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

export async function getMyTasks(req, res, next) {
  try {
    const projects = await Project.find({ "members.user": req.user._id }).select("_id");
    const projectIds = projects.map((project) => project._id);

    const tasks = await taskPopulate(
      Task.find({ project: { $in: projectIds }, assignedTo: req.user._id })
    ).sort({ dueDate: 1 });

    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

export async function updateTask(req, res, next) {
  try {
    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const project = await Project.findById(task.project);
    const membership = project?.members.find(
      (member) => member.user.toString() === req.user._id.toString()
    );

    if (!membership) {
      return res.status(403).json({ message: "You are not a project member" });
    }

    const isAdmin = membership.role === "ADMIN";
    const isAssignee = task.assignedTo.toString() === req.user._id.toString();

    if (!isAdmin && !isAssignee) {
      return res.status(403).json({ message: "You can only update your assigned tasks" });
    }

    if (!isAdmin) {
      const allowedFields = ["status"];
      const hasForbiddenField = Object.keys(req.body).some((field) => !allowedFields.includes(field));

      if (hasForbiddenField) {
        return res.status(403).json({ message: "Members can only update task status" });
      }
    }

    if (req.body.assignedTo && !isProjectMember(project, req.body.assignedTo)) {
      return res.status(400).json({ message: "Assignee must be a project member" });
    }

    Object.assign(task, req.body);
    await task.save();
    await task.populate("assignedTo", "name email");
    await task.populate("createdBy", "name email");

    res.json(task);
  } catch (error) {
    next(error);
  }
}

export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const project = await Project.findById(task.project);
    const membership = project?.members.find(
      (member) => member.user.toString() === req.user._id.toString()
    );

    if (membership?.role !== "ADMIN") {
      return res.status(403).json({ message: "Only project admins can delete tasks" });
    }

    await task.deleteOne();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
