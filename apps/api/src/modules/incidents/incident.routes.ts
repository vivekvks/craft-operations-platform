import { Router } from "express";
import {
  getIncidents,
  getIncident,
  postIncident,
} from "./incident.controller.js";
import { createIncidentSchema } from "./incident.schema.js";
import { validateBody } from "../../middleware/validate.js";

const router = Router();

router.get("/", getIncidents);

router.get("/:id", getIncident);

router.post("/", validateBody(createIncidentSchema), postIncident);

export default router;
