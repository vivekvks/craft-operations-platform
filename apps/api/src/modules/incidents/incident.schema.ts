
import { z } from "zod";

export const createIncidentSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  severity: z.enum(["Critical", "High", "Medium", "Low"]),
  service: z.string().trim().min(1, "Service is required"),
  team: z.string().trim().min(1, "Team is required"),
});

export const updateIncidentStatusSchema = z.object({
  status: z.enum(["Investigating", "Monitoring", "Resolved"]),
});

export const assignIncidentTeamSchema = z.object({
  team: z.string().trim().min(1, "Team is required"),
});

export const createIncidentActivitySchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, "Activity description is required")
    .max(2000, "Activity description cannot exceed 2000 characters"),
});

export type CreateIncidentInput = z.infer<typeof createIncidentSchema>;
export type UpdateIncidentStatusInput = z.infer<
  typeof updateIncidentStatusSchema
>;
export type AssignIncidentTeamInput = z.infer<
  typeof assignIncidentTeamSchema
>;
export type CreateIncidentActivityInput = z.infer<
  typeof createIncidentActivitySchema
>;
