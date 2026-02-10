const express = require("express");
const router = express.Router();
const { fibonacci, filterPrimes, lcm, hcf } = require("../utils/math");
const { validateRequest } = require("../utils/validate");
const { askAI } = require("../services/ai");

const EMAIL = process.env.OFFICIAL_EMAIL || "mishthi0987.be23@chitkara.edu.in";

// handles the main post request
router.post("/bfhl", async (req, res) => {
  try {
    let check = validateRequest(req.body);
    if (!check.valid) {
      return res.status(400).json({ is_success: false, official_email: EMAIL, error: check.error });
    }

    let { key, value } = check;
    let result;

    if (key === "fibonacci") result = fibonacci(value);
    else if (key === "prime") result = filterPrimes(value);
    else if (key === "lcm") result = lcm(value);
    else if (key === "hcf") result = hcf(value);
    else if (key === "AI") result = await askAI(value);

    return res.status(200).json({ is_success: true, official_email: EMAIL, data: result });
  } catch (err) {
    console.error(err.message);
    let status = err.message === "AI service unavailable" ? 503 : 500;
    return res.status(status).json({ is_success: false, official_email: EMAIL, error: err.message });
  }
});

// health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({ is_success: true, official_email: EMAIL });
});

module.exports = router;
