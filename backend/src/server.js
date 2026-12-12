const express = require("express");
const monitorRoutes = require("./routes/monitorRoutes");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/monitors", monitorRoutes);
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
});