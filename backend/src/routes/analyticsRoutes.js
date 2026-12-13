const express = require("express");
const router = express.Router();

const prisma = require("../config/db");
const { getMonitorAnalytics } = require("../services/analyticsService");

// Get analytics for a specific monitored API
router.get("/:id", async (req, res) => {
    try {
        // Check whether the monitor exists
        const monitor = await prisma.monitoredAPI.findUnique({
            where: {
                id: req.params.id
            }
        });

        if (!monitor) {
            return res.status(404).json({
                error: "Monitor not found"
            });
        }

        // Calculate analytics
        const analytics = await getMonitorAnalytics(req.params.id);

        res.status(200).json({
            monitor: {
                id: monitor.id,
                name: monitor.name,
                url: monitor.url
            },
            analytics
        });

    } catch (error) {
        console.error("Analytics error:", error);

        res.status(500).json({
            error: "Failed to retrieve analytics"
        });
    }
});

module.exports = router;