
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    status: "online",
    project: "KrishiMitra API",
    message: "Backend is running"
  });
});

app.get("/prices", async (req, res) => {
  try {
    const apiKey = process.env.DATA_GOV_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "DATA_GOV_KEY is missing"
      });
    }

    const district = req.query.district || "Bengaluru";
    const state = req.query.state || "Karnataka";

    const resourceId =
      "35985678-0d79-46b4-9ed6-6f13308a1d24";

    const params = new URLSearchParams({
      "api-key": apiKey,
      format: "json",
      limit: "1000",
      offset: "0",
      "filters[State]": state,
      "filters[District]": district
    });

    const response = await fetch(
      `https://api.data.gov.in/resource/${resourceId}?${params}`,
      { signal: AbortSignal.timeout(20000) }
    );

    if (!response.ok) {
      throw new Error(`Government API HTTP ${response.status}`);
    }

    const data = await response.json();

    res.json({
      records: data.records || [],
      total: data.total || 0,
      state,
      district,
      source: "data.gov.in"
    });
  } catch (error) {
    console.error("Prices API error:", error);

    res.status(502).json({
      error: "Unable to retrieve market prices",
      details: error.message
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`KrishiMitra API running on port ${PORT}`);
});
