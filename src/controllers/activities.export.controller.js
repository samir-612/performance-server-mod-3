import { getAllActivities } from "../services/activities.service.js";
import db from "../db/knex.js";

export async function exportActivities(req, res, next) {
  try {
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=activities.json"
    );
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

    stream.on("error", err => next(err));
  } catch (err) {
    next(err);
  }
}