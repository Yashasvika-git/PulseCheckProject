const express = require("express");
const router = express.Router();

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

module.exports = router;