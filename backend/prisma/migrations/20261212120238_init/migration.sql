-- CreateTable
CREATE TABLE "MonitoredAPI" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "method" TEXT NOT NULL DEFAULT 'GET',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "MonitoringLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "responseTime" INTEGER,
    "statusCode" INTEGER,
    "isUp" BOOLEAN NOT NULL,
    "error" TEXT,
    "checkedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "apiId" TEXT NOT NULL,
    CONSTRAINT "MonitoringLog_apiId_fkey" FOREIGN KEY ("apiId") REFERENCES "MonitoredAPI" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
