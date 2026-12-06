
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
          error: "DATA_GOV_KEY is missing in Netlify environment variables"
        })
      };
    }

    const query = event.queryStringParameters || {};

    const state = query.state || "Karnataka";
    const district = query.district || "";
    const crop = query.crop || "";
    const market = query.market || "";

    const params = new URLSearchParams();
    params.set("api-key", apiKey);
    params.set("format", "json");
    params.set("limit", "1000");
    params.set("offset", "0");
    params.set("filters[State]", state);

    const resourceId =
      "35985678-0d79-46b4-9ed6-6f13308a1d24";

    const url =
      `https://api.data.gov.in/resource/${resourceId}?${params.toString()}`;

    const response = await fetch(url, {
      signal: AbortSignal.timeout(20000)
    });

    if (!response.ok) {
      const errorText = await response.text();

      throw new Error(
        `Government API returned HTTP ${response.status}: ${errorText.slice(0, 300)}`
      );
    }

    const data = await response.json();

    const records = Array.isArray(data.records)
      ? data.records
      : [];

    const getField = (record, name) => {
      const key = Object.keys(record).find(
        item => item.toLowerCase() === name.toLowerCase()
      );

      return key ? record[key] : "";
    };

    const clean = value =>
      String(value || "")
        .toLowerCase()
        .replace(/\s*\([^)]*\)/g, "")
        .replace(/[^a-z0-9]/g, "")
        .trim();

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

    const cropName = clean(crop);

    const aliases = cropAliases[cropName] || [cropName];

    let selected = records.filter(record => {
      const commodity = clean(getField(record, "Commodity"));

      const cropMatches =
        !cropName ||
        aliases.some(alias => commodity.includes(clean(alias)));

      const districtMatches =
        !district ||
        clean(getField(record, "District")) === clean(district);

      const marketMatches =
        !market ||
        clean(getField(record, "Market")) === clean(market);

      return cropMatches && districtMatches && marketMatches;
    });

    selected.sort((a, b) => {
      const dateA = getField(a, "Arrival_Date");
      const dateB = getField(b, "Arrival_Date");

      return dateB.localeCompare(dateA);
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        records: selected,
        total: selected.length,
        state,
        district,
        crop,
        market,
        source: "data.gov.in",
        resource_id: resourceId,
        fetched_at: new Date().toISOString()
      })
    };

  } catch (error) {
    console.error("Prices function error:", error);

    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({
        error: "Unable to retrieve market prices",
        details: error.cause?.message || error.message
      })
    };
  }
};
