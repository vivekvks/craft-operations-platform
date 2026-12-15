-- CreateEnum
CREATE TYPE "IncidentActivityType" AS ENUM ('Created', 'StatusChanged', 'TeamAssigned', 'UpdateAdded');

-- CreateTable
CREATE TABLE "incident_activities" (
    "id" TEXT NOT NULL,
    "incidentId" TEXT NOT NULL,
    "type" "IncidentActivityType" NOT NULL,
    "description" TEXT NOT NULL,
    "previousValue" TEXT,
    "newValue" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "incident_activities_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "incident_activities_incidentId_createdAt_idx" ON "incident_activities"("incidentId", "createdAt");

-- AddForeignKey
ALTER TABLE "incident_activities" ADD CONSTRAINT "incident_activities_incidentId_fkey" FOREIGN KEY ("incidentId") REFERENCES "incidents"("id") ON DELETE CASCADE ON UPDATE CASCADE;
