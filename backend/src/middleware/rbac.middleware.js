import Project from "../models/Project.js";

export async function loadProjectMembership(req, res, next) {
  const projectId = req.params.projectId || req.body.projectId;
  const project = await Project.findById(projectId);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  const membership = project.members.find(
    (member) => member.user.toString() === req.user._id.toString()
  );

  if (!membership) {
    return res.status(403).json({ message: "You are not a project member" });
  }

  req.project = project;
  req.projectRole = membership.role;
  next();
}

export function requireProjectRole(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.projectRole)) {
      return res.status(403).json({ message: "Insufficient project permissions" });
    }

    next();
  };
}
