import { RxTruthGuard } from "../sdk/rxtruth-guard.js";
import { RxTruthPage } from "../js/app.js";
import { trustedHtml } from "../runtime/trusted-types.js";

/**
 * Public read-only bridge exposed by RxTruth so external Open Agentic Websites
 * can inspect supported presets, NTI guarded salts, and live API endpoints without
 * ever accessing any visitor's private prescription or allergy sly_data.
 */
class RxTruthBridgeActions {
  static EVERY_SITE = ["*"];
  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(RxTruthBridgeActions.getRxStateAction());
  }

  static getRxStateAction() {
    return {
      name: "get_rx_state",
      description:
        "Read RxTruth's public sample presets, Narrow Therapeutic Index (NTI) safety list, and partner desk links. Excludes any visitor prescription or private sly_data.",
      effect: "read",
      availability: "bridge",
      callerOrigins: RxTruthBridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: RxTruthBridgeActions.readPublicState,
    };
  }

  static async readPublicState() {
    let partnerLinks = {
      bioequivDesk: "http://localhost:8081/",
      pharmacySentinel: "http://[::1]:8083/",
    };
    if (typeof DOMParser !== "undefined") {
      try {
        const res = await fetch(RxTruthBridgeActions.PAGE);
        if (res.ok) {
          const doc = new DOMParser().parseFromString(trustedHtml(await res.text()), "text/html");
          const base = doc.createElement("base");
          base.href = RxTruthBridgeActions.PAGE;
          doc.head.prepend(base);
          const b = doc.querySelector("#partner-bioequiv-link");
          const p = doc.querySelector("#partner-pharmacy-link");
          partnerLinks = {
            bioequivDesk: b?.href || partnerLinks.bioequivDesk,
            pharmacySentinel: p?.href || partnerLinks.pharmacySentinel,
          };
        }
      } catch {
        // Keep fallback URLs.
      }
    }
    return {
      siteName: "RxTruth — Live Prescription Salt, Safety & Price Truth Mesh",
      presets: RxTruthPage.PRESETS.map((p) => ({ id: p.id, label: p.label, city: p.city })),
      ntiGuardedSalts: RxTruthGuard.NTI_RULES.map((r) => r.salt),
      partnerLinks,
    };
  }
}

export const registerActions = RxTruthBridgeActions.registerActions;
