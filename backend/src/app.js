const express = require("express");
const cors = require("cors");
const ticketRoutes = require("./routes/tickets");

const app = express();

const corsOrigin = process.env.CORS_ORIGIN;
app.use(
  cors({
    origin: corsOrigin || "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/tickets", ticketRoutes);

// Centralized error handler
app.use((err, _req, res, _next) => {
  if (process.env.NODE_ENV !== "production") console.error(err);

  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return res.status(400).json({ error: "Validation failed", details });
  }

  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
