try { require("dotenv").config(); } catch (e) {}

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const bfhlRoutes = require("./routes/bfhl");

const app = express();
const PORT = process.env.PORT || 3000;
const EMAIL = process.env.OFFICIAL_EMAIL || "mishthi0987.be23@chitkara.edu.in";

// security and parsing
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(rateLimit({ windowMs: 60000, max: 100 }));

// routes
app.use("/", bfhlRoutes);

// if no route matched
app.use((req, res) => {
  res.status(404).json({ is_success: false, official_email: EMAIL, error: "Route not found" });
});

// catch bad json or other errors
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ is_success: false, official_email: EMAIL, error: "Invalid JSON" });
  }
  res.status(500).json({ is_success: false, official_email: EMAIL, error: "Internal server error" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
