import { RxTruthGuard } from "../sdk/rxtruth-guard.js";
import { RxTruthEngine } from "./rxtruth-engine.js";

/**
 * Main page controller for RxTruth — Open Agentic Web Hub (Origin A).
 * Shares all state & business rules between the page UI and site-actions.js.
 */
export class RxTruthPage {
  static PRESETS = [
    {
      id: "cardio_thyroid",
      label: "Cardio + Thyroid Real Case",
      city: "Boston",
      rxText: "Lipitor 10mg 0-0-1 x 30, Plavix 75mg OD x 30, Synthroid 100mcg OD x 30",
      allergyHint: "penicillin",
    },
    {
      id: "duplicate_statin",
      label: "Duplicate Salt Trap",
      city: "Bengaluru",
      rxText: "Lipitor 10mg OD x 30, Atorvastatin 10mg OD x 30, Crestor 10mg 0-0-1 x 30",
      allergyHint: "",
    },
    {
      id: "diabetes_xr",
      label: "Extended-Release Diabetes + Statin",
      city: "Mumbai",
      rxText: "Glucophage XR 500mg BD x 30, Crestor 10mg 0-0-1 x 30",
      allergyHint: "",
    },
  ];

  constructor(fetchFn = globalThis.fetch) {
    this.fetchFn = fetchFn;
    this.version = 1;
    this.uiMode = "standard";
    this.city = "Boston";
    this.rxText = RxTruthPage.PRESETS[0].rxText;
    this.privateAllergies = "";
    this.decodedItems = [];
    this.safetyAlerts = [];
    this.pharmacies = [];
    this.packets = [];
    this.lastAuditAt = null;
  }

  initDom() {
    if (typeof document === "undefined") return;
    // Only bind workspace controls when running on the workspace page (app.html) or in tests.
    const hasWorkspace = typeof window === "undefined" || Boolean(document.querySelector("#rx-form"));
    if (!hasWorkspace) {
      if (typeof window !== "undefined") {
        void this.runLiveAudit({
          prescriptionText: RxTruthPage.PRESETS[0].rxText,
          city: this.city,
          privateAllergies: this.privateAllergies || RxTruthPage.PRESETS[0].allergyHint,
        });
      }
      return;
    }

    const rxInput = document.querySelector("#rx-input");
    const cityInput = document.querySelector("#rx-city");
    const allergyInput = document.querySelector("#sly-allergy-input");
    const form = document.querySelector("#rx-form");

    if (rxInput && !rxInput.value) rxInput.value = this.rxText;
    if (cityInput && !cityInput.value) cityInput.value = this.city;

    const presetRow = document.querySelector("#rx-presets");
    if (presetRow) {
      presetRow.replaceChildren();
      for (const p of RxTruthPage.PRESETS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preset-btn";
        btn.textContent = p.label;
        btn.addEventListener("click", async () => {
          if (rxInput) rxInput.value = p.rxText;
          if (cityInput) cityInput.value = p.city;
          if (allergyInput) allergyInput.value = p.allergyHint;
          await this.runLiveAudit({
            prescriptionText: p.rxText,
            city: p.city,
            privateAllergies: p.allergyHint,
          });
        });
        presetRow.append(btn);
      }
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const res = await this.runLiveAudit({
          prescriptionText: rxInput?.value || "",
          city: cityInput?.value || this.city,
          privateAllergies: allergyInput?.value || "",
        });
        if (!res.ok) {
          this.showError("#rx-error", res.reason);
        }
      });
    }

    const modeBtn = document.querySelector("#toggle-ui-mode");
    if (modeBtn) {
      modeBtn.addEventListener("click", () => {
        const next = this.uiMode === "standard" ? "senior_accessible" : "standard";
        this.setUiMode(next);
      });
    }

    const speakBtn = document.querySelector("#speak-summary-btn");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => this.readSummaryAloud());
    }

    const sealForm = document.querySelector("#seal-form");
    const sealTitleInput = document.querySelector("#seal-title");
    if (sealForm) {
      sealForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const res = await this.sealDoctorPacket({
          packetLabel: sealTitleInput?.value || "Monthly Rx Generic & Safety Check",
          expectedVersion: this.version,
        });
        if (!res.ok) {
          this.showError("#seal-error", res.reason);
        }
      });
    }

    this.renderAll();

    // Wire workspace tabs, local vault profile badge, and auto-audit Preset 1 in live browsers.
    if (typeof window !== "undefined") {
      this.initWorkspaceUi();
      void this.runLiveAudit({
        prescriptionText: RxTruthPage.PRESETS[0].rxText,
        city: this.city,
        privateAllergies: this.privateAllergies || RxTruthPage.PRESETS[0].allergyHint,
      });
    }
  }

  initWorkspaceUi() {
    const rawProfile = globalThis.localStorage?.getItem("rxtruth_profile");
    if (rawProfile) {
      try {
        const prof = JSON.parse(rawProfile);
        if (prof.name) {
          const pill = document.querySelector("#profile-pill");
          const signBtn = document.querySelector("#signin-nav-btn");
          if (pill) pill.textContent = `${prof.name} (Local Vault)`;
          if (signBtn) signBtn.textContent = "Switch Profile";
        }
        if (prof.city) {
          this.city = prof.city;
          const cityInput = document.querySelector("#rx-city");
          if (cityInput) cityInput.value = prof.city;
        }
        if (prof.allergies) {
          this.privateAllergies = prof.allergies;
          const allergyInput = document.querySelector("#sly-allergy-input");
          if (allergyInput) allergyInput.value = prof.allergies;
        }
      } catch {}
    }

    const tabs = document.querySelectorAll(".nav-tab[data-tab]");
    const panels = document.querySelectorAll(".tab-panel");
    for (const tab of tabs) {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab");
        for (const t of tabs) t.classList.toggle("is-active", t === tab);
        for (const p of panels) p.classList.toggle("is-active", p.id === `panel-${target}`);
      });
    }

    const signOutBtn = document.querySelector("#signout-btn");
    if (signOutBtn) {
      signOutBtn.addEventListener("click", () => {
        globalThis.localStorage?.removeItem("rxtruth_profile");
      });
    }
  }

  /**
   * Pure read-only snapshot (never leaves page PII/allergies out in public state except counts).
   */
  getState() {
    const pageUrl = typeof document !== "undefined" ? document.URL : "http://127.0.0.1:8080/";
    const partnerLinks = this.readPartnerLinksFromDom();
    const totalBrandUsd = Math.round(
      this.decodedItems.reduce((acc, it) => acc + (it.brandMonthlyUsd || 0), 0) * 100,
    ) / 100;
    const totalSavingsUsd = Math.round(
      this.decodedItems.reduce((acc, it) => acc + (it.potentialSavingsUsd || 0), 0) * 100,
    ) / 100;
    const ntiHoldsCount = this.decodedItems.filter((i) => i.status === "NTI_DOCTOR_HOLD").length;

    return {
      siteName: "RxTruth — Live Prescription Salt, Safety & Price Truth Mesh",
      pageUrl,
      version: this.version,
      uiMode: this.uiMode,
      city: this.city,
      prescriptionText: this.rxText,
      privateAllergyGuardActive: Boolean(this.privateAllergies.trim()),
      presets: RxTruthPage.PRESETS.map((p) => ({ id: p.id, label: p.label, city: p.city })),
      decodedItems: this.decodedItems.map((d) => ({
        raw: d.raw,
        normalizedName: d.normalizedName,
        rxcui: d.rxcui,
        activeSalts: d.activeSalts,
        totalUnitsNeeded: d.totalUnitsNeeded,
        status: d.status,
        ntiReason: d.ntiReason,
        brandUnitUsd: d.brandUnitUsd,
        genericUnitUsd: d.genericUnitUsd,
        brandMonthlyUsd: d.brandMonthlyUsd,
        genericMonthlyUsd: d.genericMonthlyUsd,
        potentialSavingsUsd: d.potentialSavingsUsd,
        abManufacturers: d.abManufacturers,
        recallCount: d.recallCount,
        activeShortage: d.activeShortage,
      })),
      safetyAlerts: this.safetyAlerts.map((a) => ({ ...a })),
      totals: {
        brandMonthlyUsd: totalBrandUsd,
        estimatedMonthlySavingsUsd: totalSavingsUsd,
        ntiHoldsCount,
      },
      nearbyPharmaciesCount: this.pharmacies.length,
      nearbyPharmacies: this.pharmacies.slice(0, 5).map((p) => ({ ...p })),
      sealedPacketsCount: this.packets.length,
      latestPacket: this.packets.length ? { ...this.packets.at(-1) } : null,
      partnerLinks,
      lastAuditAt: this.lastAuditAt,
    };
  }

  readPartnerLinksFromDom() {
    const fallback = {
      bioequivDesk: "http://localhost:8081/",
      pharmacySentinel: "http://[::1]:8083/",
    };
    if (typeof document === "undefined") return fallback;
    const b = document.querySelector("#partner-bioequiv-link");
    const p = document.querySelector("#partner-pharmacy-link");
    return {
      bioequivDesk: b?.href || fallback.bioequivDesk,
      pharmacySentinel: p?.href || fallback.pharmacySentinel,
    };
  }

  /**
   * Write operation: decode prescription lines via NIH RxNav, fetch CMS NADAC & FDA AB ratings,
   * detect duplicates/NTI/FDA interactions/local allergy clashes, and locate real city pharmacies.
   */
  async runLiveAudit({ prescriptionText, city, privateAllergies = "" }) {
    this.clearErrors();
    const lines = RxTruthGuard.parsePrescriptionLines(prescriptionText);
    if (lines.length === 0) {
      return {
        ok: false,
        field: "prescriptionText",
        reason: "Enter at least one real medicine name (e.g., Lipitor 10mg 0-0-1 x 30, Synthroid 100mcg OD x 30).",
      };
    }
    const cleanCity = String(city || this.city || "Boston").trim();
    if (cleanCity.length < 2) {
      return { ok: false, field: "city", reason: "Provide a valid city name (at least 2 characters)." };
    }

    const [audited, pharmacies] = await Promise.all([
      Promise.all(lines.map((line) => RxTruthEngine.auditSingleItem(line, this.fetchFn))),
      RxTruthEngine.searchCityPharmacies(cleanCity, this.fetchFn),
    ]);

    const resolvedItems = audited.filter((a) => a.resolved);
    if (resolvedItems.length === 0) {
      return {
        ok: false,
        field: "prescriptionText",
        reason: `Could not resolve any medicines in NIH RxNav from "${prescriptionText}". Try real drug names like Lipitor 10mg, Crestor 10mg, Plavix 75mg, or Synthroid 100mcg.`,
      };
    }

    this.rxText = String(prescriptionText).trim();
    this.city = cleanCity;
    if (privateAllergies !== undefined) {
      this.privateAllergies = String(privateAllergies || "").trim();
    }
    this.decodedItems = audited;
    this.safetyAlerts = RxTruthGuard.analyzeBasketSafety(resolvedItems, this.privateAllergies);
    this.pharmacies = pharmacies;
    this.lastAuditAt = new Date().toISOString();
    this.version += 1;
    this.renderAll();

    return {
      ok: true,
      version: this.version,
      resolvedCount: resolvedItems.length,
      state: this.getState(),
      sly_data: this.privateAllergies
        ? { private_safety_note: `Local Allergy Guard active (${this.privateAllergies})` }
        : undefined,
    };
  }

  /**
   * Spec §7 Adaptive UI mode toggle (undoable write).
   */
  setUiMode(mode) {
    this.clearErrors();
    if (mode !== "standard" && mode !== "senior_accessible") {
      return { ok: false, field: "mode", reason: 'Mode must be "standard" or "senior_accessible".' };
    }
    this.uiMode = mode;
    this.version += 1;
    this.renderAll();
    return { ok: true, version: this.version, uiMode: this.uiMode };
  }

  /**
   * Read-only validation check before sealing an irreversible doctor/pharmacist packet.
   */
  checkSealPacket(args) {
    const label = String(args?.packetLabel || "").trim();
    if (label.length < 3 || label.length > 90) {
      return { ok: false, field: "packetLabel", reason: "Packet label must be 3 to 90 characters." };
    }
    if (this.decodedItems.filter((i) => i.resolved).length === 0) {
      return {
        ok: false,
        field: "prescriptionText",
        reason: "Audit at least one medication first before sealing a Doctor & Pharmacist Verification Packet.",
      };
    }
    if (typeof args?.expectedVersion !== "number" || args.expectedVersion !== this.version) {
      return {
        ok: false,
        field: "expectedVersion",
        reason: `Version mismatch: expected ${this.version}, got ${args?.expectedVersion}. Read state again in this turn.`,
      };
    }
    const state = this.getState();
    return {
      ok: true,
      packetLabel: label,
      expectedVersion: this.version,
      medsCount: this.decodedItems.filter((i) => i.resolved).length,
      ntiHolds: state.totals.ntiHoldsCount,
      estimatedSavingsUsd: state.totals.estimatedMonthlySavingsUsd,
    };
  }

  /**
   * Irreversible human-confirmed action: computes tamper-evident Web Crypto SHA-256 packet
   * (no external network fetches inside irreversible call, keeping Stage 1 checks clean).
   */
  async sealDoctorPacket(args) {
    this.clearErrors();
    const check = this.checkSealPacket(args);
    if (!check.ok) return check;

    const payload = {
      label: check.packetLabel,
      city: this.city,
      sealedAt: new Date().toISOString(),
      items: this.decodedItems
        .filter((d) => d.resolved)
        .map((d) => ({
          medicine: d.normalizedName,
          salts: d.activeSalts,
          status: d.status,
          brandUnitUsd: d.brandUnitUsd,
          genericUnitUsd: d.genericUnitUsd,
        })),
      safetyAlerts: this.safetyAlerts.map((a) => a.message),
    };
    const sha256 = await RxTruthGuard.computeSha256Hex(payload);
    const pin = `PIN-${sha256.slice(0, 6).toUpperCase()}`;
    const packet = {
      id: `PKT-${String(this.packets.length + 1).padStart(3, "0")}`,
      label: check.packetLabel,
      sha256,
      shortHash: sha256.slice(0, 16),
      medsCount: check.medsCount,
      ntiHolds: check.ntiHolds,
      estimatedSavingsUsd: check.estimatedSavingsUsd,
      sealedAt: payload.sealedAt,
    };
    this.packets.push(packet);
    this.version += 1;
    this.renderAll();

    return {
      ok: true,
      version: this.version,
      packet,
      sly_data: {
        packet_pin: `${packet.id}:${pin}`,
      },
    };
  }

  readSummaryAloud() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const state = this.getState();
    const text =
      state.decodedItems.length === 0
        ? "No prescription analyzed yet. Paste your medicines above and press Audit Prescription."
        : `RxTruth summary for ${state.decodedItems.length} medicines. Estimated 30 day savings with safe FDA AB generics is ${state.totals.estimatedMonthlySavingsUsd} dollars. Doctor hold warnings: ${state.totals.ntiHoldsCount}. Safety alerts: ${state.safetyAlerts.length}.`;
    const utter = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utter);
  }

  clearErrors() {
    if (typeof document === "undefined") return;
    const e1 = document.querySelector("#rx-error");
    if (e1) e1.textContent = "";
    const e2 = document.querySelector("#seal-error");
    if (e2) e2.textContent = "";
  }

  showError(selector, msg) {
    if (typeof document === "undefined") return;
    const el = document.querySelector(selector);
    if (el) el.textContent = msg;
  }

  renderAll() {
    if (typeof document === "undefined") return;
    document.body.setAttribute("data-ui-mode", this.uiMode);

    const modeBtn = document.querySelector("#toggle-ui-mode");
    if (modeBtn) {
      modeBtn.textContent =
        this.uiMode === "senior_accessible"
          ? "Switch to Standard Clinical Dashboard"
          : "Switch to Senior Large-Print Mode";
    }

    const state = this.getState();
    const kpiSav = document.querySelector("#kpi-savings");
    const kpiHolds = document.querySelector("#kpi-holds");
    const kpiAlerts = document.querySelector("#kpi-alerts");
    if (kpiSav) kpiSav.textContent = `$${state.totals.estimatedMonthlySavingsUsd.toFixed(2)}`;
    if (kpiHolds) kpiHolds.textContent = String(state.totals.ntiHoldsCount);
    if (kpiAlerts) kpiAlerts.textContent = String(state.safetyAlerts.length);

    const badge = document.querySelector("#rxtruth-badge");
    if (badge) {
      badge.setAttribute("saved-usd", String(state.totals.estimatedMonthlySavingsUsd.toFixed(2)));
      badge.setAttribute("nti-holds", String(state.totals.ntiHoldsCount));
      badge.setAttribute("sly-protected", "true");
      badge.setAttribute("ui-mode", this.uiMode);
    }

    this.renderMatrix(state);
    this.renderAlerts(state);
    this.renderPharmacies(state);
    this.renderPackets(state);
  }

  renderMatrix(state) {
    const container = document.querySelector("#audit-matrix");
    if (!container) return;
    container.replaceChildren();
    if (this.decodedItems.length === 0) {
      container.textContent =
        "Click a real prescription preset or enter your medicines above to decode chemical salts, verify FDA AB generics, and pull official CMS NADAC prices.";
      return;
    }

    for (const item of this.decodedItems) {
      const card = document.createElement("article");
      card.className = `med-card status-${(item.status || "unresolved").toLowerCase()}`;

      const h3 = document.createElement("h3");
      h3.textContent = item.resolved
        ? `${item.normalizedName} → Salt: ${item.activeSalts.join(" + ")} (RxCUI ${item.rxcui})`
        : `${item.raw} — Unresolved`;

      card.append(h3);
      if (!item.resolved) {
        const err = document.createElement("p");
        err.textContent = item.error || "Not found in NIH RxNav.";
        card.append(err);
        container.append(card);
        continue;
      }

      const tag = document.createElement("p");
      tag.className = "status-tag";
      tag.textContent =
        item.status === "NTI_DOCTOR_HOLD"
          ? "DOCTOR HOLD (NTI): Do NOT auto-switch brand without physician sign-off"
          : item.status === "VERIFY_RELEASE_MATCH"
            ? `VERIFY RELEASE FORM (${item.releaseForm}): Match exact ${item.releaseForm} generic only`
            : "SAFE CANDIDATE: FDA AB-Rated Bioequivalent Generic Available";

      const price = document.createElement("p");
      if (item.brandUnitUsd && item.genericUnitUsd) {
        price.textContent = `30-day qty: ${item.totalUnitsNeeded} units | NADAC Brand: $${item.brandUnitUsd.toFixed(4)}/unit ($${item.brandMonthlyUsd}) → Generic: $${item.genericUnitUsd.toFixed(4)}/unit ($${item.genericMonthlyUsd}) | Save $${item.potentialSavingsUsd}`;
      } else if (item.genericUnitUsd) {
        price.textContent = `Qty: ${item.totalUnitsNeeded} units | NADAC Generic price: $${item.genericUnitUsd.toFixed(4)}/unit ($${item.genericMonthlyUsd})`;
      } else {
        price.textContent = `Qty: ${item.totalUnitsNeeded} units | No exact CMS NADAC NDC price match returned for this query.`;
      }

      const meta = document.createElement("p");
      meta.textContent = `FDA AB Sponsors: ${item.abManufacturers.length ? item.abManufacturers.join(", ") : "None sampled"} | FDA Recalls: ${item.recallCount} | Shortage: ${item.activeShortage ? "YES" : "None flagged"}`;

      card.append(tag, price, meta);
      if (item.ntiReason) {
        const nti = document.createElement("p");
        nti.className = "nti-note";
        nti.textContent = item.ntiReason;
        card.append(nti);
      }
      container.append(card);
    }
  }

  renderAlerts(state) {
    const ul = document.querySelector("#safety-alerts-list");
    if (!ul) return;
    ul.replaceChildren();
    if (state.safetyAlerts.length === 0) {
      const li = document.createElement("li");
      li.textContent =
        this.decodedItems.length > 0
          ? "No duplicate salts, therapeutic class overlaps, or local allergy conflicts flagged."
          : "Run an audit to check duplicate salts, FDA label interactions, and browser-local sly_data allergies.";
      ul.append(li);
      return;
    }
    for (const a of state.safetyAlerts) {
      const li = document.createElement("li");
      li.className = `alert-${a.severity.toLowerCase()}`;
      li.textContent = `[${a.severity}] ${a.message}`;
      ul.append(li);
    }
  }

  renderPharmacies(state) {
    const ul = document.querySelector("#pharmacy-list");
    if (!ul) return;
    ul.replaceChildren();
    if (state.nearbyPharmacies.length === 0) {
      const li = document.createElement("li");
      li.textContent = `No OpenStreetMap pharmacies loaded yet for ${state.city}.`;
      ul.append(li);
      return;
    }
    for (const p of state.nearbyPharmacies) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = p.osmUrl;
      link.textContent = p.name;
      li.append(link, ` — ${p.address}`);
      ul.append(li);
    }
  }

  renderPackets(state) {
    const ul = document.querySelector("#packet-list");
    if (!ul) return;
    ul.replaceChildren();
    if (this.packets.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No Doctor & Pharmacist Verification Packets sealed yet.";
      ul.append(li);
      return;
    }
    for (const pkt of this.packets) {
      const li = document.createElement("li");
      li.textContent = `${pkt.id} (${pkt.label}) — SHA-256: ${pkt.shortHash}… | Meds: ${pkt.medsCount} | NTI Holds: ${pkt.ntiHolds} | Est. Savings: $${pkt.estimatedSavingsUsd}`;
      ul.append(li);
    }
  }
}

export class App {
  static page = new RxTruthPage();
}

if (typeof document !== "undefined") {
  App.page.initDom();
}
