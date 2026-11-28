const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "OpsPilot Backend",
    timestamp: new Date().toISOString(),
  });
});

// Dashboard statistics
app.get("/api/stats", (req, res) => {
  res.json({
    activeProjects: 4,
    successfulDeployments: 128,
    failedDeployments: 3,
    uptime: "99.9%",
  });
});

// Projects
app.get("/api/projects", (req, res) => {
  res.json([
    { id: 1, name: "Frontend Application", status: "Running" },
    { id: 2, name: "Backend API", status: "Running" },
    { id: 3, name: "Monitoring Stack", status: "Healthy" },
    { id: 4, name: "Infrastructure", status: "Active" },
  ]);
});

// Incidents (in-memory demo data)
let incidents = [
  {
    id: 1,
    title: "High CPU Usage",
    severity: "High",
    status: "Investigating",
  },
  {
    id: 2,
    title: "Deployment Delay",
    severity: "Medium",
    status: "Resolved",
  },
];

// Get incidents
app.get("/api/incidents", (req, res) => {
  res.json(incidents);
});

// Create incident
app.post("/api/incidents", (req, res) => {
  const { title, severity } = req.body;

  if (!title || !severity) {
    return res.status(400).json({
      error: "Title and severity are required",
    });
  }

  const incident = {
    id: Date.now(),
    title,
    severity,
    status: "Open",
  };

  incidents.push(incident);

  res.status(201).json(incident);
});

// Start server
app.listen(PORT, () => {
  console.log(`OpsPilot Backend running on http://localhost:${PORT}`);
});