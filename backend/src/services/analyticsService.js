const prisma = require("../config/db");

async function getMonitorAnalytics(monitorId) {
    // Get all health-check records for this API
    const logs = await prisma.monitoringLog.findMany({
        where: {
            apiId: monitorId
        }
    });

    const totalChecks = logs.length;

    // Count successful checks
    const successfulChecks = logs.filter(
        (log) => log.isUp
    ).length;

    // Count failed checks
    const failedChecks = totalChecks - successfulChecks;

    // Calculate uptime percentage
    const uptimePercentage = totalChecks > 0
        ? (successfulChecks / totalChecks) * 100
        : 0;

    // Calculate average response time
    const responseTimes = logs
        .filter((log) => log.responseTime !== null)
        .map((log) => log.responseTime);

    const averageResponseTime = responseTimes.length > 0
        ? responseTimes.reduce((sum, time) => sum + time, 0) /
          responseTimes.length
        : 0;

    return {
        totalChecks,
        successfulChecks,
        failedChecks,
        uptimePercentage: Number(uptimePercentage.toFixed(2)),
        averageResponseTime: Number(averageResponseTime.toFixed(2))
    };
}

module.exports = { getMonitorAnalytics };