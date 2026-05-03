import Project from "../models/Project.js";
import Task from "../models/Task.js";

export async function getDashboardSummary(req, res, next) {
  try {
    const projects = await Project.find({ "members.user": req.user._id }).select("_id");
    const projectIds = projects.map((project) => project._id);
    const baseMatch = { project: { $in: projectIds } };

    const [totalTasks, byStatus, tasksPerUser, overdueTasks] = await Promise.all([
      Task.countDocuments(baseMatch),
      Task.aggregate([
        { $match: baseMatch },
        { $group: { _id: "$status", count: { $sum: 1 } } }
      ]),
      Task.aggregate([
        { $match: baseMatch },
        { $group: { _id: "$assignedTo", count: { $sum: 1 } } },
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user"
          }
        },
        { $unwind: "$user" },
        { $project: { _id: 0, userId: "$user._id", name: "$user.name", email: "$user.email", count: 1 } }
      ]),
      Task.countDocuments({
        ...baseMatch,
        dueDate: { $lt: new Date() },
        status: { $ne: "DONE" }
      })
    ]);

    res.json({
      totalTasks,
      byStatus: {
        TODO: byStatus.find((item) => item._id === "TODO")?.count || 0,
        IN_PROGRESS: byStatus.find((item) => item._id === "IN_PROGRESS")?.count || 0,
        DONE: byStatus.find((item) => item._id === "DONE")?.count || 0
      },
      tasksPerUser,
      overdueTasks
    });
  } catch (error) {
    next(error);
  }
}
