
const express = require("express");
const router = express.Router();

const { checkAPI } = require("../services/monitorService");
const prisma = require("../config/db");

// Register a new API to monitor
router.post("/", async (req, res) => {
    try {
        const { name, url, method } = req.body;

        if (!name || !url) {
            return res.status(400).json({
                error: "API name and URL are required"
            });
        }

        const newMonitor = await prisma.monitoredAPI.create({
            data: {
                name,
                url,
                method: method || "GET"
            }
        });

        res.status(201).json({
            message: "API registered successfully",
            monitor: newMonitor
        });

    } catch (error) {
        console.error("Error registering API:", error);

        res.status(500).json({
            error: "Failed to register API"
        });
    }
});

// Get all registered APIs
router.get("/", async (req, res) => {
    try {
        const monitors = await prisma.monitoredAPI.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        res.status(200).json(monitors);

    } catch (error) {
        console.error("Error fetching APIs:", error);

        res.status(500).json({
            error: "Failed to fetch APIs"
        });
    }
});

// Manually check the health of a registered API
router.post("/:id/check", async (req, res) => {
    try {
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

        const result = await checkAPI(monitor);

        res.status(200).json({
            message: "Health check completed",
            result
        });

    } catch (error) {
        console.error("Health check error:", error);

        res.status(500).json({
            error: "Failed to perform health check"
        });
    }
});

// Get health-check history for a monitor
router.get("/:id/logs", async (req, res) => {
    try {
        const logs = await prisma.monitoringLog.findMany({
            where: {
                apiId: req.params.id
            },
            orderBy: {
                checkedAt: "desc"
            }
        });

        res.status(200).json(logs);

    } catch (error) {
        console.error("Error fetching monitoring logs:", error);

        res.status(500).json({
            error: "Failed to fetch monitoring history"
        });
    }
});

// Pause or resume a monitor
router.patch("/:id/status", async (req, res) => {
    try {
        const { isActive } = req.body;

        if (typeof isActive !== "boolean") {
            return res.status(400).json({
                error: "isActive must be true or false"
            });
        }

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

        const updatedMonitor = await prisma.monitoredAPI.update({
            where: {
                id: req.params.id
            },
            data: {
                isActive
            }
        });

        res.status(200).json({
            message: isActive
                ? "Monitoring resumed successfully"
                : "Monitoring paused successfully",
            monitor: updatedMonitor
        });

    } catch (error) {
        console.error("Error updating monitor status:", error);

        res.status(500).json({
            error: "Failed to update monitor status"
        });
    }
});

// Delete a monitor and its associated monitoring history
router.delete("/:id", async (req, res) => {
    try {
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

        await prisma.monitoredAPI.delete({
            where: {
                id: req.params.id
            }
        });

        res.status(200).json({
            message: "Monitor and its monitoring history deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting monitor:", error);

        res.status(500).json({
            error: "Failed to delete monitor"
        });
    }
});

module.exports = router;
