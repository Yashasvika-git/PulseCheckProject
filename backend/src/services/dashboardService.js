const prisma = require("../config/db");

async function getDashboardSummary() {
    // Fetch active APIs and their latest health-check record
    const monitors = await prisma.monitoredAPI.findMany({
        where: {
            isActive: true
        },
        include: {
            logs: {
                orderBy: {
                    checkedAt: "desc"
                },
                take: 1
            }
        }
    });

    const totalAPIs = monitors.length;

    let healthyAPIs = 0;
    let failedAPIs = 0;
    let notCheckedAPIs = 0;

    const responseTimes = [];

    for (const monitor of monitors) {
        const latestLog = monitor.logs[0];

        if (!latestLog) {
            notCheckedAPIs++;
            continue;
        }

        if (latestLog.isUp) {
            healthyAPIs++;
        } else {
            failedAPIs++;
        }

        if (latestLog.responseTime !== null) {
            responseTimes.push(latestLog.responseTime);
        }
    }

    const averageResponseTime = responseTimes.length > 0
        ? responseTimes.reduce((sum, time) => sum + time, 0) /
          responseTimes.length
        : 0;

    return {
        totalAPIs,
        healthyAPIs,
        failedAPIs,
        notCheckedAPIs,
        averageResponseTime: Number(averageResponseTime.toFixed(2))
    };
}

module.exports = { getDashboardSummary };