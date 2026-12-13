const express = require("express");
const router = express.Router();

const { getDashboardSummary } = require("../services/dashboardService");

// Get overall dashboard summary
router.get("/", async (req, res) => {
    try {
        const summary = await getDashboardSummary();

        res.status(200).json(summary);

    } catch (error) {
        console.error("Dashboard summary error:", error);

        res.status(500).json({
            error: "Failed to retrieve dashboard summary"
        });
    }
});

module.exports = router;