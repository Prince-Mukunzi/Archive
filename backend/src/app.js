require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const express = require("express");
const cors = require("cors");

// Import route modules
const authRoutes = require("./routes/auth.routes");
const fileRoutes = require("./routes/file.routes");

const app = express();
const PORT = process.env.PORT || 9000;

// ──────────────────────── Global Middleware ──────────────────────────
app.use(express.json());
app.use(cors());

// ──────────────────────── Route Groups ──────────────────────────────
app.use("/auth", authRoutes); // POST /auth/register, POST /auth/login
app.use("/files", fileRoutes); // GET/POST/DELETE /files (protected)

// ──────────────────────── Start Server ──────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
