import type { Request, Response } from "express";
import {
  getAllIncidents,
  getIncidentById,
  createIncident,
  updateIncidentStatus,
} from "./incident.service.js";

export const getIncidents = async (_req: Request, res: Response) => {
  try {
    const incidents = await getAllIncidents();

    return res.status(200).json({
      success: true,
      data: incidents,
    });
  } catch (error) {
    console.error("Failed to fetch incidents:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch incidents",
    });
  }
};

export const getIncident = async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;

    if (typeof incidentId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID",
      });
    }

    const incident = await getIncidentById(incidentId);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: incident,
    });
  } catch (error) {
    console.error("Failed to fetch incident:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch incident",
    });
  }
};

export const postIncident = async (req: Request, res: Response) => {
  try {
    const incident = await createIncident(req.body);

    return res.status(201).json({
      success: true,
      message: "Incident created successfully",
      data: incident,
    });
  } catch (error) {
    console.error("Failed to create incident:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create incident",
    });
  }
};

export const patchIncidentStatus = async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;

    if (typeof incidentId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID",
      });
    }

    const incident = await updateIncidentStatus(incidentId, req.body.status);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Incident status updated successfully",
      data: incident,
    });
  } catch (error) {
    console.error("Failed to update incident status:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update incident status",
    });
  }
};
