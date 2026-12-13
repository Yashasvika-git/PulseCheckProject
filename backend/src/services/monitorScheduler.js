const cron = require("node-cron");
const prisma = require("../config/db");
const { checkAPI } = require("./monitorService");

function startMonitoring() {
    console.log("Automatic API monitoring scheduler started.");

    // Run every minute
    cron.schedule("* * * * *", async () => {
        console.log("Starting scheduled API health checks...");

        try {
            const monitors = await prisma.monitoredAPI.findMany({
                where: {
                    isActive: true
                }
            });

            console.log(`Found ${monitors.length} active APIs.`);

            for (const monitor of monitors) {
                const result = await checkAPI(monitor);

                console.log(
                    `${monitor.name}: ${result.isUp ? "UP" : "DOWN"} | ${result.responseTime} ms`
                );
            }

            console.log("Scheduled health checks completed.");

        } catch (error) {
            console.error("Scheduled monitoring error:", error);
        }
    });
}

module.exports = { startMonitoring };