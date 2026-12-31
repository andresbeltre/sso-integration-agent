import { xmlParser } from "./xml.js";

export interface SamlSubject {
  nameId: string | null;
  nameIdFormat: string | null;
  confirmationMethod: string | null;
  confirmationNotOnOrAfter: string | null;
  confirmationRecipient: string | null;
}

export interface SamlConditions {
  notBefore: string | null;
  notOnOrAfter: string | null;
  audiences: string[];
}

export interface SamlAuthnStatement {
  authnInstant: string | null;
  sessionNotOnOrAfter: string | null;
  authnContextClassRef: string | null;
}

export interface ParsedSamlAssertion {
  id: string | null;
  issuer: string | null;
  issueInstant: string | null;
  subject: SamlSubject;
  conditions: SamlConditions;
  authnStatement: SamlAuthnStatement | null;
  attributes: Record<string, string[]>;
  isSigned: boolean;
}

export interface ParsedSamlResponse {
  type: "response" | "assertion";
  id: string | null;
  issuer: string | null;
  issueInstant: string | null;
  statusCode: string | null;
  statusMessage: string | null;
  destination: string | null;
  inResponseTo: string | null;
  assertions: ParsedSamlAssertion[];
  isSigned: boolean;
  parseErrors: string[];
}

const parseXml = xmlParser([
  "Attribute",
  "AttributeValue",
  "AudienceRestriction",
  "Audience",
  "KeyDescriptor",
  "SingleSignOnService",
  "SingleLogoutService",
  "AssertionConsumerService",
  "NameIDFormat",
  "RequestedAttribute",
]);

function getText(val: unknown): string | null {
  if (val === null || val === undefined) return null;
  if (typeof val === "string") return val.trim() || null;
  if (typeof val === "number") return String(val);
  if (typeof val === "object") {
    const obj = val as Record<string, unknown>;
    if ("#text" in obj) return getText(obj["#text"]);
  }
  return null;
}

function getAttributeValues(val: unknown): string[] {
  if (val === null || val === undefined) return [];
  if (typeof val === "string") return val ? [val] : [];
  if (typeof val === "number") return [String(val)];
  if (Array.isArray(val)) return val.flatMap(getAttributeValues);
  if (typeof val === "object") {
    const obj = val as Record<string, unknown>;
    if ("#text" in obj) return getAttributeValues(obj["#text"]);
  }
  return [];
}

function extractAttributes(attrStmt: unknown): Record<string, string[]> {
  if (!attrStmt || typeof attrStmt !== "object") return {};
  const stmt = attrStmt as Record<string, unknown>;
  const attrs = stmt["Attribute"];
  if (!Array.isArray(attrs)) return {};

  const result: Record<string, string[]> = {};
  for (const attr of attrs) {
    if (typeof attr !== "object" || attr === null) continue;
    const a = attr as Record<string, unknown>;
    const name =
      (a["@_Name"] as string | undefined) ??
      (a["@_FriendlyName"] as string | undefined) ??
      "(unnamed)";
    result[name] = getAttributeValues(a["AttributeValue"]);
  }
  return result;
}

function parseAssertion(node: Record<string, unknown>): ParsedSamlAssertion {
  const subject = (node["Subject"] as Record<string, unknown> | undefined) ?? {};
  const nameIdNode = subject["NameID"];
  const subjectConfirmation = subject["SubjectConfirmation"] as
    | Record<string, unknown>
    | undefined;
  const confirmationData = subjectConfirmation?.["SubjectConfirmationData"] as
    | Record<string, unknown>
    | undefined;

  const conditions = (node["Conditions"] as Record<string, unknown> | undefined) ?? {};
  const audienceRestrictions = (conditions["AudienceRestriction"] as unknown[]) ?? [];
  const audiences = audienceRestrictions.flatMap((ar) => {
    if (typeof ar !== "object" || ar === null) return [];
    const a = ar as Record<string, unknown>;
    const aud = a["Audience"];
    if (Array.isArray(aud)) return aud.map((v) => getText(v)).filter((v): v is string => v !== null);
    const t = getText(aud);
    return t ? [t] : [];
  });

  const authnStmt = node["AuthnStatement"] as Record<string, unknown> | undefined;
  const authnCtx = authnStmt?.["AuthnContext"] as Record<string, unknown> | undefined;

  const attrStmtRaw = node["AttributeStatement"];
  const attributes = Array.isArray(attrStmtRaw)
    ? Object.assign({}, ...attrStmtRaw.map(extractAttributes))
    : extractAttributes(attrStmtRaw);

  return {
    id: (node["@_ID"] as string | undefined) ?? null,
    issuer: getText(node["Issuer"]),
    issueInstant: (node["@_IssueInstant"] as string | undefined) ?? null,
    subject: {
      nameId: getText(nameIdNode),
      nameIdFormat:
        typeof nameIdNode === "object" && nameIdNode !== null
          ? ((nameIdNode as Record<string, unknown>)["@_Format"] as string | undefined) ?? null
          : null,
      confirmationMethod:
        (subjectConfirmation?.["@_Method"] as string | undefined) ?? null,
      confirmationNotOnOrAfter:
        (confirmationData?.["@_NotOnOrAfter"] as string | undefined) ?? null,
      confirmationRecipient:
        (confirmationData?.["@_Recipient"] as string | undefined) ?? null,
    },
    conditions: {
      notBefore: (conditions["@_NotBefore"] as string | undefined) ?? null,
      notOnOrAfter: (conditions["@_NotOnOrAfter"] as string | undefined) ?? null,
      audiences,
    },
    authnStatement: authnStmt
      ? {
          authnInstant: (authnStmt["@_AuthnInstant"] as string | undefined) ?? null,
          sessionNotOnOrAfter:
            (authnStmt["@_SessionNotOnOrAfter"] as string | undefined) ?? null,
          authnContextClassRef: getText(authnCtx?.["AuthnContextClassRef"]),
        }
      : null,
    attributes,
    isSigned: "Signature" in node,
  };
}

export function decodeBase64Saml(base64: string): string {
  return Buffer.from(base64.replace(/\s/g, ""), "base64").toString("utf-8");
}

/** Parses a Response or a standalone Assertion. Never throws: errors go in `parseErrors`. */
export function parseSamlXml(xml: string): ParsedSamlResponse {
  const errors: string[] = [];
  let parsed: Record<string, unknown>;

  try {
    parsed = parseXml(xml) as Record<string, unknown>;
  } catch (err) {
    return {
      type: "response",
      id: null,
      issuer: null,
      issueInstant: null,
      statusCode: null,
      statusMessage: null,
      destination: null,
      inResponseTo: null,
      assertions: [],
      isSigned: false,
      parseErrors: [`XML parse failed: ${String(err)}`],
    };
  }

  const responseNode = (parsed["Response"] ?? parsed["AuthnResponse"]) as
    | Record<string, unknown>
    | undefined;
  const standaloneAssertion = parsed["Assertion"] as Record<string, unknown> | undefined;

  if (standaloneAssertion) {
    let assertion: ParsedSamlAssertion;
    try {
      assertion = parseAssertion(standaloneAssertion);
    } catch (err) {
      errors.push(`Assertion parse failed: ${String(err)}`);
      assertion = {
        id: null, issuer: null, issueInstant: null,
        subject: { nameId: null, nameIdFormat: null, confirmationMethod: null, confirmationNotOnOrAfter: null, confirmationRecipient: null },
        conditions: { notBefore: null, notOnOrAfter: null, audiences: [] },
        authnStatement: null, attributes: {}, isSigned: false,
      };
    }
    return {
      type: "assertion",
      id: assertion.id,
      issuer: assertion.issuer,
      issueInstant: assertion.issueInstant,
      statusCode: null,
      statusMessage: null,
      destination: null,
      inResponseTo: null,
      assertions: [assertion],
      isSigned: assertion.isSigned,
      parseErrors: errors,
    };
  }

  if (!responseNode) {
    return {
      type: "response",
      id: null, issuer: null, issueInstant: null,
      statusCode: null, statusMessage: null,
      destination: null, inResponseTo: null,
      assertions: [], isSigned: false,
      parseErrors: ["No <Response> or <Assertion> root element found"],
    };
  }

  const statusNode = responseNode["Status"] as Record<string, unknown> | undefined;
  const statusCodeNode = statusNode?.["StatusCode"] as Record<string, unknown> | undefined;
  const statusMessageNode = statusNode?.["StatusMessage"];

  const assertionRaw = responseNode["Assertion"];
  const assertionNodes: Record<string, unknown>[] = Array.isArray(assertionRaw)
    ? assertionRaw
    : assertionRaw
    ? [assertionRaw as Record<string, unknown>]
    : [];

  const assertions: ParsedSamlAssertion[] = [];
  for (const node of assertionNodes) {
    try {
      assertions.push(parseAssertion(node));
    } catch (err) {
      errors.push(`Assertion parse failed: ${String(err)}`);
    }
  }

  return {
    type: "response",
    id: (responseNode["@_ID"] as string | undefined) ?? null,
    issuer: getText(responseNode["Issuer"]),
    issueInstant: (responseNode["@_IssueInstant"] as string | undefined) ?? null,
    statusCode: (statusCodeNode?.["@_Value"] as string | undefined) ?? null,
    statusMessage: getText(statusMessageNode),
    destination: (responseNode["@_Destination"] as string | undefined) ?? null,
    inResponseTo: (responseNode["@_InResponseTo"] as string | undefined) ?? null,
    assertions,
    isSigned: "Signature" in responseNode,
    parseErrors: errors,
  };
}
