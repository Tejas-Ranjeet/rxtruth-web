import { RxTruthGuard } from "../sdk/rxtruth-guard.js";

/**
 * Live browser API orchestrator for RxTruth (NIH RxNav, CMS Medicaid NADAC,
 * FDA Drugs@FDA, openFDA Labels/Recalls/Shortages, and OpenStreetMap Nominatim).
 */
export class RxTruthEngine {
  static RXNAV_BASE = "https://rxnav.nlm.nih.gov/REST";
  static NADAC_URL =
    "https://data.medicaid.gov/api/1/datastore/query/99315a95-37ac-4eee-946a-3c523b4c481e/0";
  static DRUGSFDA_URL = "https://api.fda.gov/drug/drugsfda.json";
  static LABEL_URL = "https://api.fda.gov/drug/label.json";
  static ENFORCEMENT_URL = "https://api.fda.gov/drug/enforcement.json";
  static SHORTAGES_URL = "https://api.fda.gov/drug/shortages.json";
  static PHOTON_SEARCH = "https://photon.komoot.io/api/";
  static OSM_SEARCH = "https://nominatim.openstreetmap.org/search";

  static async fetchJson(url, fetchFn = globalThis.fetch, timeoutMs = 10000) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const response = await fetchFn(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller ? controller.signal : undefined,
      });
      if (!response.ok) {
        return { ok: false, status: response.status, data: null, error: `HTTP ${response.status}` };
      }
      const data = await response.json();
      return { ok: true, status: response.status, data, error: null };
    } catch (err) {
      return {
        ok: false,
        status: 0,
        data: null,
        error: err && err.name === "AbortError" ? "Request timed out" : String(err?.message || err),
      };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  static async resolveSalt(queryName, fetchFn = globalThis.fetch) {
    const rxcuiRes = await RxTruthEngine.fetchJson(
      `${RxTruthEngine.RXNAV_BASE}/rxcui.json?name=${encodeURIComponent(queryName)}&search=2`,
      fetchFn,
    );
    let rxcui = rxcuiRes.data?.idGroup?.rxnormId?.[0] || null;

    if (!rxcui) {
      const approx = await RxTruthEngine.fetchJson(
        `${RxTruthEngine.RXNAV_BASE}/approximateTerm.json?term=${encodeURIComponent(queryName)}&maxEntries=1`,
        fetchFn,
      );
      rxcui = approx.data?.approximateGroup?.candidate?.[0]?.rxcui || null;
    }

    if (!rxcui) {
      return {
        ok: false,
        rxcui: null,
        ingredients: [],
        error: rxcuiRes.ok ? "No matching RxNorm drug found" : rxcuiRes.error,
      };
    }

    const relRes = await RxTruthEngine.fetchJson(
      `${RxTruthEngine.RXNAV_BASE}/rxcui/${encodeURIComponent(rxcui)}/related.json?tty=IN+PIN+MIN`,
      fetchFn,
    );
    const groups = relRes.data?.relatedGroup?.conceptGroup || [];
    const ingredients = [];
    for (const g of groups) {
      if (g.tty === "IN" || g.tty === "MIN") {
        for (const prop of g.conceptProperties || []) {
          if (prop.name && !ingredients.includes(prop.name)) {
            ingredients.push(prop.name);
          }
        }
      }
    }

    if (ingredients.length === 0) {
      const propsRes = await RxTruthEngine.fetchJson(
        `${RxTruthEngine.RXNAV_BASE}/rxcui/${encodeURIComponent(rxcui)}/properties.json`,
        fetchFn,
      );
      const propName = propsRes.data?.properties?.name;
      if (propName) ingredients.push(propName);
    }

    return {
      ok: ingredients.length > 0,
      rxcui: String(rxcui),
      ingredients,
      error: ingredients.length > 0 ? null : "Could not extract chemical salt",
    };
  }

  static async auditSingleItem(parsedLine, fetchFn = globalThis.fetch) {
    const saltRes = await RxTruthEngine.resolveSalt(parsedLine.queryName, fetchFn);
    if (!saltRes.ok) {
      return {
        ...parsedLine,
        resolved: false,
        normalizedName: parsedLine.queryName,
        rxcui: null,
        activeSalts: [],
        error: saltRes.error,
      };
    }

    const primarySalt = saltRes.ingredients[0];
    const saltFirstWord = primarySalt.split(/\s+/)[0];
    const brandFirstWord = parsedLine.queryName.split(/\s+/)[0].toUpperCase();

    const nadacBrandUrl =
      `${RxTruthEngine.NADAC_URL}?limit=4` +
      `&conditions[0][property]=ndc_description` +
      `&conditions[0][value]=${encodeURIComponent(brandFirstWord)}` +
      `&conditions[0][operator]=contains`;
    const nadacSaltUrl =
      `${RxTruthEngine.NADAC_URL}?limit=4` +
      `&conditions[0][property]=ndc_description` +
      `&conditions[0][value]=${encodeURIComponent(saltFirstWord.toUpperCase())}` +
      `&conditions[0][operator]=contains`;
    const fdaEquivUrl =
      `${RxTruthEngine.DRUGSFDA_URL}?search=openfda.generic_name:${encodeURIComponent(saltFirstWord)}&limit=8`;
    const fdaLabelUrl =
      `${RxTruthEngine.LABEL_URL}?search=openfda.generic_name:${encodeURIComponent(saltFirstWord)}+openfda.brand_name:${encodeURIComponent(brandFirstWord)}&limit=1`;
    const recallUrl =
      `${RxTruthEngine.ENFORCEMENT_URL}?search=product_description:${encodeURIComponent(saltFirstWord)}&limit=2`;
    const shortageUrl =
      `${RxTruthEngine.SHORTAGES_URL}?search=generic_name:${encodeURIComponent(saltFirstWord)}&limit=2`;

    const [nBrand, nSalt, fEquiv, fLabel, fRecall, fShort] = await Promise.all([
      RxTruthEngine.fetchJson(nadacBrandUrl, fetchFn),
      RxTruthEngine.fetchJson(nadacSaltUrl, fetchFn),
      RxTruthEngine.fetchJson(fdaEquivUrl, fetchFn),
      RxTruthEngine.fetchJson(fdaLabelUrl, fetchFn),
      RxTruthEngine.fetchJson(recallUrl, fetchFn),
      RxTruthEngine.fetchJson(shortageUrl, fetchFn),
    ]);

    const nadacRows = [...(nBrand.data?.results || []), ...(nSalt.data?.results || [])];
    const brandRow = nadacRows.find((r) => r.classification_for_rate_setting === "B" && r.nadac_per_unit);
    const genericRow = nadacRows.find((r) => r.classification_for_rate_setting === "G" && r.nadac_per_unit);

    const brandUnitUsd = brandRow ? Number(brandRow.nadac_per_unit) : null;
    const genericUnitUsd = brandRow?.corresponding_generic_drug_nadac_per_unit
      ? Number(brandRow.corresponding_generic_drug_nadac_per_unit)
      : genericRow?.nadac_per_unit
        ? Number(genericRow.nadac_per_unit)
        : null;

    const abManufacturers = [];
    for (const entry of fEquiv.data?.results || []) {
      const abProd = (entry.products || []).find((p) => String(p.te_code || "").startsWith("AB"));
      if (abProd) {
        abManufacturers.push(`${entry.sponsor_name} (${abProd.te_code})`);
      }
    }

    const labelDoc = fLabel.data?.results?.[0] || null;
    const fdaLabelInteractions = labelDoc?.drug_interactions?.[0] || "";
    const boxedWarning = labelDoc?.boxed_warning?.[0] ? String(labelDoc.boxed_warning[0]).slice(0, 240) : null;
    const recallCount = Array.isArray(fRecall.data?.results) ? fRecall.data.results.length : 0;
    const activeShortage = (fShort.data?.results || []).some(
      (s) => !String(s.status || "").toLowerCase().includes("resolved"),
    );

    const ntiRule = RxTruthGuard.NTI_RULES.find((r) =>
      saltRes.ingredients.some((ing) => ing.toLowerCase().includes(r.salt)),
    );

    const status = ntiRule
      ? "NTI_DOCTOR_HOLD"
      : parsedLine.releaseForm
        ? "VERIFY_RELEASE_MATCH"
        : "SAFE_AB_SWITCH";

    const qty = parsedLine.totalUnitsNeeded;
    const brandMonthlyUsd = brandUnitUsd !== null ? Math.round(brandUnitUsd * qty * 100) / 100 : null;
    const genericMonthlyUsd = genericUnitUsd !== null ? Math.round(genericUnitUsd * qty * 100) / 100 : null;
    const potentialSavingsUsd =
      !ntiRule && brandMonthlyUsd !== null && genericMonthlyUsd !== null && brandMonthlyUsd > genericMonthlyUsd
        ? Math.round((brandMonthlyUsd - genericMonthlyUsd) * 100) / 100
        : 0;

    return {
      ...parsedLine,
      resolved: true,
      normalizedName: parsedLine.queryName,
      rxcui: saltRes.rxcui,
      activeSalts: saltRes.ingredients,
      status,
      ntiReason: ntiRule?.reason || null,
      brandUnitUsd,
      genericUnitUsd,
      brandMonthlyUsd,
      genericMonthlyUsd,
      potentialSavingsUsd,
      abManufacturers: [...new Set(abManufacturers)].slice(0, 4),
      boxedWarning,
      fdaLabelInteractions: fdaLabelInteractions.slice(0, 1200),
      recallCount,
      activeShortage,
    };
  }

  static async searchCityPharmacies(city, fetchFn = globalThis.fetch) {
    const cleanCity = String(city || "").trim();
    if (cleanCity.length < 2) return [];

    // Try browser-friendly OpenStreetMap Photon first, then fall back to Nominatim.
    const photonUrl = `${RxTruthEngine.PHOTON_SEARCH}?q=${encodeURIComponent(`pharmacy ${cleanCity}`)}&limit=5`;
    const pRes = await RxTruthEngine.fetchJson(photonUrl, fetchFn);
    if (pRes.ok && Array.isArray(pRes.data?.features) && pRes.data.features.length > 0) {
      return pRes.data.features.map((f, idx) => {
        const props = f.properties || {};
        const coords = Array.isArray(f.geometry?.coordinates) ? f.geometry.coordinates : [];
        const lon = coords[0];
        const lat = coords[1];
        const name = props.name || `Pharmacy #${idx + 1}`;
        const address = [props.housenumber, props.street, props.district, props.city || cleanCity, props.state, props.country]
          .filter(Boolean)
          .join(", ");
        return {
          name,
          address: address || cleanCity,
          osmUrl: lat && lon
            ? `https://www.openstreetmap.org/?mlat=${encodeURIComponent(lat)}&mlon=${encodeURIComponent(lon)}#map=16/${encodeURIComponent(lat)}/${encodeURIComponent(lon)}`
            : "https://www.openstreetmap.org/",
        };
      });
    }

    const url = `${RxTruthEngine.OSM_SEARCH}?q=${encodeURIComponent(`pharmacy ${cleanCity}`)}&format=json&limit=5`;
    const res = await RxTruthEngine.fetchJson(url, fetchFn);
    if (!res.ok || !Array.isArray(res.data)) return [];
    return res.data.map((item, idx) => ({
      name: item.name || String(item.display_name || "").split(",")[0]?.trim() || `Pharmacy #${idx + 1}`,
      address: String(item.display_name || ""),
      osmUrl: item.lat && item.lon
        ? `https://www.openstreetmap.org/?mlat=${encodeURIComponent(item.lat)}&mlon=${encodeURIComponent(item.lon)}#map=16/${encodeURIComponent(item.lat)}/${encodeURIComponent(item.lon)}`
        : "https://www.openstreetmap.org/",
    }));
  }
}
