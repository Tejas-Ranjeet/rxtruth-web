import { App } from "./js/app.js";

class RxTruthActions {
  static registerActions(actions) {
    actions.register(RxTruthActions.getRxStateAction());
    actions.register(RxTruthActions.decodeAndAuditAction());
    actions.register(RxTruthActions.setUiModeAction());
    actions.register(RxTruthActions.sealDoctorPacketAction());
  }

  static getRxStateAction() {
    return {
      name: "get_rx_state",
      description:
        "Read the current prescription audit matrix, active chemical salts, CMS NADAC brand vs generic savings, NTI doctor hold flags, adversarial safety alerts, real OpenStreetMap local pharmacies, partner links, UI mode, and current version. Call this before answering about the prescription or sealing a verification packet, and again in each turn that needs the current version.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => App.page.getState(),
    };
  }

  static decodeAndAuditAction() {
    return {
      name: "decode_and_audit_rx",
      description:
        "Call it only when the visitor asks to decode or audit a prescription or city. Parses medicine names and dosing shorthand, queries live NIH RxNav, CMS Medicaid NADAC, FDA Drugs@FDA AB ratings, openFDA labels/recalls/shortages, and OpenStreetMap pharmacies, detects duplicate salts and NTI safety holds, and updates the visible page matrix and version.",
      effect: "write",
      slyData: {
        reads: ["private_allergies"],
        writes: ["private_safety_note"],
      },
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["prescriptionText", "city"],
        properties: {
          prescriptionText: {
            type: "string",
            minLength: 2,
            maxLength: 600,
            default: "Lipitor 10mg 0-0-1 x 30, Plavix 75mg OD x 30, Synthroid 100mcg OD x 30",
            description: "Comma or newline separated real medicine names and dosing instructions.",
          },
          city: {
            type: "string",
            minLength: 2,
            maxLength: 80,
            default: "Boston",
            description: "City or neighborhood to look up real nearby pharmacies.",
          },
          privateAllergies: {
            type: "string",
            maxLength: 160,
            description: "Optional allergy keywords kept in browser-local sly_data only.",
          },
        },
      },
      execute: async (args, context) =>
        App.page.runLiveAudit({
          prescriptionText: args.prescriptionText,
          city: args.city,
          privateAllergies: args.privateAllergies ?? context?.slyData?.private_allergies,
        }),
    };
  }

  static setUiModeAction() {
    return {
      name: "set_ui_mode",
      description:
        'Call it only when the visitor asks to simplify the page or switch display modes. Sets the page UI to "standard" or "senior_accessible" (large high-contrast accessible layout). Returns updated version.',
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["mode"],
        properties: {
          mode: {
            type: "string",
            enum: ["standard", "senior_accessible"],
            description: 'Target adaptive UI mode: "standard" or "senior_accessible".',
          },
        },
      },
      execute: (args) => App.page.setUiMode(args.mode),
    };
  }

  static sealDoctorPacketAction() {
    return {
      name: "seal_doctor_packet",
      description:
        "Cryptographically seal (SHA-256) the audited prescription summary, NTI hold alerts, and safe AB-rated generic candidates into a Verification Packet for the visitor's doctor or pharmacist. In the turn you call it, first call website_get_rx_state and wait for its result: this needs its current version, and results from earlier turns are not kept. The browser asks the visitor to confirm. Keeps a private packet PIN in sly_data.",
      effect: "irreversible",
      slyData: {
        writes: ["packet_pin"],
      },
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["packetLabel", "expectedVersion"],
        properties: {
          packetLabel: {
            type: "string",
            minLength: 3,
            maxLength: 90,
            default: "Monthly Rx Generic & Safety Check",
            description: "Short title for the sealed Doctor & Pharmacist Verification Packet.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 1,
            description: "The latest version in this turn from website_get_rx_state or website_decode_and_audit_rx.",
          },
        },
      },
      execute: async (args) => App.page.sealDoctorPacket(args),
    };
  }
}

export const registerActions = RxTruthActions.registerActions;
