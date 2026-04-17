import { getAllActivities } from "../services/activities.service.js";
import db from "../db/knex.js";

export async function getActivitiesBulk(req, res, next) {
  try {
    const start = Date.now();
    console.log("[chapter-8][buggy] request started");

    const activities = await getAllActivities();

    console.log(
      "[chapter-8][buggy] rows fetched:",
      activities.length
    );

    console.log(
      "[chapter-8][buggy] time before send:",
      Date.now() - start,
      "ms"
    );

    res.json(activities);

    console.log(
      "[chapter-8][buggy] response sent in:",
      Date.now() - start,
      "ms"
    );
  } catch (err) {
    next(err);
  }
}
	
export async function getActivitiesStream(req, res, next) {
  try {
    res.setHeader("Content-Type", "application/json");

    res.write("[");
    let first = true;

    const stream = db("activities")
      .select("id", "title", "type")
      .orderBy("id")
      .stream();

    stream.on("data", row => {
      if (!first) res.write(",");
      first = false;
      res.write(JSON.stringify(row));
    });

    stream.on("end", () => {
      res.write("]");
      res.end();
    });

    stream.on("error", err => {
      next(err);
    });
  } catch (err) {
    next(err);
  }
}