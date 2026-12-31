import { createRequire } from "node:module";
import type { XMLParser } from "fast-xml-parser";

const load = createRequire(import.meta.url);

/** An XML parse function; fast-xml-parser loads on the first call to keep startup fast. */
export function xmlParser(alwaysArray: readonly string[] = []): (xml: string) => unknown {
  const arrays = new Set(alwaysArray);
  let parser: XMLParser | undefined;
  return (xml) => {
    parser ??= new (load("fast-xml-parser") as typeof import("fast-xml-parser")).XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_",
      removeNSPrefix: true,
      parseAttributeValue: false,
      trimValues: true,
      processEntities: true,
      isArray: (name) => arrays.has(name),
    });
    return parser.parse(xml);
  };
}
