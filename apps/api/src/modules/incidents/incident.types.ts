export type IncidentSeverity = "Critical" | "High" | "Medium" | "Low";

export type IncidentStatus = "Investigating" | "Monitoring" | "Resolved";

export type Incident = {
  id: string;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  service: string;
  team: string;
  created: string;
};

export type IncidentActivityType =
  | "Created"
  | "StatusChanged"
  | "TeamAssigned"
  | "UpdateAdded";

export type IncidentActivity = {
  id: string;
  type: IncidentActivityType;
  description: string;
  previousValue: string | null;
  newValue: string | null;
  createdAt: string;
};

export type IncidentDetail = Incident & {
  activities: IncidentActivity[];
};
