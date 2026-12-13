const express = require("express");
const monitorRoutes = require("./routes/monitorRoutes");
const cors = require("cors");
require("dotenv").config();
const { startMonitoring } = require("./services/monitorScheduler");
const app = express();
const analyticsRoutes = require("./routes/analyticsRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/monitors", monitorRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/dashboard", dashboardRoutes);
// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to PulseCheck API Monitoring Platform!"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`PulseCheck server running on port ${PORT}`);
    startMonitoring();
});