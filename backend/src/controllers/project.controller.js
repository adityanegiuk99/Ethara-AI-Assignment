import Project from "../models/Project.js";
import Task from "../models/Task.js";
import User from "../models/User.js";

export async function createProject(req, res, next) {
  try {
    const project = await Project.create({
      ...req.body,
      createdBy: req.user._id,
      members: [{ user: req.user._id, role: "ADMIN" }]
    });

    await project.populate("members.user", "name email");
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
}

export async function getProjects(req, res, next) {
  try {
    const projects = await Project.find({ "members.user": req.user._id })
      .populate("members.user", "name email")
      .sort({ updatedAt: -1 });

    res.json(projects);
  } catch (error) {
    next(error);
  }
}

export async function getProject(req, res, next) {
  try {
    await req.project.populate("members.user", "name email");
    res.json(req.project);
  } catch (error) {
    next(error);
  }
}

export async function updateProject(req, res, next) {
  try {
    Object.assign(req.project, req.body);
    await req.project.save();
    await req.project.populate("members.user", "name email");
    res.json(req.project);
  } catch (error) {
    next(error);
  }
}

export async function deleteProject(req, res, next) {
  try {
    await Task.deleteMany({ project: req.project._id });
    await req.project.deleteOne();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

export async function addMember(req, res, next) {
  try {
    const { email, role } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const alreadyMember = req.project.members.some(
      (member) => member.user.toString() === user._id.toString()
    );

    if (alreadyMember) {
      return res.status(409).json({ message: "User is already a project member" });
    }

    req.project.members.push({ user: user._id, role });
    await req.project.save();
    await req.project.populate("members.user", "name email");

    res.status(201).json(req.project);
  } catch (error) {
    next(error);
  }
}

export async function removeMember(req, res, next) {
  try {
    const { userId } = req.params;
    const isRemovingSelf = userId === req.user._id.toString();
    const admins = req.project.members.filter((member) => member.role === "ADMIN");

    if (isRemovingSelf && admins.length === 1) {
      return res.status(400).json({ message: "Cannot remove the only project admin" });
    }

    req.project.members = req.project.members.filter(
      (member) => member.user.toString() !== userId
    );

    await Task.updateMany(
      { project: req.project._id, assignedTo: userId },
      { assignedTo: req.user._id }
    );
    await req.project.save();
    await req.project.populate("members.user", "name email");

    res.json(req.project);
  } catch (error) {
    next(error);
  }
}
