import { getAllActivities } from "../services/activities.service.js";

export async function getActivitiesV2(req, res, next) {
  try {
    const activities = await getAllActivities();

    res.json({
      data: activities,
      meta: {
        count: activities.length
      }
    });
  } catch (err) {
    next(err);
  }
}