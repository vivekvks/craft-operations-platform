import type {
  Incident,
  IncidentDetail,
  IncidentStatus,
} from "./incident.types.js";
import type { CreateIncidentInput } from "./incident.schema.js";
import { prisma } from "../../lib/prisma.js";

type IncidentRecord = {
  id: string;
  title: string;
  severity: Incident["severity"];
  status: Incident["status"];
  service: string;
  team: string;
  createdAt: Date;
};

const formatRelativeTime = (date: Date): string => {
  const diffMinutes = Math.floor((Date.now() - date.getTime()) / 60000);

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);

  return `${diffDays}d ago`;
};

const mapIncident = (record: IncidentRecord): Incident => ({
  id: record.id,
  title: record.title,
  severity: record.severity,
  status: record.status,
  service: record.service,
  team: record.team,
  created: formatRelativeTime(record.createdAt),
});

export const getAllIncidents = async (): Promise<Incident[]> => {
  const incidents = await prisma.incident.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return incidents.map(mapIncident);
};

export const getIncidentById = async (id: string): Promise<Incident | null> => {
  const incident = await prisma.incident.findUnique({
    where: { id },
  });

  return incident ? mapIncident(incident) : null;
};

export const createIncident = async (
  input: CreateIncidentInput,
): Promise<Incident> => {
  const newIncident = await prisma.incident.create({
    data: {
      id: `INC-${Date.now()}`,
      ...input,
      status: "Investigating",
    },
  });

  return mapIncident(newIncident);
};

export const updateIncidentStatus = async (
  id: string,
  status: IncidentStatus,
): Promise<IncidentDetail | null> => {
  return prisma.$transaction(async (tx) => {
    const incident = await tx.incident.findUnique({
      where: { id },
    });

    if (!incident) {
      return null;
    }

    if (incident.status === status) {
      const activities = await tx.incidentActivity.findMany({
        where: { incidentId: id },
        orderBy: { createdAt: "desc" },
      });

      return {
        ...mapIncident(incident),
        activities: activities.map((activity) => ({
          id: activity.id,
          type: activity.type,
          description: activity.description,
          previousValue: activity.previousValue,
          newValue: activity.newValue,
          createdAt: activity.createdAt.toISOString(),
        })),
      };
    }

    const updatedIncident = await tx.incident.update({
      where: { id },
      data: { status },
    });

    await tx.incidentActivity.create({
      data: {
        incidentId: id,
        type: "StatusChanged",
        description: `Status changed from ${incident.status} to ${status}`,
        previousValue: incident.status,
        newValue: status,
      },
    });

    const activities = await tx.incidentActivity.findMany({
      where: { incidentId: id },
      orderBy: { createdAt: "desc" },
    });

    return {
      ...mapIncident(updatedIncident),
      activities: activities.map((activity) => ({
        id: activity.id,
        type: activity.type,
        description: activity.description,
        previousValue: activity.previousValue,
        newValue: activity.newValue,
        createdAt: activity.createdAt.toISOString(),
      })),
    };
  });
};
