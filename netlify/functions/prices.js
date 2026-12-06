
exports.handler = async function (event) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  try {
    const apiKey = process.env.DATA_GOV_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: "DATA_GOV_KEY is not configured in Netlify"
        })
      };
    }

    const params = new URLSearchParams();
    params.set("api-key", apiKey);
    params.set("format", "json");
    params.set("limit", "1000");

    const state = event.queryStringParameters?.state || "Karnataka";
    const district = event.queryStringParameters?.district || "";
    const crop = event.queryStringParameters?.crop || "";

    params.set("filters[state]", state);

    const url =
      "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?" +
      params.toString();

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Government data API returned HTTP " + response.status);
    }

    const data = await response.json();
    const records = Array.isArray(data.records) ? data.records : [];

    const clean = value =>
      String(value || "")
        .toLowerCase()
        .replace(/\s*\([^)]*\)/g, "")
        .trim();

    const cropName = clean(crop);

    const cropAliases = {
      "maize": ["maize"],
      "paddy/rice": ["paddy", "rice"],
      "tur/pigeon pea": ["arhar", "tur", "red gram"],
      "arecanut": ["arecanut", "betelnut"],
      "jowar/sorghum": ["jowar", "sorghum"],
      "green gram": ["green gram", "moong"],
      "black gram": ["black gram", "urd"],
      "bengal gram": ["bengal gram", "gram", "chana"],
      "groundnut": ["groundnut"],
      "ragi": ["ragi", "finger millet"],
      "tomato": ["tomato"],
      "onion": ["onion"],
      "cotton": ["cotton"],
      "chilli": ["chilli", "chilly"]
    };

    const aliases = cropAliases[cropName] || [cropName];

    const cropRecords = records.filter(record => {
      const commodity = clean(record.commodity);
      return aliases.some(alias => commodity.includes(alias));
    });

    let selected = cropRecords;
    let scope = "exact";

    if (district) {
      const districtRecords = cropRecords.filter(record =>
        clean(record.district) === clean(district)
      );

      if (districtRecords.length) {
        selected = districtRecords;
      } else {
        scope = "state-fallback";
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        records: selected,
        scope,
        source: "data.gov.in",
        date: new Date().toISOString()
      })
    };

  } catch (error) {
    console.error("Prices function error:", error);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Unable to retrieve market prices",
        details: error.message
      })
    };
  }
};

