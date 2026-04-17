import { Router } from "express";
import { getActivitiesV1 } from "../controllers/activities.v1.controller.js";
import { getActivitiesV2 } from "../controllers/activities.v2.controller.js";
import {
  getActivities,
  getActivity
} from "../controllers/activities.controller.js";
import { exportActivities } from "../controllers/activities.export.controller.js";
import { getActivitiesBulk } from "../controllers/activities.stream.controller.js";
import { getActivitiesStream } from "../controllers/activities.stream.controller.js";
import {
  getActivitiesWithRetryBug,
  getActivitiesWithRetryFixed
} from "../controllers/activities.retry.controller.js";
import {
  getActivitiesUncompressed,
  getActivitiesCompressedBuggy,
  getActivitiesCompressedFixed,
} from "../controllers/activities.compression.controller.js";

const router = Router();

// Versioned APIs (explicit)
router.get("/v1", getActivitiesV1);
router.get("/v2", getActivitiesV2);

router.get("/compression-test", getActivitiesUncompressed);
router.get("/compression-buggy", getActivitiesCompressedBuggy);
router.get("/compression-fixed", getActivitiesCompressedFixed);

// Retry endpoints
router.get("/retry-buggy", getActivitiesWithRetryBug);
router.get("/retry-fixed", getActivitiesWithRetryFixed);

// Comparison endpoints
router.get("/bulk", getActivitiesBulk);
router.get("/stream", getActivitiesStream);

// Export endpoint
router.get("/export", exportActivities);

// GET /api/activities?page=1&limit=20&type=...
router.get("/", getActivities);

// GET /api/activities/:id
router.get("/:id", getActivity);

export default router;