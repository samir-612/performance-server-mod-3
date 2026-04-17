import { getAllActivities } from "../services/activities.service.js";

export async function getActivitiesV1(req, res, next) {
  try {
    const activities = await getAllActivities();
    res.json(activities);
  } catch (err) {
    next(err);
  }
}