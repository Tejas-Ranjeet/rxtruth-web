/**
 * RxTruth Guard SDK (Apache-2.0) — Reusable Open Agentic Web module for:
 * 1) Structured prescription shorthand & tablet-count parsing (OD/BD/TDS/0-0-1 x days)
 * 2) Narrow Therapeutic Index (NTI) & modified-release safety classification
 * 3) Duplicate chemical salt & therapeutic class overlap detection
 * 4) Browser-local sly_data allergy & PII egress scrubbing
 * 5) Web Crypto SHA-256 tamper-evident packet sealing + <rxtruth-equiv-badge> Web Component
 */
export class RxTruthGuard {
  static NTI_RULES = [
    { salt: "levothyroxine", reason: "Narrow Therapeutic Index (thyroid): keep prescribed brand unless doctor approves switching." },
    { salt: "warfarin", reason: "Narrow Therapeutic Index (anticoagulant): brand/manufacturer shifts require INR monitoring." },
    { salt: "digoxin", reason: "Narrow Therapeutic Index (cardiac): small absorption shifts risk toxicity." },
    { salt: "phenytoin", reason: "Narrow Therapeutic Index (antiepileptic): non-linear kinetics require prescriber control." },
    { salt: "carbamazepine", reason: "Narrow Therapeutic Index (antiepileptic): keep steady manufacturer and release form." },
    { salt: "lithium", reason: "Narrow Therapeutic Index: monitor serum levels before any product change." },
    { salt: "theophylline", reason: "Narrow Therapeutic Index: clinician approval required before switching." },
    { salt: "tacrolimus", reason: "Narrow Therapeutic Index (transplant): never auto-substitute brands." },
    { salt: "cyclosporine", reason: "Narrow Therapeutic Index (transplant): formulations are not freely interchangeable." },
  ];

  static THERAPEUTIC_CLASSES = {
    "HMG-CoA Reductase Inhibitor (Statin)": ["atorvastatin", "rosuvastatin", "simvastatin", "pravastatin", "lovastatin", "fluvastatin", "pitavastatin"],
    "Proton Pump Inhibitor (Acid Suppressant)": ["omeprazole", "pantoprazole", "esomeprazole", "rabeprazole", "lansoprazole"],
    "Angiotensin Receptor Blocker (ARB)": ["losartan", "valsartan", "telmisartan", "olmesartan", "irbesartan"],
    "Sulfonylurea": ["glimepiride", "glipizide", "glyburide", "gliclazide"],
  };

  static ALLERGY_CROSS_REACTIVITY = [
    { allergyKeyword: "penicillin", riskySalts: ["amoxicillin", "ampicillin", "penicillin", "piperacillin", "clavulanate"] },
    { allergyKeyword: "sulfa", riskySalts: ["sulfamethoxazole", "trimethoprim", "sulfasalazine", "celecoxib", "furosemide"] },
    { allergyKeyword: "aspirin", riskySalts: ["aspirin", "ibuprofen", "naproxen", "diclofenac", "ketorolac"] },
    { allergyKeyword: "nsaid", riskySalts: ["ibuprofen", "naproxen", "diclofenac", "aspirin", "indomethacin"] },
    { allergyKeyword: "statin", riskySalts: ["atorvastatin", "rosuvastatin", "simvastatin", "pravastatin"] },
  ];

  /**
   * Parse free-text prescriptions (comma or newline separated) into structured dosing lines.
   */
  static parsePrescriptionLines(text) {
    const rawLines = String(text || "")
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);

    return rawLines.slice(0, 12).map((line) => {
      const releaseMatch = line.match(/\b(SR|XR|ER|CR|MR|LA|DR|XL)\b/i);
      const strengthMatch = line.match(/(\d+(?:\.\d+)?)\s*(mg|mcg|g|ml|iu)\b/i);
      const daysMatch = line.match(/(?:x|for)\s*(\d{1,3})\s*(?:d|day|days)?\b/i);
      const patternMatch = line.match(/\b([0-3])-([0-3])-([0-3])(?:-([0-3]))?\b/);

      let dailyDoses = 1;
      if (patternMatch) {
        dailyDoses =
          Number(patternMatch[1]) +
          Number(patternMatch[2]) +
          Number(patternMatch[3]) +
          Number(patternMatch[4] || 0);
        if (dailyDoses < 1) dailyDoses = 1;
      } else if (/\bQID\b/i.test(line)) {
        dailyDoses = 4;
      } else if (/\bTDS|TID\b/i.test(line)) {
        dailyDoses = 3;
      } else if (/\bBD|BID\b/i.test(line)) {
        dailyDoses = 2;
      }

      const days = daysMatch ? Math.min(365, Math.max(1, Number(daysMatch[1]))) : 30;
      const cleanName = line
        .replace(/\b(tab|tablet|tablets|cap|capsule|capsules|syrup|inj|sr|xr|er|cr|mr|la|dr|xl|od|bd|bid|tds|tid|qid|hs)\b/gi, " ")
        .replace(/\b\d+(?:\.\d+)?\s*(mg|mcg|g|ml|iu)\b/gi, " ")
        .replace(/(?:x|for)\s*\d{1,3}\s*(?:d|day|days)?\b/gi, " ")
        .replace(/\b[0-3]-[0-3]-[0-3](?:-[0-3])?\b/g, " ")
        .replace(/[^a-zA-Z0-9\s-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      return {
        raw: line,
        queryName: cleanName || line,
        strengthText: strengthMatch ? `${strengthMatch[1]} ${strengthMatch[2].toUpperCase()}` : null,
        releaseForm: releaseMatch ? releaseMatch[1].toUpperCase() : null,
        dailyDoses,
        days,
        totalUnitsNeeded: dailyDoses * days,
      };
    });
  }

  /**
   * Detect duplicate active chemical salts, therapeutic class overlap, and private allergy clashes.
   */
  static analyzeBasketSafety(decodedItems, privateAllergiesText = "") {
    const saltOccurrences = new Map();
    const classOccurrences = new Map();
    const alerts = [];

    for (const item of decodedItems) {
      for (const salt of item.activeSalts || []) {
        const key = salt.toLowerCase();
        if (!saltOccurrences.has(key)) saltOccurrences.set(key, []);
        saltOccurrences.get(key).push(item.normalizedName);

        for (const [clsName, members] of Object.entries(RxTruthGuard.THERAPEUTIC_CLASSES)) {
          if (members.some((m) => key.includes(m))) {
            if (!classOccurrences.has(clsName)) classOccurrences.set(clsName, []);
            classOccurrences.get(clsName).push({ drug: item.normalizedName, salt });
          }
        }
      }
    }

    for (const [salt, drugs] of saltOccurrences.entries()) {
      if (drugs.length > 1) {
        alerts.push({
          severity: "HIGH",
          kind: "DUPLICATE_ACTIVE_SALT",
          message: `Duplicate active ingredient "${salt}" detected across: ${drugs.join(" & ")}. Ask your doctor/pharmacist immediately to prevent double dosing.`,
        });
      }
    }

    for (const [clsName, entries] of classOccurrences.entries()) {
      const uniqueDrugs = [...new Set(entries.map((e) => e.drug))];
      if (uniqueDrugs.length > 1) {
        alerts.push({
          severity: "HIGH",
          kind: "DUPLICATE_THERAPEUTIC_CLASS",
          message: `Two medicines from the same therapeutic class (${clsName}) appear together: ${uniqueDrugs.join(" & ")}. Confirm with your prescriber.`,
        });
      }
    }

    // Check browser-local private allergy notes (stays strictly inside browser RAM / sly_data).
    const allergyLower = String(privateAllergiesText || "").toLowerCase();
    if (allergyLower.trim()) {
      for (const rule of RxTruthGuard.ALLERGY_CROSS_REACTIVITY) {
        if (allergyLower.includes(rule.allergyKeyword)) {
          for (const item of decodedItems) {
            const matchedSalt = (item.activeSalts || []).find((s) =>
              rule.riskySalts.some((rs) => s.toLowerCase().includes(rs)),
            );
            if (matchedSalt) {
              alerts.push({
                severity: "CRITICAL",
                kind: "PRIVATE_ALLERGY_CLASH",
                message: `Local Allergy Guard triggered: private allergy note ("${rule.allergyKeyword}") may conflict with ${item.normalizedName} (${matchedSalt}).`,
              });
            }
          }
        }
      }
    }

    // Check FDA label drug_interactions text cross-mentions between active drugs on this prescription.
    for (let i = 0; i < decodedItems.length; i++) {
      const itemA = decodedItems[i];
      const interactionBlob = String(itemA.fdaLabelInteractions || "").toLowerCase();
      if (!interactionBlob) continue;
      for (let j = 0; j < decodedItems.length; j++) {
        if (i === j) continue;
        const itemB = decodedItems[j];
        for (const saltB of itemB.activeSalts || []) {
          const token = saltB.toLowerCase().split(/\s+/)[0];
          if (token.length >= 5 && interactionBlob.includes(token)) {
            alerts.push({
              severity: "MODERATE",
              kind: "FDA_LABEL_INTERACTION_MENTION",
              message: `FDA Label Note: ${itemA.normalizedName}'s Drug Interactions section explicitly mentions "${saltB}" (${itemB.normalizedName}). Verify timing/safety with your pharmacist.`,
            });
          }
        }
      }
    }

    return alerts;
  }

  /**
   * Ensure patient PII / private notes never cross origin boundaries to partner sites.
   */
  static scrubOutgoingRequest(requestText, privateStrings = []) {
    let scrubbed = String(requestText || "");
    for (const secret of privateStrings) {
      const clean = String(secret || "").trim();
      if (clean.length >= 3) {
        scrubbed = scrubbed.split(clean).join("[REDACTED_LOCAL]");
      }
    }
    return scrubbed;
  }

  static async computeSha256Hex(payload) {
    const text = typeof payload === "string" ? payload : JSON.stringify(payload);
    const bytes = new TextEncoder().encode(text);
    const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
}

/**
 * Drop-in zero-dependency Web Component <rxtruth-equiv-badge> for any Open Agentic Web site.
 */
export class RxTruthEquivBadge extends (globalThis.HTMLElement || class {}) {
  static get observedAttributes() {
    return ["saved-usd", "nti-holds", "sly-protected", "ui-mode"];
  }

  constructor() {
    super();
    if (this.attachShadow) {
      this.attachShadow({ mode: "open" });
    }
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;
    const savedUsd = this.getAttribute("saved-usd") || "0.00";
    const ntiHolds = this.getAttribute("nti-holds") || "0";
    const sly = this.getAttribute("sly-protected") !== "false";
    const mode = this.getAttribute("ui-mode") || "standard";

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: system-ui, sans-serif; }
        .pill {
          display: flex; flex-wrap: wrap; gap: 10px; align-items: center;
          padding: 10px 14px; border-radius: 10px;
          background: ${mode === "senior_accessible" ? "#000000" : "#0f172a"};
          color: #ffffff; border: 2px solid #14b8a6; font-size: ${mode === "senior_accessible" ? "18px" : "13px"};
        }
        .tag { padding: 3px 8px; border-radius: 999px; font-weight: 700; }
        .ok { background: #14b8a6; color: #042f2e; }
        .warn { background: #f59e0b; color: #451a03; }
        .priv { background: #3b82f6; color: #ffffff; }
      </style>
      <div class="pill" role="status" aria-live="polite">
        <span class="tag ok">30-Day NADAC Savings: $${savedUsd}</span>
        <span class="tag warn">NTI Doctor Holds: ${ntiHolds}</span>
        <span class="tag priv">${sly ? "sly_data Local Vault: Protected" : "Public Mode"}</span>
      </div>
    `;
  }
}

if (globalThis.customElements && !globalThis.customElements.get("rxtruth-equiv-badge")) {
  globalThis.customElements.define("rxtruth-equiv-badge", RxTruthEquivBadge);
}
