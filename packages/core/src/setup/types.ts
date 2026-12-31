import type { VendorIdp, Verification } from "../catalog/types.js";

export type SetupProtocol = "saml" | "oidc";

/** OIDC client types; they decide whether the app gets a client secret. */
export type OidcAppType = "web" | "spa" | "native";

/** What a step is for. Steps run in the order the guide lists them (the console's own order). */
export type SetupPhase = "create" | "configure" | "assign" | "handoff" | "test";

/** Fills the placeholders in a guide's steps ({{acsUrl}}, {{spEntityId}} ...). */
export interface AppSpec {
  appName?: string;
  /** SAML: the SP entity ID (the IdP sends it as the assertion's Audience). */
  spEntityId?: string;
  acsUrl?: string;
  /** SAML: optional SP sign-on URL (starts SP-initiated sign-in). */
  signOnUrl?: string;
  /** SAML: the NameID format the SP expects, as a URN. */
  nameIdFormat?: string;
  attributes?: string[];
  redirectUris?: string[];
  appType?: OidcAppType;
}

export type AppField = keyof AppSpec;

export interface SetupStep {
  phase: SetupPhase;
  /** Who does the step: the IdP admin, or whoever configures the app (SP). */
  side: "idp" | "sp";
  /**
   * Imperative and specific. May hold {{placeholders}} for AppSpec fields.
   * Text inside [[...]] is dropped when a placeholder in it has no value.
   */
  action: string;
  /** Console path, segments joined by " > ". May hold {{appName}}. */
  menuPath?: string;
  /** true only if the path is stated in the guide's (or step's) source page; true when no menuPath. */
  pathConfirmed: boolean;
  /** Required when pathConfirmed is false; otherwise an optional caveat. */
  note?: string;
  /** Only when the step comes from a different page than the guide. */
  sourceUrl?: string;
  /** AppSpec fields this step needs (used to list missing inputs). */
  uses?: AppField[];
  /** Only for this OIDC app type (for example, client secrets are for web apps). */
  onlyFor?: OidcAppType[];
}

export interface HandoffValue {
  idpLabel: string;
  spMeaning: string;
  where: string;
  /** Treat as a secret: never paste it into chat or tickets. */
  secret?: boolean;
  onlyFor?: OidcAppType[];
}

/** Where an IdP usually takes an attribute's value from. */
export interface ClaimSource {
  /** Names apps use for the attribute; compared without case, spaces, "-", "_" or ".". */
  names: string[];
  /** The source as the IdP's console shows it: a user attribute, or the option that adds the claim. */
  source: string;
  note?: string;
}

/** A rule a vendor page states about an input value; preflight enforces it. */
export interface VendorRule {
  field: AppField;
  check: "https" | "no-underscore" | "absolute-uri" | "no-wildcard";
  message: string;
  sourceUrl?: string;
}

export interface SetupGuide {
  id: `${VendorIdp}-${SetupProtocol}`;
  idp: VendorIdp;
  protocol: SetupProtocol;
  title: string;
  /** Least-privileged admin role the source names, if it names one. */
  adminRole?: string;
  sourceUrl: string;
  extraSourceUrls?: string[];
  verification: Verification;
  /** The vendor's own field names for the AppSpec values. */
  fieldNames: Partial<Record<AppField, string>>;
  /** AppSpec fields the guide cannot do without. */
  requires: AppField[];
  steps: SetupStep[];
  handoff: HandoffValue[];
  rules: VendorRule[];
  /** Suggested sources for common attributes, and for an emailAddress NameID. */
  claimSources?: {
    /** Vendor page that documents these source attributes. */
    sourceUrl: string;
    /** What the console calls the NameID claim. */
    nameIdClaim: string;
    /** Applies to every claim (for example, how to get short claim names). */
    note?: string;
    email: ClaimSource;
    others: ClaimSource[];
  };
  limits?: string[];
}
