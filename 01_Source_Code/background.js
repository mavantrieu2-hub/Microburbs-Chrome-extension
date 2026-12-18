// background.js - Service worker: all Microburbs API calls (summary, nearby, investment, comparables, risks)
const API_BASE = "https://api-ht.microburbs.com.au/v1";

// API_KEY comes from config.js (local only, git-ignored); config.example.js holds a placeholder.
try {
  importScripts("config.js");
} catch (e) {
  console.warn("config.js not found, falling back to config.example.js:", e.message);
  importScripts("config.example.js");
}

// ==========================================
// ADDRESS MATCHING
// Accept a geocode candidate only if it is the same address as the one searched.
// Compares address text only: unit, street number, street name, suburb and state.
// ==========================================
// Street-type and direction abbreviations, expanded before comparing.
const STREET_ABBR = {
  ST: "STREET", STR: "STREET", RD: "ROAD", AVE: "AVENUE", AV: "AVENUE", DR: "DRIVE",
  LN: "LANE", PL: "PLACE", CT: "COURT", CRES: "CRESCENT", CR: "CRESCENT",
  BLVD: "BOULEVARD", PDE: "PARADE", HWY: "HIGHWAY", TCE: "TERRACE", CL: "CLOSE",
  CCT: "CIRCUIT", SQ: "SQUARE", ESP: "ESPLANADE", GR: "GROVE", WY: "WAY",
  PWY: "PARKWAY", HTS: "HEIGHTS", MT: "MOUNT", NTH: "NORTH", STH: "SOUTH"
};

// Splits an address into { unit, number, state, rest }, where rest is street name + suburb.
// Returns null for formats that cannot be parsed safely.
function parseAddress(raw) {
  let s = String(raw || "").toUpperCase()
    .replace(/[’'.]/g, "")
    .replace(/&/g, " AND ")
    .replace(/[,;]/g, " ")
    .replace(/\s*\/\s*/g, "/")
    .replace(/\s*-\s*/g, "-")
    .replace(/\s+/g, " ")
    .trim();

  // Drop "Australia", the trailing postcode and the trailing state (the state is compared separately).
  s = s.replace(/\s*\bAUSTRALIA$/, "").replace(/\s*\b\d{4}$/, "");
  const st = s.match(/\s(NSW|VIC|QLD|WA|SA|TAS|ACT|NT)$/);
  const state = st ? st[1] : "";
  if (st) s = s.slice(0, st.index);

  const UNIT_WORD = "(?:(?:UNIT|APT|APARTMENT|FLAT|SUITE|SHOP)\\s*|U(?=\\d))";
  let unit = "", number = "", rest = "", m;
  if ((m = s.match(new RegExp("^" + UNIT_WORD + "?(\\d+[A-Z]?)/(\\d+[A-Z]?(?:-\\d+[A-Z]?)?)\\s+(.+)$")))) {
    [, unit, number, rest] = m;                       // 3/8 Sam Sing St  |  Unit 3/8 ...
  } else if ((m = s.match(new RegExp("^" + UNIT_WORD + "(\\w+)\\s+(\\d+[A-Z]?(?:-\\d+[A-Z]?)?)\\s+(.+)$")))) {
    [, unit, number, rest] = m;                       // Unit 3, 8 Sam Sing St
  } else if ((m = s.match(/^(\d+[A-Z]?(?:-\d+[A-Z]?)?)\s+(.+)$/))) {
    [, number, rest] = m;                             // 8 Sam Sing St
  } else {
    return null;                                      // unrecognised format (Lot, Level, ...): do not guess
  }

  const words = rest.split(" ").filter(Boolean).map(w => STREET_ABBR[w] || w);
  return { unit, number, state, rest: words.join(" ") };
}

// True if the candidate is the same address as the input.
function addressMatches(inputRaw, candidateRaw) {
  const a = parseAddress(inputRaw);
  const b = parseAddress(candidateRaw);
  if (!a || !b) return false;
  if (a.unit !== b.unit) return false;                 // unit must match exactly: a house never matches a unit
  if (a.number !== b.number) return false;             // street number must match exactly (8, 8A and 80 differ)
  if (a.state && b.state && a.state !== b.state) return false;
  // Input with a suburb: street and suburb must be equal.
  // Input without a suburb: the candidate may continue with its own suburb.
  return b.rest === a.rest || b.rest.startsWith(a.rest + " ");
}

// Text fields of a geocode candidate that may hold its address.
function candidateTexts(c) {
  return [c.display_name, c.name, c.abbr, c.address, c.full_address]
    .filter(v => typeof v === "string" && v.trim());
}

// Returns { status, candidate?, hits? }. status is MATCH when exactly one distinct GNAF ID matches,
// AMBIGUOUS when several do, and NO_MATCH otherwise.
function pickMatchingCandidate(inputAddress, candidates) {
  const hits = candidates.filter(c => {
    const ok = candidateTexts(c).some(t => addressMatches(inputAddress, t));
    console.log(ok ? "   ✅ match:" : "   ✖ no match:", candidateTexts(c)[0] || c);
    return ok;
  });
  const ids = new Set(hits.map(c => c.id || c.gnaf_id).filter(Boolean));
  if (ids.size === 1) return { status: "MATCH", candidate: hits[0] };
  if (ids.size > 1) return { status: "AMBIGUOUS", hits };
  return { status: "NO_MATCH" };
}

// ==========================================
// 1. MESSAGE ROUTER
// ==========================================
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log("📩 [background.js] Received action:", request.action);

  // Wraps a handler so sync and async errors are both caught and content.js always gets a response.
  const safeSend = (fn) => {
    Promise.resolve()
      .then(fn)
      .then(sendResponse)
      .catch((err) => {
        console.error("💥 Uncaught error in background router:", err);
        sendResponse({
          error: true,
          step: "BACKGROUND_CRASH",
          message: err.message || "Unknown error in the background service"
        });
      });
  };

  if (request.action === "FETCH_PROPERTY_SUMMARY") {
    safeSend(() => handleFetchPropertySummary(request.address));
    return true; 
  }

  if (request.action === "FETCH_PROPERTY_BY_GNAF") {
    safeSend(() => handleFetchByGnafDirectly(request.gnafId));
    return true;
  }

  if (request.action === "FETCH_NEARBY") {
    safeSend(() => handleFetchNearby(request.gnafId));
    return true;
  }

  if (request.action === "FETCH_NEGATIVE_GEARING") {
    safeSend(() => handleFetchNegativeGearing(request.gnafId));
    return true;
  }

  if (request.action === "FETCH_CMA") {
    safeSend(() => handleFetchCma(request.gnafId));
    return true;
  }

  if (request.action === "FETCH_RENT_LATEST") {
    safeSend(() => handleFetchRentLatest(request.gnafId));
    return true;
  }

  if (request.action === "FETCH_RISKS") {
    safeSend(() => handleFetchRisks(request.gnafId));
    return true;
  }
});

// ==========================================
// 2. MAIN FLOW: GEOCODE -> AVM -> BASICS
// ==========================================
async function handleFetchPropertySummary(rawAddress) {
  console.group("🚀 [Microburbs Real-API Debug]");
  console.log("📌 STEP 1: Raw address received from the page:", rawAddress);

  const headers = { "Authorization": `Bearer ${API_KEY}` };
  let gnafId = null;
  let matchedAddress = "";
  
  // STEP 1: Geocode the address to a GNAF ID
  try {
    const geoUrl = `${API_BASE}/geocode/address?address=${encodeURIComponent(rawAddress)}`;
    console.log("🌐 STEP 1: Sending geocode request ->", geoUrl);

    const geoRes = await fetch(geoUrl, { headers });
    console.log("📡 STEP 1 status code:", geoRes.status, geoRes.statusText);

    if (!geoRes.ok) {
      const errText = await geoRes.text();
      console.error("❌ STEP 1 HTTP error:", geoRes.status, errText);
      console.groupEnd();
      return {
        error: true,
        step: "GEOCODE_API_FAIL",
        status: geoRes.status,
        message: `Geocode error (${geoRes.status}): ${errText || 'Invalid API key'}`
      };
    }

    const geoData = await geoRes.json();
    console.log("📦 STEP 1 response payload:", geoData);

    const properties = geoData.data || (Array.isArray(geoData) ? geoData : []);

    if (!properties || properties.length === 0) {
      console.warn("⚠️ STEP 1: Geocode returned no candidates!");
      console.groupEnd();
      return {
        error: true,
        step: "GEOCODE_NO_MATCH",
        message: `No matching address found for: "${rawAddress}"`
      };
    }

    // Accept only a candidate that is the same address as the one searched.
    console.log(`🔎 STEP 1b: Comparing ${properties.length} candidate(s) with "${rawAddress}"`);
    const pick = pickMatchingCandidate(rawAddress, properties);

    if (pick.status === "NO_MATCH") {
      console.warn("⚠️ STEP 1b: No candidate matches the searched address.");
      console.groupEnd();
      return {
        error: true,
        step: "GEOCODE_NO_MATCH",
        message: `No exact match for "${rawAddress}". Microburbs returned ${properties.length} similar address(es), but none is the same address. Check the address or type it in the extension popup.`
      };
    }

    if (pick.status === "AMBIGUOUS") {
      console.warn("⚠️ STEP 1b: Several candidates match; not picking one.");
      console.groupEnd();
      return {
        error: true,
        step: "GEOCODE_AMBIGUOUS",
        message: `More than one address matches "${rawAddress}". Add the suburb or unit number and try again.`
      };
    }

    const matched = pick.candidate;
    gnafId = matched.id || matched.gnaf_id;
    matchedAddress = matched.display_name || matched.name || matched.abbr || rawAddress;

    if (!gnafId) {
      console.warn("⚠️ STEP 1: Address matched but no GNAF ID could be extracted!");
      console.groupEnd();
      return {
        error: true,
        step: "GEOCODE_NO_ID",
        message: `The address "${matchedAddress}" has no valid GNAF ID.`
      };
    }

    console.log("✅ STEP 1 succeeded -> GNAF ID:", gnafId);

  } catch (err) {
    console.error("💥 STEP 1 network/script error:", err);
    console.groupEnd();
    return { error: true, step: "GEOCODE_NETWORK_ERROR", message: `Geocode connection error: ${err.message}` };
  }

  // STEP 2A: Valuation (AVM)
  let resAvm = {};
  try {
    const avmUrl = `${API_BASE}/properties/${gnafId}/valuation/avm`;
    console.log("🌐 STEP 2A: Calling AVM API ->", avmUrl);

    const avmRes = await fetch(avmUrl, { headers });
    console.log("📡 STEP 2A status code:", avmRes.status, avmRes.statusText);

    if (avmRes.ok) {
      const avmData = await avmRes.json();
      resAvm = avmData.data || avmData || {};
    } else {
      const errText = await avmRes.text();
      console.warn("⚠️ STEP 2A: AVM returned no data:", avmRes.status, errText);
    }
  } catch (err) {
    console.error("💥 STEP 2A AVM network error:", err);
  }

  // STEP 2B: Property basics
  let resBasics = {};
  try {
    const basicsUrl = `${API_BASE}/properties/${gnafId}/basics/all`;
    console.log("🌐 STEP 2B: Calling Basics API ->", basicsUrl);

    const basicsRes = await fetch(basicsUrl, { headers });
    console.log("📡 STEP 2B Basics status code:", basicsRes.status);

    if (basicsRes.ok) {
      const basicsData = await basicsRes.json();
      resBasics = basicsData.data || basicsData || {};
    } else {
      const errText = await basicsRes.text();
      console.warn("⚠️ STEP 2B: Basics returned no data:", basicsRes.status, errText);
    }
  } catch (err) {
    console.error("💥 STEP 2B Basics network error:", err);
  }

  // STEP 3: Assemble the result
  const predicted = resAvm.predicted_price;
  const predictedLow = resAvm.predicted_price_low;
  const predictedHigh = resAvm.predicted_price_high;
  const predictedEstDate = resAvm.prediction_date;
  const confidenceScore = resAvm.confidence_score;

  const bedCount = resBasics.bed_count;
  const bathCount = resBasics.bath_count;
  const parkingCount = resBasics.parking_count;
  const dwellingType = resBasics.dwelling_type;
  const landAreaSqm = resBasics.land_area_sqm;

  console.log("✅ STEP 3 complete.");
  console.groupEnd();

  return {
    error: false,
    rawAddress: rawAddress,
    gnafId: gnafId,
    matchedAddress: matchedAddress,

    avmEstimate: predicted ? Math.round(predicted) : null,
    avmLow: predictedLow ? Math.round(predictedLow) : null,
    avmHigh: predictedHigh ? Math.round(predictedHigh) : null,
    confidenceScore: confidenceScore || null,
    avmEstDate: predictedEstDate || null,

    bedCount: bedCount ?? null,
    bathCount: bathCount ?? null,
    parkingCount: parkingCount ?? null,
    dwellingType: dwellingType || null,
    landAreaSqm: landAreaSqm || null
  };
}

// ==========================================
// 3. DIRECT LOOKUP BY GNAF ID
// ==========================================
async function handleFetchByGnafDirectly(gnafId) {
  console.group("🚀 [Microburbs Direct GNAF Debug]");
  console.log("📌 Direct lookup for GNAF ID:", gnafId);

  const headers = { "Authorization": `Bearer ${API_KEY}` };

  let resAvm = {};
  try {
    const avmUrl = `${API_BASE}/properties/${gnafId}/valuation/avm`;
    const avmRes = await fetch(avmUrl, { headers });
    if (avmRes.ok) {
      const avmData = await avmRes.json();
      resAvm = avmData.data || avmData || {};
    }
  } catch (err) {
    console.error("💥 AVM network error (direct lookup):", err);
  }

  let resBasics = {};
  try {
    const basicsUrl = `${API_BASE}/properties/${gnafId}/basics/all`;
    const basicsRes = await fetch(basicsUrl, { headers });
    if (basicsRes.ok) {
      const basicsData = await basicsRes.json();
      resBasics = basicsData.data || basicsData || {};
    }
  } catch (err) {
    console.error("💥 Basics network error (direct lookup):", err);
  }

  console.groupEnd();

  return {
    error: false,
    gnafId: gnafId,
    matchedAddress: `GNAF ID ${gnafId}`,

    avmEstimate: resAvm.predicted_price ? Math.round(resAvm.predicted_price) : null,
    avmLow: resAvm.predicted_price_low ? Math.round(resAvm.predicted_price_low) : null,
    avmHigh: resAvm.predicted_price_high ? Math.round(resAvm.predicted_price_high) : null,
    confidenceScore: resAvm.confidence_score || null,

    bedCount: resBasics.bed_count ?? null,
    bathCount: resBasics.bath_count ?? null,
    parkingCount: resBasics.parking_count ?? null,
    dwellingType: resBasics.dwelling_type || null,
    landAreaSqm: resBasics.land_area_sqm || null
  };
}

// ==========================================
// 4. SHARED FETCH HELPER AND NEARBY DATA (SCHOOLS, AMENITIES, TRANSPORT)
// ==========================================
async function fetchJson(url) {
  console.log("🌐 Fetching ->", url);
  const res = await fetch(url, { headers: { "Authorization": `Bearer ${API_KEY}` } });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errText}`);
  }
  const json = await res.json();
  if (json && json.data === null) {
    throw new Error(json.message || json.reason || "No data available");
  }
  return json.data || json;
}

// Search radius for amenities and transport, in metres.
const NEARBY_RADIUS_M = 2000;

async function handleFetchNearby(gnafId) {
  const [schoolRes, amenRes, transRes] = await Promise.allSettled([
    fetchJson(`${API_BASE}/properties/${gnafId}/schools/all`),
    fetchJson(`${API_BASE}/properties/${gnafId}/amenities/nearby?radius_m=${NEARBY_RADIUS_M}`),
    fetchJson(`${API_BASE}/properties/${gnafId}/transport/nearby?radius_m=${NEARBY_RADIUS_M}`)
  ]);

  if ([schoolRes, amenRes, transRes].every(r => r.status === "rejected")) {
    return {
      error: true,
      step: "NEARBY_API_FAIL",
      message: `API error: ${schoolRes.reason?.message || 'No nearby data available'}`
    };
  }

  let schools = [];
  if (schoolRes.status === "fulfilled") {
    const ranking = schoolRes.value.ranking || [];
    const nearby = schoolRes.value.nearby || [];
    const seen = new Set(ranking.map(s => s.name));
    schools = [...ranking, ...nearby.filter(s => !seen.has(s.name))]
      .sort((a, b) => (a.distance_m ?? 1e9) - (b.distance_m ?? 1e9));
  }

  const amen = amenRes.status === "fulfilled" ? amenRes.value : null;
  const transport = transRes.status === "fulfilled" ? transRes.value : null;

  const center = amen && amen.center_lat != null
    ? { lat: amen.center_lat, lng: amen.center_lng }
    : (transport && transport.center_lat != null
        ? { lat: transport.center_lat, lng: transport.center_lng }
        : null);

  return {
    error: false,
    gnafId,
    center,
    schools,
    amenities: amen && {
      radius: amen.radius_m,
      counts: amen.counts || {},
      results: amen.results || []
    },
    transport: transport && {
      radius: transport.radius_m,
      counts: transport.counts || {},
      nearest: transport.nearest || {}
    }
  };
}

// ==========================================
// 5. TAB-SPECIFIC ENDPOINTS (NEGATIVE GEARING / CMA / RENT / RISKS)
// ==========================================
async function handleFetchNegativeGearing(gnafId) {
  try {
    const data = await fetchJson(`${API_BASE}/properties/${gnafId}/valuation/negative-gearing`);
    return { error: false, gnafId, data };
  } catch (err) {
    return { error: true, step: "NEGATIVE_GEARING_FAIL", message: err.message };
  }
}

async function handleFetchCma(gnafId) {
  try {
    const data = await fetchJson(`${API_BASE}/properties/${gnafId}/comparables/cma-comp-set`);
    return { error: false, gnafId, data };
  } catch (err) {
    return { error: true, step: "CMA_FAIL", message: err.message };
  }
}

async function handleFetchRentLatest(gnafId) {
  try {
    const data = await fetchJson(`${API_BASE}/properties/${gnafId}/rent-history-latest`);
    return { error: false, gnafId, data };
  } catch (err) {
    return { error: true, step: "RENT_LATEST_FAIL", message: err.message };
  }
}

async function handleFetchRisks(gnafId) {
  try {
    const data = await fetchJson(`${API_BASE}/properties/${gnafId}/risks/all`);
    return { error: false, gnafId, data };
  } catch (err) {
    return { error: true, step: "RISKS_FAIL", message: err.message };
  }
}