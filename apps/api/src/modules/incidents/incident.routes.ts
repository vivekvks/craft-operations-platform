import { Router } from "express";
import {
  getIncidents,
  getIncident,
  postIncident,
  patchIncidentStatus,
} from "./incident.controller.js";
import {
  createIncidentSchema,
  updateIncidentStatusSchema,
} from "./incident.schema.js";
import { validateBody } from "../../middleware/validate.js";

const router = Router();

router.get("/", getIncidents);

router.get("/:id", getIncident);

router.post("/", validateBody(createIncidentSchema), postIncident);

router.patch(
  "/:id/status",
  validateBody(updateIncidentStatusSchema),
  patchIncidentStatus,
);

export default router;
