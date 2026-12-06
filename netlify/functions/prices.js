
exports.handler = async function (event) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  try {
    const apiKey = process.env.DATA_GOV_KEY;

    if (!apiKey) {
      throw new Error("DATA_GOV_KEY is missing in Netlify");
    }

    const query = event.queryStringParameters || {};

    const state = query.state || "Karnataka";
    const district = query.district || "";
    const crop = query.crop || "";
    const market = query.market || "";

    // State and District are mandatory in this dataset.
    if (!district) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: "Please select a district",
          required: ["state", "district"]
        })
      };
    }

    const resourceId =
      "35985678-0d79-46b4-9ed6-6f13308a1d24";

    const params = new URLSearchParams();

    params.set("api-key", apiKey);
    params.set("format", "json");
    params.set("limit", "1000");
    params.set("offset", "0");
    params.set("filters[State]", state);
    params.set("filters[District]", district);

    const url =
      `https://api.data.gov.in/resource/${resourceId}?${params}`;

    const response = await fetch(url, {
      signal: AbortSignal.timeout(20000)
    });

    if (!response.ok) {
      throw new Error(
        `Government API returned HTTP ${response.status}`
      );
    }

    const data = await response.json();

    const records = Array.isArray(data.records)
      ? data.records
      : [];

    const clean = value =>
      String(value || "")
        .toLowerCase()
        .replace(/\s*\([^)]*\)/g, "")
        .replace(/[^a-z0-9]/g, "")
        .trim();

    const cropAliases = {
      maize: ["maize"],
      paddyrice: ["paddy", "rice"],
      turpigeonpea: ["arhar", "tur", "red gram"],
      arecanut: ["arecanut", "betelnut"],
      jowarsorghum: ["jowar", "sorghum"],
      greengram: ["green gram", "moong"],
      blackgram: ["black gram", "urd"],
      bengalgram: ["bengal gram", "chana"],
      groundnut: ["groundnut"],
      ragi: ["ragi", "finger millet"],
      tomato: ["tomato"],
      onion: ["onion"],
      cotton: ["cotton"],
      chilli: ["chilli", "chilly"]
    };

    const cropName = clean(crop);

    const aliases = cropAliases[cropName] || [cropName];

    let selected = records.filter(record => {
      const commodity = clean(record.Commodity);
      const marketName = clean(record.Market);

      const cropMatches =
        !cropName ||
        aliases.some(alias =>
          commodity.includes(clean(alias))
        );

      const marketMatches =
        !market ||
        marketName.includes(clean(market));

      return cropMatches && marketMatches;
    });

    // Sort newest arrival date first (DD/MM/YYYY).
    const parseDate = value => {
      const parts = String(value || "").split("/");
      if (parts.length !== 3) return 0;

      return new Date(
        Number(parts[2]),
        Number(parts[1]) - 1,
        Number(parts[0])
      ).getTime();
    };

    selected.sort((a, b) =>
      parseDate(b.Arrival_Date) - parseDate(a.Arrival_Date)
    );

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        records: selected,
        total: selected.length,
        api_total: data.total || 0,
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
