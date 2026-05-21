const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev")); // Logging
}

// Routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const { swaggerUi, specs } = require("./config/swagger");

// Swagger Documentation Route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// Mount Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

// Basic Route for testing
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Error Middleware (must be after routes)
app.use(errorHandler);

module.exports = app;
