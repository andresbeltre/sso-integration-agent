#!/usr/bin/env node
import { createRequire as __createRequire } from "node:module"; const require = __createRequire(import.meta.url);
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// node_modules/.pnpm/fast-xml-parser@5.12.2/node_modules/fast-xml-parser/lib/fxp.cjs
var require_fxp = __commonJS({
  "node_modules/.pnpm/fast-xml-parser@5.12.2/node_modules/fast-xml-parser/lib/fxp.cjs"(exports, module) {
    (() => {
      "use strict";
      var t = { d: (e2, n2) => {
        for (var i2 in n2) t.o(n2, i2) && !t.o(e2, i2) && Object.defineProperty(e2, i2, { enumerable: true, get: n2[i2] });
      }, o: (t2, e2) => Object.prototype.hasOwnProperty.call(t2, e2), r: (t2) => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(t2, "__esModule", { value: true });
      } }, e = {};
      t.r(e), t.d(e, { XMLBuilder: () => $e, XMLParser: () => ce, XMLValidator: () => Oe });
      const n = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", i = new RegExp("^[" + n + "][" + n + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), r = function(t2) {
        return !(null == i.exec(t2));
      }, s = ["hasOwnProperty", "toString", "valueOf", "__defineGetter__", "__defineSetter__", "__lookupGetter__", "__lookupSetter__"], o = ["__proto__", "constructor", "prototype"], a = { allowBooleanAttributes: false, unpairedTags: [] };
      function l(t2, e2) {
        e2 = Object.assign({}, a, e2);
        const n2 = [];
        let i2 = false, r2 = false;
        "\uFEFF" === t2[0] && (t2 = t2.substr(1));
        for (let s2 = 0; s2 < t2.length; s2++) if ("<" === t2[s2] && "?" === t2[s2 + 1]) {
          if (s2 += 2, s2 = p(t2, s2), s2.err) return s2;
        } else {
          if ("<" !== t2[s2]) {
            if (c(t2[s2])) continue;
            return x("InvalidChar", "char '" + t2[s2] + "' is not expected.", N(t2, s2));
          }
          {
            let o2 = s2;
            if (s2++, "!" === t2[s2]) {
              s2 = h(t2, s2);
              continue;
            }
            {
              let a2 = false;
              "/" === t2[s2] && (a2 = true, s2++);
              let l2 = "";
              for (; s2 < t2.length && ">" !== t2[s2] && " " !== t2[s2] && "	" !== t2[s2] && "\n" !== t2[s2] && "\r" !== t2[s2]; s2++) l2 += t2[s2];
              if (l2 = l2.trim(), "/" === l2[l2.length - 1] && (l2 = l2.substring(0, l2.length - 1), s2--), !y(l2)) {
                let e3;
                return e3 = 0 === l2.trim().length ? "Invalid space after '<'." : "Tag '" + l2 + "' is an invalid name.", x("InvalidTag", e3, N(t2, s2));
              }
              const d2 = f(t2, s2);
              if (false === d2) return x("InvalidAttr", "Attributes for '" + l2 + "' have open quote.", N(t2, s2));
              let u2 = d2.value;
              if (s2 = d2.index, "/" === u2[u2.length - 1]) {
                const n3 = s2 - u2.length;
                u2 = u2.substring(0, u2.length - 1);
                const r3 = g(u2, e2);
                if (true !== r3) return x(r3.err.code, r3.err.msg, N(t2, n3 + r3.err.line));
                i2 = true;
              } else if (a2) {
                if (!d2.tagClosed) return x("InvalidTag", "Closing tag '" + l2 + "' doesn't have proper closing.", N(t2, s2));
                if (u2.trim().length > 0) return x("InvalidTag", "Closing tag '" + l2 + "' can't have attributes or invalid starting.", N(t2, o2));
                if (0 === n2.length) return x("InvalidTag", "Closing tag '" + l2 + "' has not been opened.", N(t2, o2));
                {
                  const e3 = n2.pop();
                  if (l2 !== e3.tagName) {
                    let n3 = N(t2, e3.tagStartPos);
                    return x("InvalidTag", "Expected closing tag '" + e3.tagName + "' (opened in line " + n3.line + ", col " + n3.col + ") instead of closing tag '" + l2 + "'.", N(t2, o2));
                  }
                  0 == n2.length && (r2 = true);
                }
              } else {
                const a3 = g(u2, e2);
                if (true !== a3) return x(a3.err.code, a3.err.msg, N(t2, s2 - u2.length + a3.err.line));
                if (true === r2) return x("InvalidXml", "Multiple possible root nodes found.", N(t2, s2));
                -1 !== e2.unpairedTags.indexOf(l2) || n2.push({ tagName: l2, tagStartPos: o2 }), i2 = true;
              }
              for (s2++; s2 < t2.length; s2++) if ("<" === t2[s2]) {
                if ("!" === t2[s2 + 1]) {
                  s2++, s2 = h(t2, s2);
                  continue;
                }
                if ("?" !== t2[s2 + 1]) break;
                if (s2 = p(t2, ++s2), s2.err) return s2;
              } else if ("&" === t2[s2]) {
                const e3 = m(t2, s2);
                if (-1 == e3) return x("InvalidChar", "char '&' is not expected.", N(t2, s2));
                s2 = e3;
              } else if (true === r2 && !c(t2[s2])) return x("InvalidXml", "Extra text at the end", N(t2, s2));
              "<" === t2[s2] && s2--;
            }
          }
        }
        return i2 ? 1 == n2.length ? x("InvalidTag", "Unclosed tag '" + n2[0].tagName + "'.", N(t2, n2[0].tagStartPos)) : !(n2.length > 0) || x("InvalidXml", "Invalid '" + JSON.stringify(n2.map((t3) => t3.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 }) : x("InvalidXml", "Start tag expected.", 1);
      }
      function c(t2) {
        return " " === t2 || "	" === t2 || "\n" === t2 || "\r" === t2;
      }
      function p(t2, e2) {
        const n2 = e2;
        for (; e2 < t2.length; e2++) if ("?" == t2[e2] || " " == t2[e2]) {
          const i2 = t2.substr(n2, e2 - n2);
          if (e2 > 5 && "xml" === i2) return x("InvalidXml", "XML declaration allowed only at the start of the document.", N(t2, e2));
          if ("?" == t2[e2] && ">" == t2[e2 + 1]) {
            e2++;
            break;
          }
          continue;
        }
        return e2;
      }
      function h(t2, e2) {
        if (t2.length > e2 + 5 && "-" === t2[e2 + 1] && "-" === t2[e2 + 2]) {
          for (e2 += 3; e2 < t2.length; e2++) if ("-" === t2[e2] && "-" === t2[e2 + 1] && ">" === t2[e2 + 2]) {
            e2 += 2;
            break;
          }
        } else if (t2.length > e2 + 8 && "D" === t2[e2 + 1] && "O" === t2[e2 + 2] && "C" === t2[e2 + 3] && "T" === t2[e2 + 4] && "Y" === t2[e2 + 5] && "P" === t2[e2 + 6] && "E" === t2[e2 + 7]) {
          let n2 = 1;
          for (e2 += 8; e2 < t2.length; e2++) if ("<" === t2[e2]) n2++;
          else if (">" === t2[e2] && (n2--, 0 === n2)) break;
        } else if (t2.length > e2 + 9 && "[" === t2[e2 + 1] && "C" === t2[e2 + 2] && "D" === t2[e2 + 3] && "A" === t2[e2 + 4] && "T" === t2[e2 + 5] && "A" === t2[e2 + 6] && "[" === t2[e2 + 7]) {
          for (e2 += 8; e2 < t2.length; e2++) if ("]" === t2[e2] && "]" === t2[e2 + 1] && ">" === t2[e2 + 2]) {
            e2 += 2;
            break;
          }
        }
        return e2;
      }
      const d = '"', u = "'";
      function f(t2, e2) {
        let n2 = "", i2 = "", r2 = false;
        for (; e2 < t2.length; e2++) {
          if (t2[e2] === d || t2[e2] === u) "" === i2 ? i2 = t2[e2] : i2 !== t2[e2] || (i2 = "");
          else if (">" === t2[e2] && "" === i2) {
            r2 = true;
            break;
          }
          n2 += t2[e2];
        }
        return "" === i2 && { value: n2, index: e2, tagClosed: r2 };
      }
      function g(t2, e2) {
        const n2 = (function(t3) {
          const e3 = [], n3 = t3.length;
          let i3 = 0;
          for (; i3 < n3; ) {
            const r2 = i3;
            for (; i3 < n3 && c(t3[i3]); ) i3++;
            if (i3 >= n3) break;
            if ("=" === t3[i3]) {
              i3++;
              continue;
            }
            const s2 = t3.slice(r2, i3), o2 = i3;
            for (; i3 < n3 && !c(t3[i3]) && "=" !== t3[i3]; ) i3++;
            const a2 = t3.slice(o2, i3);
            let l2, p2, h2, d2 = i3;
            for (; d2 < n3 && c(t3[d2]); ) d2++;
            d2 < n3 && "=" === t3[d2] && (l2 = t3.slice(i3, d2 + 1), i3 = d2 + 1);
            let u2 = i3;
            for (; u2 < n3 && c(t3[u2]); ) u2++;
            if (u2 < n3 && ('"' === t3[u2] || "'" === t3[u2])) {
              const e4 = u2 + 1, n4 = t3.indexOf(t3[u2], e4);
              -1 !== n4 && (p2 = t3[u2], h2 = t3.slice(e4, n4), i3 = n4 + 1);
            }
            const f2 = { startIndex: r2 };
            f2[1] = s2, f2[2] = a2, f2[3] = l2, f2[4] = void 0 !== p2 || void 0, f2[5] = p2, f2[6] = h2, e3.push(f2);
          }
          return e3;
        })(t2), i2 = {};
        for (let t3 = 0; t3 < n2.length; t3++) {
          if (0 === n2[t3][1].length) return x("InvalidAttr", "Attribute '" + n2[t3][2] + "' has no space in starting.", E(n2[t3]));
          if (void 0 !== n2[t3][3] && void 0 === n2[t3][4]) return x("InvalidAttr", "Attribute '" + n2[t3][2] + "' is without value.", E(n2[t3]));
          if (void 0 === n2[t3][3] && !e2.allowBooleanAttributes) return x("InvalidAttr", "boolean attribute '" + n2[t3][2] + "' is not allowed.", E(n2[t3]));
          const r2 = n2[t3][2];
          if (!b(r2)) return x("InvalidAttr", "Attribute '" + r2 + "' is an invalid name.", E(n2[t3]));
          if (Object.prototype.hasOwnProperty.call(i2, r2)) return x("InvalidAttr", "Attribute '" + r2 + "' is repeated.", E(n2[t3]));
          i2[r2] = 1;
        }
        return true;
      }
      function m(t2, e2) {
        if (";" === t2[++e2]) return -1;
        if ("#" === t2[e2]) return (function(t3, e3) {
          let n3 = /\d/;
          for ("x" === t3[e3] && (e3++, n3 = /[\da-fA-F]/); e3 < t3.length; e3++) {
            if (";" === t3[e3]) return e3;
            if (!t3[e3].match(n3)) break;
          }
          return -1;
        })(t2, ++e2);
        let n2 = 0;
        for (; e2 < t2.length; e2++, n2++) if (!(t2[e2].match(/\w/) && n2 < 20)) {
          if (";" === t2[e2]) break;
          return -1;
        }
        return e2;
      }
      function x(t2, e2, n2) {
        return { err: { code: t2, msg: e2, line: n2.line || n2, col: n2.col } };
      }
      function b(t2) {
        return r(t2);
      }
      function y(t2) {
        return r(t2);
      }
      function N(t2, e2) {
        const n2 = t2.substring(0, e2).split(/\r?\n/);
        return { line: n2.length, col: n2[n2.length - 1].length + 1 };
      }
      function E(t2) {
        return t2.startIndex + t2[1].length;
      }
      const w = (t2) => s.includes(t2) ? "__" + t2 : t2, v = { preserveOrder: false, attributeNamePrefix: "@_", attributesGroupName: false, textNodeName: "#text", ignoreAttributes: true, removeNSPrefix: false, allowBooleanAttributes: false, parseTagValue: true, parseAttributeValue: false, trimValues: true, cdataPropName: false, numberParseOptions: { hex: true, leadingZeros: true, eNotation: true, unicode: false }, tagValueProcessor: function(t2, e2) {
        return e2;
      }, attributeValueProcessor: function(t2, e2) {
        return e2;
      }, stopNodes: [], alwaysCreateTextNode: false, isArray: () => false, commentPropName: false, unpairedTags: [], processEntities: true, htmlEntities: false, entityDecoder: null, ignoreDeclaration: false, ignorePiTags: false, transformTagName: false, transformAttributeName: false, updateTag: function(t2, e2, n2) {
        return t2;
      }, captureMetaData: false, maxNestedTags: 100, strictReservedNames: true, jPath: true, onDangerousProperty: w };
      function S2(t2, e2) {
        if ("string" != typeof t2) return;
        const n2 = t2.toLowerCase();
        if (s.some((t3) => n2 === t3.toLowerCase())) throw new Error(`[SECURITY] Invalid ${e2}: "${t2}" is a reserved JavaScript keyword that could cause prototype pollution`);
        if (o.some((t3) => n2 === t3.toLowerCase())) throw new Error(`[SECURITY] Invalid ${e2}: "${t2}" is a reserved JavaScript keyword that could cause prototype pollution`);
      }
      function A(t2, e2) {
        return "boolean" == typeof t2 ? { enabled: t2, maxEntitySize: 1e4, maxExpansionDepth: 1e4, maxTotalExpansions: 1 / 0, maxExpandedLength: 1e5, maxEntityCount: 1e3, allowedTags: null, tagFilter: null, appliesTo: "all" } : "object" == typeof t2 && null !== t2 ? { enabled: false !== t2.enabled, maxEntitySize: Math.max(1, t2.maxEntitySize ?? 1e4), maxExpansionDepth: Math.max(1, t2.maxExpansionDepth ?? 1e4), maxTotalExpansions: Math.max(1, t2.maxTotalExpansions ?? 1 / 0), maxExpandedLength: Math.max(1, t2.maxExpandedLength ?? 1e5), maxEntityCount: Math.max(1, t2.maxEntityCount ?? 1e3), allowedTags: t2.allowedTags ?? null, tagFilter: t2.tagFilter ?? null, appliesTo: t2.appliesTo ?? "all" } : A(true);
      }
      const T = function(t2) {
        const e2 = Object.assign({}, v, t2), n2 = [{ value: e2.attributeNamePrefix, name: "attributeNamePrefix" }, { value: e2.attributesGroupName, name: "attributesGroupName" }, { value: e2.textNodeName, name: "textNodeName" }, { value: e2.cdataPropName, name: "cdataPropName" }, { value: e2.commentPropName, name: "commentPropName" }];
        for (const { value: t3, name: e3 } of n2) t3 && S2(t3, e3);
        return null === e2.onDangerousProperty && (e2.onDangerousProperty = w), e2.processEntities = A(e2.processEntities, e2.htmlEntities), e2.unpairedTagsSet = new Set(e2.unpairedTags), e2.stopNodes && Array.isArray(e2.stopNodes) && (e2.stopNodes = e2.stopNodes.map((t3) => "string" == typeof t3 && t3.startsWith("*.") ? ".." + t3.substring(2) : t3)), e2;
      };
      let _;
      _ = "function" != typeof Symbol ? "@@xmlMetadata" : /* @__PURE__ */ Symbol("XML Node Metadata");
      class C {
        constructor(t2) {
          this.tagname = t2, this.child = [], this[":@"] = /* @__PURE__ */ Object.create(null);
        }
        add(t2, e2) {
          "__proto__" === t2 && (t2 = "#__proto__"), this.child.push({ [t2]: e2 });
        }
        addChild(t2, e2) {
          "__proto__" === t2.tagname && (t2.tagname = "#__proto__"), t2[":@"] && Object.keys(t2[":@"]).length > 0 ? this.child.push({ [t2.tagname]: t2.child, ":@": t2[":@"] }) : this.child.push({ [t2.tagname]: t2.child }), this.addStartIndex(e2);
        }
        addStartIndex(t2) {
          void 0 !== t2 && (this.child[this.child.length - 1][_] = { startIndex: t2 });
        }
        addEndIndex(t2) {
          const e2 = this.child[this.child.length - 1];
          void 0 !== e2 && void 0 !== e2[_] && void 0 === e2[_].endIndex && (e2[_].endIndex = t2);
        }
        static getMetaDataSymbol() {
          return _;
        }
      }
      const $ = ":A-Za-z_\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD", O = ":A-Za-z_\xC0-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}", P = O + "\\-\\.\\d\xB7\u0300-\u036F\u0487\u203F-\u2040", j = (t2, e2, n2 = "") => {
        const i2 = `[${t2.replace(":", "")}][${e2.replace(":", "")}]*`;
        return { name: new RegExp(`^[${t2}][${e2}]*$`, n2), ncName: new RegExp(`^${i2}$`, n2), qName: new RegExp(`^${i2}(?::${i2})?$`, n2), nmToken: new RegExp(`^[${e2}]+$`, n2), nmTokens: new RegExp(`^[${e2}]+(?:[\\x20\\x09\\x0D\\x0A]+[${e2}]+)*$`, n2) };
      }, I = j($, $ + "\\-\\.\\d\xB7\u0300-\u036F\u203F-\u2040"), L2 = j(O, P, "u"), k = ":A-Za-z_", D = j(k, k + "\\-\\.\\d"), M = (t2 = "1.0", e2 = false) => e2 ? D : "1.1" === t2 ? L2 : I, R = (t2, { xmlVersion: e2 = "1.0", asciiOnly: n2 = false } = {}) => "string" == typeof t2 && M(e2, n2).qName.test(t2), V = ["name", "ncName", "qName", "nmToken", "nmTokens"], q = (t2, { xmlVersion: e2 = "1.0", asciiOnly: n2 = false, maxCacheSize: i2 = 2048 } = {}) => {
        if (!V.includes(t2)) throw new TypeError(`Unknown production "${t2}". Must be one of: ${V.join(", ")}`);
        const r2 = M(e2, n2)[t2];
        let s2 = /* @__PURE__ */ new Map();
        const o2 = (t3) => {
          if ("string" != typeof t3) return false;
          const e3 = s2.get(t3);
          if (void 0 !== e3) return e3;
          const n3 = r2.test(t3);
          return s2.size < i2 && t3.length <= 256 && s2.set(t3, n3), n3;
        };
        return o2.reset = () => {
          s2 = /* @__PURE__ */ new Map();
        }, o2;
      };
      class F {
        constructor(t2, e2) {
          this.suppressValidationErr = !t2, this.options = t2, this.xmlVersion = e2 || 1;
        }
        setXmlVersion(t2 = 1) {
          this.xmlVersion = t2;
        }
        readDocType(t2, e2) {
          const n2 = /* @__PURE__ */ Object.create(null);
          let i2 = 0;
          if ("O" !== t2[e2 + 3] || "C" !== t2[e2 + 4] || "T" !== t2[e2 + 5] || "Y" !== t2[e2 + 6] || "P" !== t2[e2 + 7] || "E" !== t2[e2 + 8]) throw new Error("Invalid Tag instead of DOCTYPE");
          {
            e2 += 9;
            let r2 = 1, s2 = false, o2 = false, a2 = null, l2 = "";
            for (; e2 < t2.length; e2++) if (null === a2) if (s2 || o2 || '"' !== t2[e2] && "'" !== t2[e2]) if ("<" !== t2[e2] || o2) if (">" === t2[e2]) {
              if (o2 ? "-" === t2[e2 - 1] && "-" === t2[e2 - 2] && (o2 = false, r2--) : r2--, 0 === r2) break;
            } else "[" === t2[e2] ? s2 = true : l2 += t2[e2];
            else {
              if (s2 && B(t2, "!ENTITY", e2)) {
                let r3, s3;
                if (e2 += 7, [r3, s3, e2] = this.readEntityExp(t2, e2 + 1, this.suppressValidationErr), -1 === s3.indexOf("&")) {
                  if (false !== this.options.enabled && null != this.options.maxEntityCount && i2 >= this.options.maxEntityCount) throw new Error(`Entity count (${i2 + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`);
                  n2[r3] = s3, i2++;
                }
              } else if (s2 && B(t2, "!ELEMENT", e2)) {
                e2 += 8;
                const { index: n3 } = this.readElementExp(t2, e2 + 1);
                e2 = n3;
              } else if (s2 && B(t2, "!ATTLIST", e2)) e2 += 8;
              else if (s2 && B(t2, "!NOTATION", e2)) {
                e2 += 9;
                const { index: n3 } = this.readNotationExp(t2, e2 + 1, this.suppressValidationErr);
                e2 = n3;
              } else {
                if (!B(t2, "!--", e2)) throw new Error("Invalid DOCTYPE");
                o2 = true;
              }
              r2++, l2 = "";
            }
            else a2 = t2[e2], l2 += t2[e2];
            else t2[e2] === a2 && (a2 = null), l2 += t2[e2];
            if (null !== a2 || 0 !== r2) throw new Error("Unclosed DOCTYPE");
          }
          return { entities: n2, i: e2 };
        }
        readEntityExp(t2, e2) {
          const n2 = e2 = U(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]) && '"' !== t2[e2] && "'" !== t2[e2]; ) e2++;
          let i2 = t2.substring(n2, e2);
          if (G(i2, { xmlVersion: this.xmlVersion }), e2 = U(t2, e2), !this.suppressValidationErr) {
            if ("SYSTEM" === t2.substring(e2, e2 + 6).toUpperCase()) throw new Error("External entities are not supported");
            if ("%" === t2[e2]) throw new Error("Parameter entities are not supported");
          }
          let r2 = "";
          if ([e2, r2] = this.readIdentifierVal(t2, e2, "entity"), false !== this.options.enabled && null != this.options.maxEntitySize && r2.length > this.options.maxEntitySize) throw new Error(`Entity "${i2}" size (${r2.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`);
          return [i2, r2, --e2];
        }
        readNotationExp(t2, e2) {
          const n2 = e2 = U(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let i2 = t2.substring(n2, e2);
          !this.suppressValidationErr && G(i2, { xmlVersion: this.xmlVersion }), e2 = U(t2, e2);
          const r2 = t2.substring(e2, e2 + 6).toUpperCase();
          if (!this.suppressValidationErr && "SYSTEM" !== r2 && "PUBLIC" !== r2) throw new Error(`Expected SYSTEM or PUBLIC, found "${r2}"`);
          e2 += r2.length, e2 = U(t2, e2);
          let s2 = null, o2 = null;
          if ("PUBLIC" === r2) [e2, s2] = this.readIdentifierVal(t2, e2, "publicIdentifier"), '"' !== t2[e2 = U(t2, e2)] && "'" !== t2[e2] || ([e2, o2] = this.readIdentifierVal(t2, e2, "systemIdentifier"));
          else if ("SYSTEM" === r2 && ([e2, o2] = this.readIdentifierVal(t2, e2, "systemIdentifier"), !this.suppressValidationErr && !o2)) throw new Error("Missing mandatory system identifier for SYSTEM notation");
          return { notationName: i2, publicIdentifier: s2, systemIdentifier: o2, index: --e2 };
        }
        readIdentifierVal(t2, e2, n2) {
          let i2 = "";
          const r2 = t2[e2];
          if ('"' !== r2 && "'" !== r2) throw new Error(`Expected quoted string, found "${r2}"`);
          const s2 = ++e2;
          for (; e2 < t2.length && t2[e2] !== r2; ) e2++;
          if (i2 = t2.substring(s2, e2), t2[e2] !== r2) throw new Error(`Unterminated ${n2} value`);
          return [++e2, i2];
        }
        readElementExp(t2, e2) {
          const n2 = e2 = U(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let i2 = t2.substring(n2, e2);
          if (!this.suppressValidationErr && !R(i2, { xmlVersion: this.xmlVersion })) throw new Error(`Invalid element name: "${i2}"`);
          let r2 = "";
          if ("E" === t2[e2 = U(t2, e2)] && B(t2, "MPTY", e2)) e2 += 4;
          else if ("A" === t2[e2] && B(t2, "NY", e2)) e2 += 2;
          else if ("(" === t2[e2]) {
            const n3 = ++e2;
            for (; e2 < t2.length && ")" !== t2[e2]; ) e2++;
            if (r2 = t2.substring(n3, e2), ")" !== t2[e2]) throw new Error("Unterminated content model");
          } else if (!this.suppressValidationErr) throw new Error(`Invalid Element Expression, found "${t2[e2]}"`);
          return { elementName: i2, contentModel: r2.trim(), index: e2 };
        }
        readAttlistExp(t2, e2) {
          let n2 = e2 = U(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let i2 = t2.substring(n2, e2);
          for (G(i2, { xmlVersion: this.xmlVersion }), n2 = e2 = U(t2, e2); e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let r2 = t2.substring(n2, e2);
          if (!G(r2, { xmlVersion: this.xmlVersion })) throw new Error(`Invalid attribute name: "${r2}"`);
          e2 = U(t2, e2);
          let s2 = "";
          if ("NOTATION" === t2.substring(e2, e2 + 8).toUpperCase()) {
            if (s2 = "NOTATION", "(" !== t2[e2 = U(t2, e2 += 8)]) throw new Error(`Expected '(', found "${t2[e2]}"`);
            e2++;
            let n3 = [];
            for (; e2 < t2.length && ")" !== t2[e2]; ) {
              const i3 = e2;
              for (; e2 < t2.length && "|" !== t2[e2] && ")" !== t2[e2]; ) e2++;
              let r3 = t2.substring(i3, e2);
              if (r3 = r3.trim(), !G(r3, { xmlVersion: this.xmlVersion })) throw new Error(`Invalid notation name: "${r3}"`);
              n3.push(r3), "|" === t2[e2] && (e2++, e2 = U(t2, e2));
            }
            if (")" !== t2[e2]) throw new Error("Unterminated list of notations");
            e2++, s2 += " (" + n3.join("|") + ")";
          } else {
            const n3 = e2;
            for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
            s2 += t2.substring(n3, e2);
            const i3 = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
            if (!this.suppressValidationErr && !i3.includes(s2.toUpperCase())) throw new Error(`Invalid attribute type: "${s2}"`);
          }
          e2 = U(t2, e2);
          let o2 = "";
          return "#REQUIRED" === t2.substring(e2, e2 + 8).toUpperCase() ? (o2 = "#REQUIRED", e2 += 8) : "#IMPLIED" === t2.substring(e2, e2 + 7).toUpperCase() ? (o2 = "#IMPLIED", e2 += 7) : [e2, o2] = this.readIdentifierVal(t2, e2, "ATTLIST"), { elementName: i2, attributeName: r2, attributeType: s2, defaultValue: o2, index: e2 };
        }
      }
      const U = (t2, e2) => {
        for (; e2 < t2.length && /\s/.test(t2[e2]); ) e2++;
        return e2;
      };
      function B(t2, e2, n2) {
        for (let i2 = 0; i2 < e2.length; i2++) if (e2[i2] !== t2[n2 + i2 + 1]) return false;
        return true;
      }
      function G(t2, e2) {
        if (R(t2, { xmlVersion: e2 })) return t2;
        throw new Error(`Invalid entity name ${t2}`);
      }
      const X = [48, 1632, 1776, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 65296, 120782, 120792, 120802, 120812, 120822, 66720, 68912, 69734, 69872, 69942, 70096, 70384, 70736, 70864, 71248, 71360, 71472, 71904, 72016, 72688, 72784, 73040, 73120, 73552, 92768, 92864, 93008, 123200, 123632, 124144, 125264, 130032], W = /* @__PURE__ */ new Map(), z = 1632, Y = new Uint8Array(63904).fill(255);
      for (const t2 of X) for (let e2 = 0; e2 < 10; e2++) {
        const n2 = t2 + e2;
        n2 <= 65535 ? Y[n2 - z] = e2 : W.set(n2, e2);
      }
      const H = /* @__PURE__ */ new Set([8722, 65293, 65123]), Q = /^[-+]?0x[a-fA-F0-9]+$/, J = /^0b[01]+$/, Z = /^0o[0-7]+$/, K = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/, tt = { hex: true, binary: false, octal: false, leadingZeros: true, decimalPoint: ".", eNotation: true, infinity: "original", unicode: false };
      function et(t2, e2 = {}) {
        if (e2 = Object.assign({}, tt, e2), !t2 || "string" != typeof t2) return t2;
        let n2 = t2.trim();
        if (0 === n2.length) return t2;
        if (void 0 !== e2.skipLike && e2.skipLike.test(n2)) return t2;
        if ("0" === n2) return 0;
        if (e2.unicode && (n2 = (function(t3) {
          if ("string" != typeof t3) return t3;
          const e3 = t3.length;
          if (0 === e3) return t3;
          let n3 = -1;
          for (let i3 = 0; i3 < e3; i3++) {
            const r2 = t3.charCodeAt(i3);
            if (!(r2 >= 48 && r2 <= 57 || 45 === r2)) {
              if (r2 < z) {
                if (H.has(r2)) {
                  n3 = i3;
                  break;
                }
              } else if (r2 >= 55296 && r2 <= 56319) {
                if (i3 + 1 < e3) {
                  const e4 = t3.charCodeAt(i3 + 1);
                  if (e4 >= 56320 && e4 <= 57343) {
                    const t4 = 65536 + (r2 - 55296 << 10) + (e4 - 56320);
                    if (W.has(t4)) {
                      n3 = i3;
                      break;
                    }
                  }
                }
              } else if (255 !== Y[r2 - z] || H.has(r2)) {
                n3 = i3;
                break;
              }
            }
          }
          if (-1 === n3) return t3;
          const i2 = [];
          n3 > 0 && i2.push(t3.slice(0, n3));
          for (let r2 = n3; r2 < e3; r2++) {
            const n4 = t3.charCodeAt(r2);
            if (n4 >= 48 && n4 <= 57 || 45 === n4) {
              i2.push(t3[r2]);
              continue;
            }
            if (n4 < z) {
              i2.push(H.has(n4) ? "-" : t3[r2]);
              continue;
            }
            if (n4 >= 55296 && n4 <= 56319) {
              if (r2 + 1 < e3) {
                const e4 = t3.charCodeAt(r2 + 1);
                if (e4 >= 56320 && e4 <= 57343) {
                  const t4 = 65536 + (n4 - 55296 << 10) + (e4 - 56320), s3 = W.get(t4);
                  if (void 0 !== s3) {
                    i2.push(String.fromCharCode(s3 + 48)), r2++;
                    continue;
                  }
                }
              }
              i2.push(t3[r2]);
              continue;
            }
            if (H.has(n4)) {
              i2.push("-");
              continue;
            }
            const s2 = Y[n4 - z];
            i2.push(255 !== s2 ? String.fromCharCode(s2 + 48) : t3[r2]);
          }
          return i2.join("");
        })(n2), "0" === n2)) return 0;
        if (e2.hex && Q.test(n2)) return it(n2, 16);
        if (e2.binary && J.test(n2)) return it(n2, 2);
        if (e2.octal && Z.test(n2)) return it(n2, 8);
        if (isFinite(n2)) {
          if (n2.includes("e") || n2.includes("E")) return (function(t3, e3, n3) {
            if (!n3.eNotation) return t3;
            const i2 = e3.match(nt);
            if (i2) {
              let r2 = i2[1] || "";
              const s2 = -1 === i2[3].indexOf("e") ? "E" : "e", o2 = i2[2], a2 = r2 ? e3[o2.length + 1] === s2 : e3[o2.length] === s2;
              return o2.length > 1 && a2 ? t3 : (1 !== o2.length || !i2[3].startsWith(`.${s2}`) && i2[3][0] !== s2) && o2.length > 0 ? n3.leadingZeros && !a2 ? Number(e3) : t3 : Number(e3);
            }
            return t3;
          })(t2, n2, e2);
          {
            const i2 = K.exec(n2);
            if (i2) {
              const r2 = i2[1] || "", s2 = i2[2];
              let o2 = (function(t3) {
                if (t3 && -1 !== t3.indexOf(".")) {
                  let e3 = t3.length;
                  for (; e3 > 0 && 48 === t3.charCodeAt(e3 - 1); ) e3--;
                  return "." === (t3 = t3.slice(0, e3)) ? t3 = "0" : "." === t3[0] ? t3 = "0" + t3 : "." === t3[t3.length - 1] && (t3 = t3.substring(0, t3.length - 1)), t3;
                }
                return t3;
              })(i2[3]);
              const a2 = r2 ? "." === n2[s2.length + 1] : "." === n2[s2.length];
              if (!e2.leadingZeros && (s2.length > 1 || 1 === s2.length && !a2)) return t2;
              {
                const i3 = Number(n2), a3 = String(i3);
                if (0 === i3) return i3;
                if (-1 !== a3.search(/[eE]/)) return e2.eNotation ? i3 : t2;
                if (-1 !== n2.indexOf(".")) return "0" === a3 || a3 === o2 || a3 === `${r2}${o2}` ? i3 : t2;
                let l2 = s2 ? o2 : n2;
                return s2 ? l2 === a3 || r2 + l2 === a3 ? i3 : t2 : l2 === a3 || l2 === r2 + a3 ? i3 : t2;
              }
            }
            return t2;
          }
        }
        {
          const i2 = Number(n2);
          return Number.isNaN(i2) ? t2 : (function(t3, e3, n3) {
            const i3 = e3 === 1 / 0;
            switch (n3.infinity.toLowerCase()) {
              case "null":
                return null;
              case "infinity":
                return e3;
              case "string":
                return i3 ? "Infinity" : "-Infinity";
              default:
                return t3;
            }
          })(t2, i2, e2);
        }
      }
      const nt = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;
      function it(t2, e2) {
        const n2 = t2.trim();
        if (2 !== e2 && 8 !== e2 || (t2 = n2.substring(2)), parseInt) return parseInt(t2, e2);
        if (Number.parseInt) return Number.parseInt(t2, e2);
        if (window && window.parseInt) return window.parseInt(t2, e2);
        throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
      }
      class rt {
        constructor(t2) {
          this._matcher = t2;
        }
        get separator() {
          return this._matcher.separator;
        }
        getCurrentTag() {
          const t2 = this._matcher.path;
          return t2.length > 0 ? t2[t2.length - 1].tag : void 0;
        }
        getCurrentNamespace() {
          const t2 = this._matcher.path;
          return t2.length > 0 ? t2[t2.length - 1].namespace : void 0;
        }
        getAttrValue(t2) {
          const e2 = this._matcher.path;
          if (0 !== e2.length) return e2[e2.length - 1].values?.[t2];
        }
        hasAttr(t2) {
          const e2 = this._matcher.path;
          if (0 === e2.length) return false;
          const n2 = e2[e2.length - 1];
          return void 0 !== n2.values && t2 in n2.values;
        }
        getAnyParentAttr(t2) {
          return this._matcher.getAnyParentAttr(t2);
        }
        hasAnyParentAttr(t2) {
          return this._matcher.hasAnyParentAttr(t2);
        }
        getPosition() {
          const t2 = this._matcher.path;
          return 0 === t2.length ? -1 : t2[t2.length - 1].position ?? 0;
        }
        getCounter() {
          const t2 = this._matcher.path;
          return 0 === t2.length ? -1 : t2[t2.length - 1].counter ?? 0;
        }
        getIndex() {
          return this.getPosition();
        }
        getDepth() {
          return this._matcher.path.length;
        }
        toString(t2, e2 = true) {
          return this._matcher.toString(t2, e2);
        }
        toArray() {
          return this._matcher.path.map((t2) => t2.tag);
        }
        matches(t2) {
          return this._matcher.matches(t2);
        }
        matchesAny(t2) {
          return t2.matchesAny(this._matcher);
        }
      }
      class st {
        constructor(t2 = {}) {
          this.separator = t2.separator || ".", this.path = [], this.siblingStacks = [], this._pathStringCache = null, this._view = new rt(this), this._keptAttrs = [];
        }
        push(t2, e2 = null, n2 = null, i2 = null) {
          this._pathStringCache = null, this.path.length > 0 && (this.path[this.path.length - 1].values = void 0);
          const r2 = this.path.length;
          let s2 = this.siblingStacks[r2];
          s2 || (s2 = { counts: /* @__PURE__ */ new Map(), total: 0 }, this.siblingStacks[r2] = s2);
          const o2 = n2 ? `${n2}:${t2}` : t2, a2 = s2.counts.get(o2) || 0, l2 = s2.total;
          s2.counts.set(o2, a2 + 1), s2.total++;
          const c2 = { tag: t2, position: l2, counter: a2 };
          null != n2 && (c2.namespace = n2), null != e2 && (c2.values = e2), this.path.push(c2);
          const p2 = this.path.length, h2 = null !== i2 ? i2.keep : null;
          if (null != h2 && h2.length > 0 && e2) for (let t3 = 0; t3 < h2.length; t3++) {
            const n3 = h2[t3];
            void 0 !== e2[n3] && this._keptAttrs.push({ depth: p2, name: n3, value: e2[n3] });
          }
        }
        pop() {
          if (0 === this.path.length) return;
          this._pathStringCache = null;
          const t2 = this.path.pop();
          this.siblingStacks.length > this.path.length + 1 && (this.siblingStacks.length = this.path.length + 1);
          const e2 = this.path.length + 1;
          for (; this._keptAttrs.length > 0 && this._keptAttrs[this._keptAttrs.length - 1].depth >= e2; ) this._keptAttrs.pop();
          return t2;
        }
        updateCurrent(t2) {
          if (this.path.length > 0) {
            const e2 = this.path[this.path.length - 1];
            null != t2 && (e2.values = t2);
          }
        }
        getCurrentTag() {
          return this.path.length > 0 ? this.path[this.path.length - 1].tag : void 0;
        }
        getCurrentNamespace() {
          return this.path.length > 0 ? this.path[this.path.length - 1].namespace : void 0;
        }
        getAttrValue(t2) {
          if (0 !== this.path.length) return this.path[this.path.length - 1].values?.[t2];
        }
        hasAttr(t2) {
          if (0 === this.path.length) return false;
          const e2 = this.path[this.path.length - 1];
          return void 0 !== e2.values && t2 in e2.values;
        }
        getAnyParentAttr(t2) {
          const e2 = this._keptAttrs;
          for (let n2 = e2.length - 1; n2 >= 0; n2--) if (e2[n2].name === t2) return e2[n2].value;
        }
        hasAnyParentAttr(t2) {
          const e2 = this._keptAttrs;
          for (let n2 = e2.length - 1; n2 >= 0; n2--) if (e2[n2].name === t2) return true;
          return false;
        }
        getPosition() {
          return 0 === this.path.length ? -1 : this.path[this.path.length - 1].position ?? 0;
        }
        getCounter() {
          return 0 === this.path.length ? -1 : this.path[this.path.length - 1].counter ?? 0;
        }
        getIndex() {
          return this.getPosition();
        }
        getDepth() {
          return this.path.length;
        }
        toString(t2, e2 = true) {
          const n2 = t2 || this.separator;
          if (n2 === this.separator && true === e2) {
            if (null !== this._pathStringCache) return this._pathStringCache;
            const t3 = this.path.map((t4) => t4.namespace ? `${t4.namespace}:${t4.tag}` : t4.tag).join(n2);
            return this._pathStringCache = t3, t3;
          }
          return this.path.map((t3) => e2 && t3.namespace ? `${t3.namespace}:${t3.tag}` : t3.tag).join(n2);
        }
        toArray() {
          return this.path.map((t2) => t2.tag);
        }
        reset() {
          this._pathStringCache = null, this.path = [], this.siblingStacks = [], this._keptAttrs = [];
        }
        matches(t2) {
          const e2 = t2.segments;
          return 0 !== e2.length && (t2.hasDeepWildcard() ? this._matchWithDeepWildcard(e2) : this._matchSimple(e2));
        }
        _matchSimple(t2) {
          if (this.path.length !== t2.length) return false;
          for (let e2 = 0; e2 < t2.length; e2++) if (!this._matchSegment(t2[e2], this.path[e2], e2 === this.path.length - 1)) return false;
          return true;
        }
        _matchWithDeepWildcard(t2) {
          let e2 = this.path.length - 1, n2 = t2.length - 1;
          for (; n2 >= 0 && e2 >= 0; ) {
            const i2 = t2[n2];
            if ("deep-wildcard" === i2.type) {
              if (n2--, n2 < 0) return true;
              const i3 = t2[n2];
              let r2 = false;
              for (let t3 = e2; t3 >= 0; t3--) if (this._matchSegment(i3, this.path[t3], t3 === this.path.length - 1)) {
                e2 = t3 - 1, n2--, r2 = true;
                break;
              }
              if (!r2) return false;
            } else {
              if (!this._matchSegment(i2, this.path[e2], e2 === this.path.length - 1)) return false;
              e2--, n2--;
            }
          }
          return n2 < 0;
        }
        _matchSegment(t2, e2, n2) {
          if ("*" !== t2.tag && t2.tag !== e2.tag) return false;
          if (void 0 !== t2.namespace && "*" !== t2.namespace && t2.namespace !== e2.namespace) return false;
          if (void 0 !== t2.attrName) {
            if (!n2) return false;
            if (!e2.values || !(t2.attrName in e2.values)) return false;
            if (void 0 !== t2.attrValue && String(e2.values[t2.attrName]) !== String(t2.attrValue)) return false;
          }
          if (void 0 !== t2.position) {
            if (!n2) return false;
            const i2 = e2.counter ?? 0;
            if ("first" === t2.position && 0 !== i2) return false;
            if ("odd" === t2.position && i2 % 2 != 1) return false;
            if ("even" === t2.position && i2 % 2 != 0) return false;
            if ("nth" === t2.position && i2 !== t2.positionValue) return false;
          }
          return true;
        }
        matchesAny(t2) {
          return t2.matchesAny(this);
        }
        snapshot() {
          return { path: this.path.map((t2) => ({ ...t2 })), siblingStacks: this.siblingStacks.map((t2) => t2 ? { counts: new Map(t2.counts), total: t2.total } : t2), keptAttrs: this._keptAttrs.map((t2) => ({ ...t2 })) };
        }
        restore(t2) {
          this._pathStringCache = null, this.path = t2.path.map((t3) => ({ ...t3 })), this.siblingStacks = t2.siblingStacks.map((t3) => t3 ? { counts: new Map(t3.counts), total: t3.total } : t3), this._keptAttrs = (t2.keptAttrs || []).map((t3) => ({ ...t3 }));
        }
        readOnly() {
          return this._view;
        }
      }
      class ot {
        constructor(t2, e2 = {}, n2) {
          this.pattern = t2, this.separator = e2.separator || ".", this.segments = this._parse(t2), this.data = n2, this._hasDeepWildcard = this.segments.some((t3) => "deep-wildcard" === t3.type), this._hasAttributeCondition = this.segments.some((t3) => void 0 !== t3.attrName), this._hasPositionSelector = this.segments.some((t3) => void 0 !== t3.position);
        }
        _parse(t2) {
          const e2 = [];
          let n2 = 0, i2 = "";
          for (; n2 < t2.length; ) t2[n2] === this.separator ? n2 + 1 < t2.length && t2[n2 + 1] === this.separator ? (i2.trim() && (e2.push(this._parseSegment(i2.trim())), i2 = ""), e2.push({ type: "deep-wildcard" }), n2 += 2) : (i2.trim() && e2.push(this._parseSegment(i2.trim())), i2 = "", n2++) : (i2 += t2[n2], n2++);
          return i2.trim() && e2.push(this._parseSegment(i2.trim())), e2;
        }
        _parseSegment(t2) {
          const e2 = { type: "tag" };
          let n2 = null, i2 = t2;
          const r2 = t2.match(/^([^\[]+)(\[[^\]]*\])(.*)$/);
          if (r2 && (i2 = r2[1] + r2[3], r2[2])) {
            const t3 = r2[2].slice(1, -1);
            t3 && (n2 = t3);
          }
          let s2, o2, a2 = i2;
          if (i2.includes("::")) {
            const e3 = i2.indexOf("::");
            if (s2 = i2.substring(0, e3).trim(), a2 = i2.substring(e3 + 2).trim(), !s2) throw new Error(`Invalid namespace in pattern: ${t2}`);
          }
          let l2 = null;
          if (a2.includes(":")) {
            const t3 = a2.lastIndexOf(":"), e3 = a2.substring(0, t3).trim(), n3 = a2.substring(t3 + 1).trim();
            ["first", "last", "odd", "even"].includes(n3) || /^nth\(\d+\)$/.test(n3) ? (o2 = e3, l2 = n3) : o2 = a2;
          } else o2 = a2;
          if (!o2) throw new Error(`Invalid segment pattern: ${t2}`);
          if (e2.tag = o2, s2 && (e2.namespace = s2), n2) if (n2.includes("=")) {
            const t3 = n2.indexOf("=");
            e2.attrName = n2.substring(0, t3).trim(), e2.attrValue = n2.substring(t3 + 1).trim();
          } else e2.attrName = n2.trim();
          if (l2) {
            const t3 = l2.match(/^nth\((\d+)\)$/);
            t3 ? (e2.position = "nth", e2.positionValue = parseInt(t3[1], 10)) : e2.position = l2;
          }
          return e2;
        }
        get length() {
          return this.segments.length;
        }
        hasDeepWildcard() {
          return this._hasDeepWildcard;
        }
        hasAttributeCondition() {
          return this._hasAttributeCondition;
        }
        hasPositionSelector() {
          return this._hasPositionSelector;
        }
        toString() {
          return this.pattern;
        }
      }
      class at {
        constructor() {
          this._byDepthAndTag = /* @__PURE__ */ new Map(), this._wildcardByDepth = /* @__PURE__ */ new Map(), this._deepWildcards = [], this._deepByTerminalTag = /* @__PURE__ */ new Map(), this._patterns = /* @__PURE__ */ new Set(), this._sealed = false;
        }
        add(t2) {
          if (this._sealed) throw new TypeError("ExpressionSet is sealed. Create a new ExpressionSet to add more expressions.");
          if (this._patterns.has(t2.pattern)) return this;
          if (this._patterns.add(t2.pattern), t2.hasDeepWildcard()) {
            const e3 = t2.segments[t2.segments.length - 1];
            if (e3 && "deep-wildcard" !== e3.type && "*" !== e3.tag) {
              const n3 = e3.tag;
              this._deepByTerminalTag.has(n3) || this._deepByTerminalTag.set(n3, []), this._deepByTerminalTag.get(n3).push(t2);
            } else this._deepWildcards.push(t2);
            return this;
          }
          const e2 = t2.length, n2 = t2.segments[t2.segments.length - 1], i2 = n2?.tag;
          if (i2 && "*" !== i2) {
            const n3 = `${e2}:${i2}`;
            this._byDepthAndTag.has(n3) || this._byDepthAndTag.set(n3, []), this._byDepthAndTag.get(n3).push(t2);
          } else this._wildcardByDepth.has(e2) || this._wildcardByDepth.set(e2, []), this._wildcardByDepth.get(e2).push(t2);
          return this;
        }
        addAll(t2) {
          for (const e2 of t2) this.add(e2);
          return this;
        }
        has(t2) {
          return this._patterns.has(t2.pattern);
        }
        get size() {
          return this._patterns.size;
        }
        seal() {
          return this._sealed = true, this;
        }
        get isSealed() {
          return this._sealed;
        }
        matchesAny(t2) {
          return null !== this.findMatch(t2);
        }
        findMatch(t2) {
          const e2 = t2.getDepth(), n2 = t2.getCurrentTag(), i2 = `${e2}:${n2}`, r2 = this._byDepthAndTag.get(i2);
          if (r2) {
            for (let e3 = 0; e3 < r2.length; e3++) if (t2.matches(r2[e3])) return r2[e3];
          }
          const s2 = this._wildcardByDepth.get(e2);
          if (s2) {
            for (let e3 = 0; e3 < s2.length; e3++) if (t2.matches(s2[e3])) return s2[e3];
          }
          const o2 = this._deepByTerminalTag.get(n2);
          if (o2) {
            for (let e3 = 0; e3 < o2.length; e3++) if (t2.matches(o2[e3])) return o2[e3];
          }
          for (let e3 = 0; e3 < this._deepWildcards.length; e3++) if (t2.matches(this._deepWildcards[e3])) return this._deepWildcards[e3];
          return null;
        }
      }
      const lt = { cent: "\xA2", pound: "\xA3", curren: "\xA4", yen: "\xA5", euro: "\u20AC", dollar: "$", fnof: "\u0192", inr: "\u20B9", af: "\u060B", birr: "\u1265\u122D", peso: "\u20B1", rub: "\u20BD", won: "\u20A9", yuan: "\xA5", cedil: "\xB8" }, ct = { amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' }, pt = { nbsp: "\xA0", copy: "\xA9", reg: "\xAE", trade: "\u2122", mdash: "\u2014", ndash: "\u2013", hellip: "\u2026", laquo: "\xAB", raquo: "\xBB", lsquo: "\u2018", rsquo: "\u2019", ldquo: "\u201C", rdquo: "\u201D", bull: "\u2022", para: "\xB6", sect: "\xA7", deg: "\xB0", frac12: "\xBD", frac14: "\xBC", frac34: "\xBE" }, ht = Object.freeze({ ALLOW: "allow", BLOCK: "block", THROW: "throw" }), dt = new Set("!?\\\\/[]$%{}^&*()<>|+");
      function ut(t2) {
        if ("#" === t2[0]) throw new Error(`[EntityReplacer] Invalid character '#' in entity name: "${t2}"`);
        for (const e2 of t2) if (dt.has(e2)) throw new Error(`[EntityReplacer] Invalid character '${e2}' in entity name: "${t2}"`);
        return t2;
      }
      function ft(...t2) {
        const e2 = /* @__PURE__ */ Object.create(null);
        for (const n2 of t2) if (n2) for (const t3 of Object.keys(n2)) {
          const i2 = n2[t3];
          if ("string" == typeof i2) e2[t3] = i2;
          else if (i2 && "object" == typeof i2 && void 0 !== i2.val) {
            const n3 = i2.val;
            "string" == typeof n3 && (e2[t3] = n3);
          }
        }
        return e2;
      }
      const gt = "external", mt = "base", xt = "all", bt = Object.freeze({ allow: 0, leave: 1, remove: 2, throw: 3 }), yt = /* @__PURE__ */ new Set([9, 10, 13]);
      class Nt {
        constructor(t2 = {}) {
          var e2;
          this._limit = t2.limit || {}, this._maxTotalExpansions = this._limit.maxTotalExpansions || 0, this._maxExpandedLength = this._limit.maxExpandedLength || 0, this._postCheck = "function" == typeof t2.postCheck ? t2.postCheck : (t3) => t3, this._limitTiers = (e2 = this._limit.applyLimitsTo ?? gt) && e2 !== gt ? e2 === xt ? /* @__PURE__ */ new Set([xt]) : e2 === mt ? /* @__PURE__ */ new Set([mt]) : Array.isArray(e2) ? new Set(e2) : /* @__PURE__ */ new Set([gt]) : /* @__PURE__ */ new Set([gt]), this._numericAllowed = t2.numericAllowed ?? true, this._baseMap = ft(ct, t2.namedEntities || null), this._externalMap = /* @__PURE__ */ Object.create(null), this._inputMap = /* @__PURE__ */ Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this._removeSet = new Set(t2.remove && Array.isArray(t2.remove) ? t2.remove : []), this._leaveSet = new Set(t2.leave && Array.isArray(t2.leave) ? t2.leave : []);
          const n2 = (function(t3) {
            if (!t3) return { xmlVersion: 1, onLevel: bt.allow, nullLevel: bt.remove };
            const e3 = 1.1 === t3.xmlVersion ? 1.1 : 1, n3 = bt[t3.onNCR] ?? bt.allow, i2 = bt[t3.nullNCR] ?? bt.remove;
            return { xmlVersion: e3, onLevel: n3, nullLevel: Math.max(i2, bt.remove) };
          })(t2.ncr);
          this._ncrXmlVersion = n2.xmlVersion, this._ncrOnLevel = n2.onLevel, this._ncrNullLevel = n2.nullLevel, this._onExternalEntity = "function" == typeof t2.onExternalEntity ? t2.onExternalEntity : null, this._onInputEntity = "function" == typeof t2.onInputEntity ? t2.onInputEntity : null;
        }
        _applyRegistrationHook(t2, e2, n2, i2) {
          if (!t2) return true;
          const r2 = t2(e2, n2);
          if (r2 === ht.BLOCK) return false;
          if (r2 === ht.THROW) throw new Error(`[EntityDecoder] Registration of ${i2} entity "&${e2};" was rejected by hook`);
          return true;
        }
        setExternalEntities(t2) {
          if (t2) for (const e3 of Object.keys(t2)) ut(e3);
          if (!this._onExternalEntity) return void (this._externalMap = ft(t2));
          const e2 = ft(t2), n2 = /* @__PURE__ */ Object.create(null);
          for (const [t3, i2] of Object.entries(e2)) this._applyRegistrationHook(this._onExternalEntity, t3, i2, "external") && (n2[t3] = i2);
          this._externalMap = n2;
        }
        addExternalEntity(t2, e2) {
          ut(t2), "string" == typeof e2 && -1 === e2.indexOf("&") && this._applyRegistrationHook(this._onExternalEntity, t2, e2, "external") && (this._externalMap[t2] = e2);
        }
        addInputEntities(t2) {
          if (this._totalExpansions = 0, this._expandedLength = 0, !this._onInputEntity) return void (this._inputMap = ft(t2));
          const e2 = ft(t2), n2 = /* @__PURE__ */ Object.create(null);
          for (const [t3, i2] of Object.entries(e2)) this._applyRegistrationHook(this._onInputEntity, t3, i2, "input") && (n2[t3] = i2);
          this._inputMap = n2;
        }
        reset() {
          return this._inputMap = /* @__PURE__ */ Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this;
        }
        setXmlVersion(t2) {
          this._ncrXmlVersion = 1.1 === t2 ? 1.1 : 1;
        }
        decode(t2) {
          if ("string" != typeof t2 || 0 === t2.length) return t2;
          if (-1 === t2.indexOf("&")) return t2;
          const e2 = t2, n2 = [], i2 = t2.length;
          let r2 = 0, s2 = 0;
          const o2 = this._maxTotalExpansions > 0, a2 = this._maxExpandedLength > 0, l2 = o2 || a2;
          for (; s2 < i2; ) {
            if (38 !== t2.charCodeAt(s2)) {
              s2++;
              continue;
            }
            let e3 = s2 + 1;
            for (; e3 < i2 && 59 !== t2.charCodeAt(e3) && e3 - s2 <= 32; ) e3++;
            if (e3 >= i2 || 59 !== t2.charCodeAt(e3)) {
              s2++;
              continue;
            }
            const c3 = t2.slice(s2 + 1, e3);
            if (0 === c3.length) {
              s2++;
              continue;
            }
            let p2, h2;
            if (this._removeSet.has(c3)) p2 = "", void 0 === h2 && (h2 = gt);
            else {
              if (this._leaveSet.has(c3)) {
                s2++;
                continue;
              }
              if (35 === c3.charCodeAt(0)) {
                const t3 = this._resolveNCR(c3);
                if (void 0 === t3) {
                  s2++;
                  continue;
                }
                p2 = t3, h2 = mt;
              } else {
                const t3 = this._resolveName(c3);
                p2 = t3?.value, h2 = t3?.tier;
              }
            }
            if (void 0 !== p2) {
              if (s2 > r2 && n2.push(t2.slice(r2, s2)), n2.push(p2), r2 = e3 + 1, s2 = r2, l2 && this._tierCounts(h2)) {
                if (o2 && (this._totalExpansions++, this._totalExpansions > this._maxTotalExpansions)) throw new Error(`[EntityReplacer] Entity expansion count limit exceeded: ${this._totalExpansions} > ${this._maxTotalExpansions}`);
                if (a2) {
                  const t3 = p2.length - (c3.length + 2);
                  if (t3 > 0 && (this._expandedLength += t3, this._expandedLength > this._maxExpandedLength)) throw new Error(`[EntityReplacer] Expanded content length limit exceeded: ${this._expandedLength} > ${this._maxExpandedLength}`);
                }
              }
            } else s2++;
          }
          r2 < i2 && n2.push(t2.slice(r2));
          const c2 = 0 === n2.length ? t2 : n2.join("");
          return this._postCheck(c2, e2);
        }
        _tierCounts(t2) {
          return !!this._limitTiers.has(xt) || this._limitTiers.has(t2);
        }
        _resolveName(t2) {
          return t2 in this._inputMap ? { value: this._inputMap[t2], tier: gt } : t2 in this._externalMap ? { value: this._externalMap[t2], tier: gt } : t2 in this._baseMap ? { value: this._baseMap[t2], tier: mt } : void 0;
        }
        _classifyNCR(t2) {
          return 0 === t2 ? this._ncrNullLevel : t2 >= 55296 && t2 <= 57343 || 1 === this._ncrXmlVersion && t2 >= 1 && t2 <= 31 && !yt.has(t2) ? bt.remove : -1;
        }
        _applyNCRAction(t2, e2, n2) {
          switch (t2) {
            case bt.allow:
              return String.fromCodePoint(n2);
            case bt.remove:
              return "";
            case bt.leave:
              return;
            case bt.throw:
              throw new Error(`[EntityDecoder] Prohibited numeric character reference &${e2}; (U+${n2.toString(16).toUpperCase().padStart(4, "0")})`);
            default:
              return String.fromCodePoint(n2);
          }
        }
        _resolveNCR(t2) {
          const e2 = t2.charCodeAt(1);
          let n2;
          if (n2 = 120 === e2 || 88 === e2 ? parseInt(t2.slice(2), 16) : parseInt(t2.slice(1), 10), Number.isNaN(n2) || n2 < 0 || n2 > 1114111) return;
          const i2 = this._classifyNCR(n2);
          if (!this._numericAllowed && i2 < bt.remove) return;
          const r2 = -1 === i2 ? this._ncrOnLevel : Math.max(this._ncrOnLevel, i2);
          return this._applyNCRAction(r2, t2, n2);
        }
      }
      const Et = [{ id: "sql-block-comment-open", description: "SQL block comment open: /* ... */ \u2014 unusual in legitimate user text", pattern: /\/\*/ }, { id: "sql-union-select", description: "UNION SELECT \u2014 most common SQL injection aggregation attack", pattern: /\bUNION\s{1,20}(?:ALL\s{1,20})?SELECT\b/i }, { id: "sql-drop-table", description: "DROP TABLE \u2014 destructive DDL injection", pattern: /\bDROP\s{1,20}TABLE\b/i }, { id: "sql-drop-database", description: "DROP DATABASE \u2014 destructive DDL injection", pattern: /\bDROP\s{1,20}DATABASE\b/i }, { id: "sql-insert-into", description: "INSERT INTO \u2014 data injection", pattern: /\bINSERT\s{1,20}INTO\b/i }, { id: "sql-delete-from", description: "DELETE FROM \u2014 data deletion injection", pattern: /\bDELETE\s{1,20}FROM\b/i }, { id: "sql-update-set", description: "UPDATE ... SET \u2014 data modification injection", pattern: /\bUPDATE\b[\s\S]{1,60}\bSET\b/i }, { id: "sql-exec-xp", description: "EXEC xp_ \u2014 MSSQL extended stored procedure execution", pattern: /\bEXEC(?:UTE)?\s{1,20}xp_/i }, { id: "sql-tautology-string", description: `Classic string tautology: ' OR '1'='1 or " OR "1"="1"`, pattern: /'\s{0,10}OR\s{0,10}'[^']{0,20}'\s*=\s*'[^']{0,20}/i }, { id: "sql-tautology-numeric", description: "Numeric tautology: OR 1=1", pattern: /\bOR\s{1,10}1\s*=\s*1\b/i }, { id: "sql-always-true-zero", description: "Numeric tautology: OR 0=0", pattern: /\bOR\s{1,10}0\s*=\s*0\b/i }, { id: "sql-sleep-benchmark", description: "Time-based blind injection: SLEEP() or BENCHMARK()", pattern: /\b(?:SLEEP|BENCHMARK)\s*\(/i }, { id: "sql-waitfor-delay", description: "MSSQL time-based blind injection: WAITFOR DELAY", pattern: /\bWAITFOR\s{1,20}DELAY\b/i }, { id: "sql-char-function", description: "CHAR() function \u2014 used to obfuscate injected strings", pattern: /\bCHAR\s*\(\s*\d{1,3}/i }, { id: "sql-information-schema", description: "INFORMATION_SCHEMA \u2014 reconnaissance query for table/column enumeration", pattern: /\bINFORMATION_SCHEMA\b/i }], wt = [...Et, { id: "sql-line-comment", description: "SQL line comment: -- followed by whitespace or end of string", pattern: /--(?:\s|$)/ }, { id: "sql-stacked-query", description: "Stacked queries: semicolon immediately followed by a SQL keyword", pattern: /;\s{0,10}(?:SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC)\b/i }, { id: "sql-hex-encoding", description: "Hex-encoded string injection: 0x41414141 style (MySQL)", pattern: /\b0x[0-9a-f]{4,}/i }], vt = Object.freeze({ colon: ":", Tab: "	", NewLine: "\n" }), St = /&(?:#[xX]0*([0-9a-fA-F]{1,6});?|#0*([0-9]{1,7});?|([a-zA-Z][a-zA-Z0-9]{1,15});)/g, At = [{ id: "html-script-open", description: "<script opening tag", pattern: /<script[\s>/]/i }, { id: "html-script-close", description: "</script closing tag", pattern: /<\/script[\s>]/i }, { id: "html-javascript-protocol", description: "javascript: URI scheme (with optional whitespace/encoding)", pattern: /j[\t\n\r ]*a[\t\n\r ]*v[\t\n\r ]*a[\t\n\r ]*s[\t\n\r ]*c[\t\n\r ]*r[\t\n\r ]*i[\t\n\r ]*p[\t\n\r ]*t[\t\n\r ]*:/i }, { id: "html-vbscript-protocol", description: "vbscript: URI scheme", pattern: /vbscript[\t\n\r ]*:/i }, { id: "html-data-html", description: "data:text/html URI \u2014 can execute scripts in browsers", pattern: /data[\t\n\r ]*:[\t\n\r ]*text\/html/i }, { id: "html-data-xhtml", description: "data:application/xhtml+xml URI", pattern: /data[\t\n\r ]*:[\t\n\r ]*application\/xhtml/i }, { id: "html-data-svg", description: "data:image/svg+xml URI \u2014 can execute scripts", pattern: /data[\t\n\r ]*:[\t\n\r ]*image\/svg\+xml/i }, { id: "html-inline-event-handler", description: "Inline event handler attributes: onclick=, onerror=, onload=, etc.", pattern: /(?:^|[\s"'/<]|&(?:quot|apos|sol);?)on\w{1,30}\s*=/i }, { id: "html-entity-obfuscated-script", description: "HTML-entity-encoded <script (e.g. &#x3C;script or &lt;script)", pattern: /(?:&#x0*3[Cc];?|&#0*60;?|&lt;)\s*script/i }, { id: "html-entity-obfuscated-javascript", description: 'HTML-entity-encoded javascript: (partial \u2014 catches common &#106; or &#x6a; for "j")', pattern: /(?:&#x0*6[Aa];?|&#0*106;?)\s*(?:&#x0*61;?|a)[\s\S]{0,80}script\s*:/i }, { id: "html-style-expression", description: "CSS expression() \u2014 IE-era code execution in style attributes", pattern: /style[\s\S]{0,20}expression\s*\(/i }, { id: "html-object-embed", description: "<object or <embed tags that can load active content", pattern: /<(?:object|embed)[\s>/]/i }, { id: "html-base-tag", description: "<base href= \u2014 can hijack all relative URLs on a page", pattern: /<base[\s>]/i }, { id: "html-meta-refresh", description: '<meta http-equiv="refresh" \u2014 can redirect users', pattern: /<meta[\s\S]{0,40}http-equiv[\s\S]{0,20}refresh/i }, { id: "html-srcdoc", description: "srcdoc= attribute on iframes \u2014 embeds HTML that can run scripts", pattern: /srcdoc\s*=/i }, { id: "html-iframe", description: "<iframe tag", pattern: /<iframe[\s>/]/i }, { id: "html-form", description: "<form tag \u2014 can be used for phishing / credential harvesting injection", pattern: /<form[\s>/]/i }], Tt = [{ id: "xml-cdata-injection", description: "CDATA section injection: <![CDATA[ breaks out of text node context", pattern: /<!\[CDATA\[/i }, { id: "xml-cdata-close", description: "CDATA close sequence: ]]> can terminate an enclosing CDATA section", pattern: /\]\]>/ }, { id: "xml-processing-instruction", description: "XML processing instruction: <?xml-stylesheet or <?php etc.", pattern: /<\?(?:xml[\- ]|php|asp)/i }, { id: "xml-doctype-injection", description: "DOCTYPE declaration embedded in content \u2014 can define entities", pattern: /<!DOCTYPE(?:[\s[]|$)/i }, { id: "xml-entity-system", description: "SYSTEM keyword \u2014 used in external entity declarations (XXE)", pattern: /\bSYSTEM\s+["']/i }, { id: "xml-entity-public", description: "PUBLIC keyword \u2014 used in external entity declarations (XXE)", pattern: /\bPUBLIC\s+["']/i }, { id: "xml-entity-declaration", description: "<!ENTITY declaration \u2014 defines entities, potential XXE or entity expansion", pattern: /<!ENTITY[\s%]/i }, { id: "xml-billion-laughs", description: "Entity reference chaining / billion laughs: repeated &eX; style references", pattern: /(?:&\w{1,20};){3,}/ }, { id: "xml-namespace-confusion", description: "xmlns: attribute injection \u2014 can redefine namespaces to confuse parsers", pattern: /\bxmlns(?::\w{1,40})?\s*=/i }, { id: "xml-comment-injection", description: "<!-- comment injection \u2014 can hide content from some parsers", pattern: /<!--/ }, { id: "xml-comment-close", description: "--> closes an enclosing XML comment", pattern: /-->/ }, { id: "xml-pi-close", description: "?> closes an enclosing processing instruction", pattern: /\?>/ }], _t = [{ id: "svg-script-element", description: "<script element inside SVG executes JavaScript", pattern: /<script[\s>/]/i }, { id: "svg-xlink-href-javascript", description: "xlink:href with javascript: \u2014 classic SVG XSS via <a> or <use>", pattern: /xlink\s*:\s*href\s*=\s*["']?\s*javascript\s*:/i }, { id: "svg-href-javascript", description: "href= with javascript: in SVG context (<a>, <animate>, etc.)", pattern: /href\s*=\s*["']?\s*javascript\s*:/i }, { id: "svg-foreignobject", description: "<foreignObject embeds HTML inside SVG \u2014 can execute scripts", pattern: /<foreignObject[\s>/]/i }, { id: "svg-use-external", description: "<use xlink:href or href pointing to external resource (non-fragment URL)", pattern: /<use[\s\S]{0,60}(?:xlink\s*:\s*)?href\s*=\s*(?:["'][^#]|[^"'#\s>])/i }, { id: "svg-animate-href", description: '<animate attributeName="href" \u2014 can dynamically change href to javascript:', pattern: /<animate[\s\S]{0,80}attributeName\s*=\s*["'][\s]*href["']/i }, { id: "svg-animate-xlinkhref", description: '<animate attributeName="xlink:href"', pattern: /<animate[\s\S]{0,80}attributeName\s*=\s*["'][\s]*xlink\s*:\s*href["']/i }, { id: "svg-set-javascript", description: '<set to="javascript:..." \u2014 sets an attribute to a javascript: URI', pattern: /<set[\s\S]{0,80}to\s*=\s*["']?\s*javascript\s*:/i }, { id: "svg-event-handler", description: "SVG-specific event handler attributes: onload=, onerror=, onactivate=, etc.", pattern: /(?:^|[\s"'/<]|&(?:quot|apos|sol);?)on(?:load|error|activate|begin|end|repeat|focus|blur|click|mouse\w{1,20}|key\w{1,20})\s*=/i }, { id: "svg-handler-generic", description: "Generic on* handler catch-all for SVG attributes", pattern: /(?:^|[\s"'/<]|&(?:quot|apos|sol);?)on\w{1,30}\s*=/i }, { id: "svg-filter-feimage", description: "<feImage href= \u2014 filter primitive that can load external resources", pattern: /<feImage[\s\S]{0,80}(?:xlink\s*:\s*)?href\s*=/i }, { id: "svg-image-external", description: "<image xlink:href with http/https or javascript protocol", pattern: /<image[\s\S]{0,80}(?:xlink\s*:\s*)?href\s*=\s*["']?\s*(?:https?|javascript)\s*:/i }, { id: "svg-style-javascript", description: "style= attribute containing javascript: (e.g. background:url(javascript:...))", pattern: /style\s*=[\s\S]{0,60}javascript\s*:/i }], Ct = [{ id: "shell-path-traversal-unix", description: "Unix path traversal: ../  \u2014 climbing the directory tree", pattern: /\.\.\// }, { id: "shell-path-traversal-windows", description: "Windows path traversal: ..\\ \u2014 climbing the directory tree", pattern: /\.\.\\/ }, { id: "shell-path-traversal-encoded", description: "URL-encoded path traversal: %2e%2e or %2f variants", pattern: /%2e%2e|%2f\.\.|\.\.%2f/i }, { id: "shell-null-byte", description: "Null byte injection: \\x00 or %00 \u2014 truncates strings in C-backed functions", pattern: /\x00|%00/ }, { id: "shell-semicolon", description: "Semicolon command separator: cmd1; cmd2", pattern: /;/ }, { id: "shell-pipe", description: "Pipe operator: cmd1 | cmd2", pattern: /\|/ }, { id: "shell-and-operator", description: "AND operator: cmd1 && cmd2", pattern: /&&/ }, { id: "shell-or-operator", description: "OR operator: cmd1 || cmd2", pattern: /\|\|/ }, { id: "shell-backtick", description: "Backtick command substitution: `cmd`", pattern: /`/ }, { id: "shell-dollar-paren", description: "Dollar-paren command substitution: $(cmd)", pattern: /\$\(/ }, { id: "shell-dollar-brace", description: "Dollar-brace variable expansion: ${var} \u2014 can be abused for injection", pattern: /\$\{/ }, { id: "shell-redirect-out", description: "Output redirection: cmd > file or cmd >> file", pattern: />{1,2}/ }, { id: "shell-redirect-in", description: "Input redirection: cmd < file", pattern: /</ }, { id: "shell-newline-injection", description: "Newline injection: \\n or \\r \u2014 can inject new shell commands", pattern: /[\n\r]/ }, { id: "shell-glob-star", description: "Glob expansion: * or ? \u2014 can expand to unintended files", pattern: /[/\\][*?]/ }, { id: "shell-absolute-root", description: "Absolute root path injection: string starting with / or \\ (Windows UNC)", pattern: /^(?:\/|\\\\)/ }, { id: "shell-windows-drive", description: "Windows drive letter path injection: C:\\ or D:/", pattern: /^[a-zA-Z]:[/\\]/ }, { id: "shell-curl-wget", description: "curl/wget with URL or flags \u2014 can exfiltrate data or download payloads", pattern: /\b(?:curl|wget)\s+(?:https?:\/\/|ftp:\/\/|-)/i }], $t = [{ id: "redos-nested-quantifier-plus", description: "Nested + quantifier inside a group with outer quantifier: (a+)+, (.+b)*, etc.", pattern: /\([^)]*\+[^)]*\)[+*]/ }, { id: "redos-nested-quantifier-star", description: "Nested * quantifier: (a*)* or (a*)+ \u2014 catastrophic backtracking", pattern: /\([^)]*\*[^)]*\)[*+]/ }, { id: "redos-nested-groups", description: "Doubly nested quantified groups: ((a+)+) \u2014 guaranteed catastrophic", pattern: /\(\([^)]{0,40}\)[+*]\)[+*]/ }, { id: "redos-alternation-overlap", description: "Overlapping alternation under quantifier: (a|a)+ \u2014 ambiguous NFA paths", pattern: /\(([^|()]{1,20})\|(?:\1)(?:\|[^|()]{1,20}){0,5}\)[+*?]{1,2}/ }, { id: "redos-star-plus-concat", description: "(x*x)+ pattern \u2014 triggers super-linear backtracking", pattern: /\([^)]{0,10}\*[^)]{0,10}\)[+*]/ }, { id: "redos-dot-star-greedy", description: "(.*){n,} or (.+){n,} \u2014 repeated greedy dot quantifiers", pattern: /\(\.[*+]\)\{?\d/ }, { id: "redos-large-repetition", description: "Very large fixed or range repetition count {1000,} or {1000,n} \u2014 denial of service via backtracking", pattern: /\{\d{4,}(?:,\d*)?\}/ }, { id: "redos-catastrophic-alternation", description: "Long alternation with many similar branches \u2014 polynomial backtracking risk", pattern: /\([^)]{0,200}(?:\|[^|)]{0,50}){9,}\)/ }], Ot = `["'\\s]*:`, Pt = [{ id: "nosql-where-operator", description: "$where \u2014 executes arbitrary JavaScript server-side in MongoDB", pattern: new RegExp(`\\$where${Ot}`, "i") }, { id: "nosql-ne-operator", description: '$ne \u2014 "not equal" operator used to bypass equality checks', pattern: new RegExp(`\\$ne${Ot}`, "i") }, { id: "nosql-gt-operator", description: '$gt \u2014 "greater than" used to bypass password/value checks', pattern: new RegExp(`\\$gte?${Ot}`, "i") }, { id: "nosql-lt-operator", description: '$lt / $lte \u2014 "less than" bypass variants', pattern: new RegExp(`\\$lte?${Ot}`, "i") }, { id: "nosql-regex-operator", description: "$regex \u2014 can be used to extract data character by character (blind injection)", pattern: new RegExp(`\\$regex${Ot}`, "i") }, { id: "nosql-or-operator", description: "$or \u2014 logical OR; used to create always-true conditions", pattern: new RegExp(`\\$or${Ot}\\s*\\[`, "i") }, { id: "nosql-and-operator", description: "$and \u2014 logical AND operator injection", pattern: new RegExp(`\\$and${Ot}\\s*\\[`, "i") }, { id: "nosql-nor-operator", description: "$nor \u2014 logical NOR operator injection", pattern: new RegExp(`\\$nor${Ot}\\s*\\[`, "i") }, { id: "nosql-exists-operator", description: "$exists \u2014 can enumerate fields to determine schema", pattern: new RegExp(`\\$exists${Ot}`, "i") }, { id: "nosql-in-operator", description: "$in \u2014 matches any value in a list; can enumerate values", pattern: new RegExp(`\\$in${Ot}\\s*\\[`, "i") }, { id: "nosql-expr-operator", description: "$expr \u2014 allows aggregation expressions in queries (MongoDB 3.6+)", pattern: new RegExp(`\\$expr${Ot}`, "i") }, { id: "nosql-function-operator", description: "$function \u2014 executes arbitrary JavaScript in MongoDB 4.4+", pattern: new RegExp(`\\$function${Ot}`, "i") }, { id: "nosql-accumulator-operator", description: "$accumulator \u2014 custom aggregation with arbitrary JS execution", pattern: new RegExp(`\\$accumulator${Ot}`, "i") }, { id: "nosql-proto-pollution", description: "__proto__ \u2014 prototype pollution via object key injection", pattern: /__proto__/ }, { id: "nosql-constructor-prototype", description: "constructor.prototype \u2014 alternative prototype pollution vector (dot notation or JSON key)", pattern: /constructor[\s"':.,{\[]*prototype/i }, { id: "nosql-proto-bracket", description: '["__proto__"] \u2014 bracket-notation prototype pollution', pattern: /\[["']__proto__["']\]/ }], jt = [{ id: "log-crlf-injection", description: "CRLF injection: literal \\r or \\n embeds fake log lines", pattern: /[\r\n]/ }, { id: "log-url-encoded-crlf", description: "URL-encoded CRLF: %0d, %0a, %0D, %0A \u2014 decoded by some log parsers", pattern: /%0[dDaA]/ }, { id: "log-unicode-newline", description: "Unicode newline variants: U+2028 (line separator), U+2029 (paragraph separator)", pattern: /[\u2028\u2029]/ }, { id: "log-log4shell-jndi", description: "Log4Shell: ${jndi:...} triggers remote code execution in Apache Log4j", pattern: /\$\{jndi\s*:/i }, { id: "log-log4shell-obfuscated", description: "Obfuscated Log4Shell: ${::-j}... lookup-bypass prefix used to evade WAF detection", pattern: /\$\{::-/ }, { id: "log-log4j-lookup", description: "Log4j lookup syntax: ${env:...}, ${sys:...}, ${ctx:...} \u2014 data exfiltration", pattern: /\$\{(?:env|sys|ctx|main|map|sd|web|docker|k8s|spring)\s*:/i }, { id: "log-ssti-double-brace", description: "SSTI double-brace: {{expression}} \u2014 Jinja2, Twig, Handlebars, etc.", pattern: /\{\{[\s\S]{0,80}\}\}/ }, { id: "log-ssti-hash-brace", description: "SSTI hash-brace: #{expression} \u2014 Thymeleaf, Velocity, Ruby ERB", pattern: /#\{[\s\S]{0,80}\}/ }, { id: "log-ssti-dollar-brace", description: "SSTI/EL injection: ${expression with operators or method calls} \u2014 JSP EL, Freemarker, SpEL", pattern: /\$\{[^}]*(?:\.|\(|\*|\+|\bclass\b|\bruntime\b|\bprocess\b|\bexec\b)[^}]{0,80}\}/i }, { id: "log-ssti-percent-tag", description: "SSTI ERB/ASP tag: <%= expression %> \u2014 Ruby ERB, ASP", pattern: /<%=[\s\S]{0,80}%>/ }, { id: "log-null-byte", description: "Null byte: \\x00 or %00 \u2014 can truncate log entries in C-backed loggers", pattern: /\x00|%00/ }, { id: "log-ansi-escape", description: "ANSI escape sequence: ESC[ \u2014 can manipulate terminal output when logs are tailed", pattern: /\x1b\[/ }];
      function It(t2, e2) {
        const n2 = e2.label ?? "CUSTOM", i2 = (function(t3, e3) {
          if (!e3.decodeEntities) return null;
          const n3 = -1 === (i3 = t3).indexOf("&") ? i3 : i3.replace(St, (t4, e4, n4, i4) => {
            if (void 0 !== i4) return Object.prototype.hasOwnProperty.call(vt, i4) ? vt[i4] : t4;
            const r2 = void 0 !== e4 ? parseInt(e4, 16) : parseInt(n4, 10);
            return !Number.isFinite(r2) || r2 > 1114111 ? t4 : String.fromCodePoint(r2);
          });
          var i3;
          return n3 === t3 ? null : n3;
        })(t2, e2);
        for (const r2 of e2) if (r2.pattern.test(t2) || null !== i2 && r2.pattern.test(i2)) return { context: n2, id: r2.id, description: r2.description, pattern: r2.pattern };
        return null;
      }
      function Lt(t2, e2) {
        (function(t3) {
          if ("string" != typeof t3) throw new TypeError("is-unsafe: first argument must be a string, got " + typeof t3);
        })(t2), (function(t3) {
          if (!(t3 instanceof RegExp)) {
            if (!Array.isArray(t3)) throw new TypeError("is-unsafe: second argument must be a PatternList (e.g. HTML), an array of PatternLists (e.g. [HTML, XML]), or a RegExp. Got: " + typeof t3);
            if (0 === t3.length) throw new TypeError("is-unsafe: context must not be an empty array");
            if (Array.isArray(t3[0])) {
              for (const e3 of t3) if (!Array.isArray(e3) || 0 === e3.length) throw new TypeError("is-unsafe: each context in the array must be a non-empty pattern array (PatternList)");
            }
          }
        })(e2);
        const { lists: n2, regex: i2 } = (function(t3) {
          return t3 instanceof RegExp ? { lists: null, regex: t3 } : Array.isArray(t3[0]) ? { lists: t3, regex: null } : { lists: [t3], regex: null };
        })(e2);
        if (i2) return i2.test(t2);
        for (const e3 of n2) if (null !== It(t2, e3)) return true;
        return false;
      }
      function kt(t2, e2) {
        if (!t2) return {};
        const n2 = e2.attributesGroupName ? t2[e2.attributesGroupName] : t2;
        if (!n2) return {};
        const i2 = {};
        for (const t3 in n2) t3.startsWith(e2.attributeNamePrefix) ? i2[t3.substring(e2.attributeNamePrefix.length)] = n2[t3] : i2[t3] = n2[t3];
        return i2;
      }
      function Dt(t2) {
        if (!t2 || "string" != typeof t2) return;
        const e2 = t2.indexOf(":");
        if (-1 !== e2 && e2 > 0) {
          const n2 = t2.substring(0, e2);
          if ("xmlns" !== n2) return n2;
        }
      }
      At.label = "HTML", Tt.label = "XML", _t.label = "SVG", At.decodeEntities = true, Tt.decodeEntities = true, _t.decodeEntities = true, Et.label = "SQL", wt.label = "SQL-STRICT", Ct.label = "SHELL", $t.label = "REDOS", Pt.label = "NOSQL", jt.label = "LOG", Object.freeze({ HTML: At, XML: Tt, SVG: _t, SQL: Et, "SQL-STRICT": wt, SHELL: Ct, REDOS: $t, NOSQL: Pt, LOG: jt });
      class Mt {
        constructor(t2, e2) {
          var n2;
          this.options = t2, this.currentNode = null, this.tagsNodeStack = [], this.parseXml = Bt, this.parseTextData = Rt, this.resolveNameSpace = Vt, this.buildAttributesMap = Ut, this.isItStopNode = Yt, this.replaceEntitiesValue = Wt, this.readStopNodeData = Zt, this.saveTextToParentTag = zt, this.addChild = Xt, this.ignoreAttributesFn = "function" == typeof (n2 = this.options.ignoreAttributes) ? n2 : Array.isArray(n2) ? (t3) => {
            for (const e3 of n2) {
              if ("string" == typeof e3 && t3 === e3) return true;
              if (e3 instanceof RegExp && e3.test(t3)) return true;
            }
          } : () => false, this.entityExpansionCount = 0, this.currentExpandedLength = 0, this.doctypefound = false;
          let i2 = { ...ct };
          this.options.entityDecoder ? this.entityDecoder = this.options.entityDecoder : ("object" == typeof this.options.htmlEntities ? i2 = this.options.htmlEntities : true === this.options.htmlEntities && (i2 = { ...pt, ...lt }), this.entityDecoder = new Nt({ namedEntities: { ...i2, ...e2 }, numericAllowed: this.options.htmlEntities, limit: { maxTotalExpansions: this.options.processEntities.maxTotalExpansions, maxExpandedLength: this.options.processEntities.maxExpandedLength, applyLimitsTo: this.options.processEntities.appliesTo }, onInputEntity: (t3, e3) => Lt(e3, [At, Tt]) ? ht.BLOCK : ht.ALLOW })), this.matcher = new st(), this.readonlyMatcher = this.matcher.readOnly(), this.isCurrentNodeStopNode = false, this.stopNodeExpressionsSet = new at();
          const r2 = this.options.stopNodes;
          if (r2 && r2.length > 0) {
            for (let t3 = 0; t3 < r2.length; t3++) {
              const e3 = r2[t3];
              "string" == typeof e3 ? this.stopNodeExpressionsSet.add(new ot(e3)) : e3 instanceof ot && this.stopNodeExpressionsSet.add(e3);
            }
            this.stopNodeExpressionsSet.seal();
          }
        }
      }
      function Rt(t2, e2, n2, i2, r2, s2, o2) {
        const a2 = this.options;
        if (void 0 !== t2 && (a2.trimValues && !i2 && (t2 = t2.trim()), t2.length > 0)) {
          o2 || (t2 = this.replaceEntitiesValue(t2, e2, n2));
          const i3 = a2.jPath ? n2.toString() : n2, l2 = a2.tagValueProcessor(e2, t2, i3, r2, s2);
          return null == l2 ? t2 : typeof l2 != typeof t2 || l2 !== t2 ? l2 : a2.trimValues || t2.trim() === t2 ? Kt(t2, a2.parseTagValue, a2.numberParseOptions) : t2;
        }
      }
      function Vt(t2) {
        if (this.options.removeNSPrefix) {
          const e2 = t2.split(":"), n2 = "/" === t2.charAt(0) ? "/" : "";
          if ("xmlns" === e2[0]) return "";
          2 === e2.length && (t2 = n2 + e2[1]);
        }
        return t2;
      }
      const qt = /([^\s=]+)\s*(=\s*(?:"([^"]*)"|'([^']*)'))?/gm;
      function Ft(t2) {
        return void 0 !== t2[3] ? t2[3] : t2[4];
      }
      function Ut(t2, e2, n2, i2 = false) {
        const r2 = this.options;
        if (true === i2 || true !== r2.ignoreAttributes && "string" == typeof t2) {
          const i3 = (function(t3, e3) {
            const n3 = [];
            let i4 = e3.exec(t3);
            for (; i4; ) {
              const r3 = [];
              r3.startIndex = e3.lastIndex - i4[0].length;
              const s3 = i4.length;
              for (let t4 = 0; t4 < s3; t4++) r3.push(i4[t4]);
              n3.push(r3), i4 = e3.exec(t3);
            }
            return n3;
          })(t2, qt), s2 = i3.length, o2 = {}, a2 = new Array(s2);
          let l2 = false;
          const c2 = {};
          for (let t3 = 0; t3 < s2; t3++) {
            const e3 = this.resolveNameSpace(i3[t3][1]), s3 = Ft(i3[t3]);
            if (e3.length && void 0 !== s3) {
              let i4 = s3;
              r2.trimValues && (i4 = i4.trim()), i4 = this.replaceEntitiesValue(i4, n2, this.readonlyMatcher), a2[t3] = i4, c2[e3] = i4, l2 = true;
            }
          }
          l2 && "object" == typeof e2 && e2.updateCurrent && e2.updateCurrent(c2);
          const p2 = r2.jPath ? e2.toString() : this.readonlyMatcher;
          let h2 = false;
          for (let t3 = 0; t3 < s2; t3++) {
            const e3 = this.resolveNameSpace(i3[t3][1]);
            if (this.ignoreAttributesFn(e3, p2)) continue;
            let n3 = r2.attributeNamePrefix + e3;
            if (e3.length) if (r2.transformAttributeName && (n3 = r2.transformAttributeName(n3)), n3 = ee(n3, r2), void 0 !== Ft(i3[t3])) {
              const i4 = a2[t3], s3 = r2.attributeValueProcessor(e3, i4, p2);
              o2[n3] = null == s3 ? i4 : typeof s3 != typeof i4 || s3 !== i4 ? s3 : Kt(i4, r2.parseAttributeValue, r2.numberParseOptions), h2 = true;
            } else r2.allowBooleanAttributes && (o2[n3] = true, h2 = true);
          }
          if (!h2) return;
          if (r2.attributesGroupName && !r2.preserveOrder) {
            const t3 = {};
            return t3[r2.attributesGroupName] = o2, t3;
          }
          return o2;
        }
      }
      const Bt = function(t2) {
        const e2 = this.options, n2 = e2.captureMetaData ? [] : void 0;
        t2 = t2.replace(/\r\n?/g, e2.captureMetaData ? (t3, e3) => (2 === t3.length && n2.push(e3 - n2.length), "\n") : "\n");
        const i2 = new C("!xml");
        let r2 = i2, s2 = "";
        this.matcher.reset(), this.entityDecoder.reset(), this.entityExpansionCount = 0, this.currentExpandedLength = 0, this.doctypefound = false;
        const o2 = new F(e2.processEntities), a2 = t2.length;
        for (let l2 = 0; l2 < a2; l2++) if ("<" === t2[l2]) {
          const c2 = t2.charCodeAt(l2 + 1);
          if (47 === c2) {
            const o3 = Ht(t2, ">", l2, "Closing Tag is not closed.");
            let a3 = t2.substring(l2 + 2, o3).trim();
            if (e2.removeNSPrefix) {
              const t3 = a3.indexOf(":");
              -1 !== t3 && (a3 = a3.substr(t3 + 1));
            }
            a3 = te(e2.transformTagName, a3, "", e2).tagName, r2 && (s2 = this.saveTextToParentTag(s2, r2, this.readonlyMatcher));
            const c3 = this.matcher.getCurrentTag();
            if (a3 && e2.unpairedTagsSet.has(a3)) throw new Error(`Unpaired tag can not be used as closing tag: </${a3}>`);
            c3 && e2.unpairedTagsSet.has(c3) && (this.matcher.pop(), this.tagsNodeStack.pop()), this.matcher.pop(), this.isCurrentNodeStopNode = false, r2 = this.tagsNodeStack.pop() || i2, e2.captureMetaData && r2 && r2.addEndIndex(Gt(o3 + 1, n2)), s2 = "", l2 = o3;
          } else if (63 === c2) {
            let i3 = Jt(t2, l2, false, "?>");
            if (!i3) throw new Error("Pi Tag is not closed.");
            s2 = this.saveTextToParentTag(s2, r2, this.readonlyMatcher);
            const a3 = this.buildAttributesMap(i3.tagExp, this.matcher, i3.tagName, true);
            if (a3) {
              const t3 = a3[this.options.attributeNamePrefix + "version"];
              this.entityDecoder.setXmlVersion(Number(t3) || 1), o2.setXmlVersion(Number(t3) || 1);
            }
            if (e2.ignoreDeclaration && "?xml" === i3.tagName || e2.ignorePiTags) ;
            else {
              const t3 = new C(i3.tagName);
              t3.add(e2.textNodeName, ""), i3.tagName !== i3.tagExp && i3.attrExpPresent && true !== e2.ignoreAttributes && (t3[":@"] = a3);
              const s3 = e2.captureMetaData ? Gt(l2, n2) : l2;
              this.addChild(r2, t3, this.readonlyMatcher, s3), e2.captureMetaData && r2.addEndIndex(Gt(i3.closeIndex + 2, n2));
            }
            l2 = i3.closeIndex + 1;
          } else if (33 === c2 && 45 === t2.charCodeAt(l2 + 2) && 45 === t2.charCodeAt(l2 + 3)) {
            const n3 = Ht(t2, "-->", l2 + 4, "Comment is not closed.");
            if (e2.commentPropName) {
              const i3 = t2.substring(l2 + 4, n3 - 2);
              s2 = this.saveTextToParentTag(s2, r2, this.readonlyMatcher), r2.add(e2.commentPropName, [{ [e2.textNodeName]: i3 }]);
            }
            l2 = n3;
          } else if (33 === c2 && 68 === t2.charCodeAt(l2 + 2)) {
            if (this.doctypefound) throw new Error("Multiple DOCTYPE declarations found.");
            this.doctypefound = true;
            const e3 = o2.readDocType(t2, l2);
            this.entityDecoder.addInputEntities(e3.entities), l2 = e3.i;
          } else if (33 === c2 && 91 === t2.charCodeAt(l2 + 2)) {
            const n3 = Ht(t2, "]]>", l2, "CDATA is not closed.") - 2, i3 = t2.substring(l2 + 9, n3);
            s2 = this.saveTextToParentTag(s2, r2, this.readonlyMatcher);
            let o3 = this.parseTextData(i3, r2.tagname, this.readonlyMatcher, true, false, true, true);
            null == o3 && (o3 = ""), e2.cdataPropName ? r2.add(e2.cdataPropName, [{ [e2.textNodeName]: i3 }]) : r2.add(e2.textNodeName, o3), l2 = n3 + 2;
          } else {
            let o3 = Jt(t2, l2, e2.removeNSPrefix);
            if (!o3) {
              const e3 = t2.substring(Math.max(0, l2 - 50), Math.min(a2, l2 + 50));
              throw new Error(`readTagExp returned undefined at position ${l2}. Context: "${e3}"`);
            }
            let c3 = o3.tagName;
            const p2 = o3.rawTagName;
            let h2 = o3.tagExp, d2 = o3.attrExpPresent, u2 = o3.closeIndex;
            if ({ tagName: c3, tagExp: h2 } = te(e2.transformTagName, c3, h2, e2), e2.strictReservedNames && (c3 === e2.commentPropName || c3 === e2.cdataPropName || c3 === e2.textNodeName || c3 === e2.attributesGroupName)) throw new Error(`Invalid tag name: ${c3}`);
            r2 && s2 && "!xml" !== r2.tagname && (s2 = this.saveTextToParentTag(s2, r2, this.readonlyMatcher, false));
            const f2 = r2;
            f2 && e2.unpairedTagsSet.has(f2.tagname) && (r2 = this.tagsNodeStack.pop(), this.matcher.pop());
            let g2 = false;
            h2.length > 0 && h2.lastIndexOf("/") === h2.length - 1 && (g2 = true, "/" === c3[c3.length - 1] ? (c3 = c3.substr(0, c3.length - 1), h2 = c3) : h2 = h2.substr(0, h2.length - 1), d2 = c3 !== h2);
            let m2, x2 = null, b2 = {};
            m2 = Dt(p2), c3 !== i2.tagname && this.matcher.push(c3, {}, m2), c3 !== h2 && d2 && (x2 = this.buildAttributesMap(h2, this.matcher, c3), x2 && (b2 = kt(x2, e2))), c3 !== i2.tagname && (this.isCurrentNodeStopNode = this.isItStopNode());
            const y2 = e2.captureMetaData ? Gt(l2, n2) : l2;
            if (this.isCurrentNodeStopNode) {
              let i3 = "";
              if (g2) l2 = o3.closeIndex;
              else if (e2.unpairedTagsSet.has(c3)) l2 = o3.closeIndex;
              else {
                const e3 = this.readStopNodeData(t2, p2, u2 + 1);
                if (!e3) throw new Error(`Unexpected end of ${p2}`);
                l2 = e3.i, i3 = e3.tagContent;
              }
              const s3 = new C(c3);
              x2 && (s3[":@"] = x2), s3.add(e2.textNodeName, i3), this.matcher.pop(), this.isCurrentNodeStopNode = false, this.addChild(r2, s3, this.readonlyMatcher, y2), e2.captureMetaData && r2.addEndIndex(Gt(l2 + 1, n2));
            } else {
              if (g2) {
                ({ tagName: c3, tagExp: h2 } = te(e2.transformTagName, c3, h2, e2));
                const t3 = new C(c3);
                x2 && (t3[":@"] = x2), this.addChild(r2, t3, this.readonlyMatcher, y2), e2.captureMetaData && r2.addEndIndex(Gt(u2 + 1, n2)), this.matcher.pop(), this.isCurrentNodeStopNode = false;
              } else {
                if (e2.unpairedTagsSet.has(c3)) {
                  const t3 = new C(c3);
                  x2 && (t3[":@"] = x2), this.addChild(r2, t3, this.readonlyMatcher, y2), e2.captureMetaData && r2.addEndIndex(Gt(o3.closeIndex + 1, n2)), this.matcher.pop(), this.isCurrentNodeStopNode = false, l2 = o3.closeIndex;
                  continue;
                }
                {
                  const t3 = new C(c3);
                  if (this.tagsNodeStack.length > e2.maxNestedTags) throw new Error("Maximum nested tags exceeded");
                  this.tagsNodeStack.push(r2), x2 && (t3[":@"] = x2), this.addChild(r2, t3, this.readonlyMatcher, y2), r2 = t3;
                }
              }
              s2 = "", l2 = u2;
            }
          }
        } else s2 += t2[l2];
        return i2.child;
      };
      function Gt(t2, e2) {
        let n2 = 0, i2 = e2.length;
        for (; n2 < i2; ) {
          const r2 = Math.floor((n2 + i2) / 2);
          e2[r2] < t2 ? n2 = r2 + 1 : i2 = r2;
        }
        return t2 + n2;
      }
      function Xt(t2, e2, n2, i2) {
        this.options.captureMetaData || (i2 = void 0);
        const r2 = this.options.jPath ? n2.toString() : n2, s2 = this.options.updateTag(e2.tagname, r2, e2[":@"]);
        false === s2 || ("string" == typeof s2 ? (e2.tagname = s2, t2.addChild(e2, i2)) : t2.addChild(e2, i2));
      }
      function Wt(t2, e2, n2) {
        const i2 = this.options.processEntities;
        if (!i2 || !i2.enabled) return t2;
        if (i2.allowedTags) {
          const r2 = this.options.jPath ? n2.toString() : n2;
          if (!(Array.isArray(i2.allowedTags) ? i2.allowedTags.includes(e2) : i2.allowedTags(e2, r2))) return t2;
        }
        if (i2.tagFilter) {
          const r2 = this.options.jPath ? n2.toString() : n2;
          if (!i2.tagFilter(e2, r2)) return t2;
        }
        return this.entityDecoder.decode(t2);
      }
      function zt(t2, e2, n2, i2) {
        return t2 && (void 0 === i2 && (i2 = 0 === e2.child.length), void 0 !== (t2 = this.parseTextData(t2, e2.tagname, n2, false, !!e2[":@"] && 0 !== Object.keys(e2[":@"]).length, i2)) && "" !== t2 && e2.add(this.options.textNodeName, t2), t2 = ""), t2;
      }
      function Yt() {
        return 0 !== this.stopNodeExpressionsSet.size && this.matcher.matchesAny(this.stopNodeExpressionsSet);
      }
      function Ht(t2, e2, n2, i2) {
        const r2 = t2.indexOf(e2, n2);
        if (-1 === r2) throw new Error(i2);
        return r2 + e2.length - 1;
      }
      function Qt(t2, e2, n2, i2) {
        const r2 = t2.indexOf(e2, n2);
        if (-1 === r2) throw new Error(i2);
        return r2;
      }
      function Jt(t2, e2, n2, i2 = ">") {
        const r2 = (function(t3, e3, n3 = ">") {
          const i3 = t3.length, r3 = n3.charCodeAt(0), s3 = n3.length > 1 ? n3.charCodeAt(1) : -1;
          let o3 = "", a3 = e3;
          for (let n4 = e3; n4 < i3; n4++) {
            const e4 = t3.charCodeAt(n4);
            if (34 === e4 || 39 === e4) {
              if (n4 = t3.indexOf(t3[n4], n4 + 1), -1 === n4) return;
            } else if (e4 === r3) {
              if (-1 === s3) return o3 += t3.substring(a3, n4), { data: o3, index: n4 };
              if (t3.charCodeAt(n4 + 1) === s3) return o3 += t3.substring(a3, n4), { data: o3, index: n4 };
            } else 9 === e4 && (o3 += t3.substring(a3, n4) + " ", a3 = n4 + 1);
          }
        })(t2, e2 + 1, i2);
        if (!r2) return;
        let s2 = r2.data;
        const o2 = r2.index, a2 = s2.search(/\s/);
        let l2 = s2, c2 = true;
        -1 !== a2 && (l2 = s2.substring(0, a2), s2 = s2.substring(a2 + 1).trimStart());
        const p2 = l2;
        if (n2) {
          const t3 = l2.indexOf(":");
          -1 !== t3 && (l2 = l2.substr(t3 + 1), c2 = l2 !== r2.data.substr(t3 + 1));
        }
        return { tagName: l2, tagExp: s2, closeIndex: o2, attrExpPresent: c2, rawTagName: p2 };
      }
      function Zt(t2, e2, n2) {
        const i2 = n2;
        let r2 = 1, s2 = false, o2 = -1;
        const a2 = t2.length;
        for (; n2 < a2; n2++) if ("<" === t2[n2]) {
          const a3 = t2.charCodeAt(n2 + 1);
          if (47 === a3) {
            const s3 = Qt(t2, ">", n2, `${e2} is not closed`);
            if (t2.substring(n2 + 2, s3).trim() === e2 && (r2--, 0 === r2)) return { tagContent: t2.substring(i2, n2), i: s3 };
            n2 = s3;
          } else if (63 === a3) n2 = Ht(t2, "?>", n2 + 1, "StopNode is not closed.");
          else if (33 === a3 && 45 === t2.charCodeAt(n2 + 2) && 45 === t2.charCodeAt(n2 + 3)) n2 = Ht(t2, "-->", n2 + 3, "StopNode is not closed.");
          else if (33 === a3 && 91 === t2.charCodeAt(n2 + 2)) n2 = Ht(t2, "]]>", n2, "StopNode is not closed.") - 2;
          else {
            const i3 = s2 ? void 0 : Jt(t2, n2, false);
            if (i3) i3.tagName === e2 && "/" !== i3.tagExp[i3.tagExp.length - 1] && r2++, n2 = i3.closeIndex;
            else {
              if (s2 = true, o2 < n2 && (o2 = t2.indexOf(">", n2), -1 === o2)) return;
              const i4 = t2.indexOf("<", n2 + 1);
              if (-1 === i4 || i4 > o2) {
                const i5 = t2.substring(n2 + 1, o2), s3 = i5.search(/\s/);
                (-1 === s3 ? i5 : i5.substring(0, s3)) === e2 && "/" !== i5[i5.length - 1] && r2++, n2 = o2;
              }
            }
          }
        }
      }
      function Kt(t2, e2, n2) {
        if (e2 && "string" == typeof t2) {
          const e3 = t2.trim();
          return "true" === e3 || "false" !== e3 && et(t2, n2);
        }
        return void 0 !== t2 ? t2 : "";
      }
      function te(t2, e2, n2, i2) {
        if (t2) {
          const i3 = t2(e2);
          n2 === e2 && (n2 = i3), e2 = i3;
        }
        return { tagName: e2 = ee(e2, i2), tagExp: n2 };
      }
      function ee(t2, e2) {
        if (o.includes(t2)) throw new Error(`[SECURITY] Invalid name: "${t2}" is a reserved JavaScript keyword that could cause prototype pollution`);
        return s.includes(t2) ? e2.onDangerousProperty(t2) : t2;
      }
      const ne = C.getMetaDataSymbol();
      function ie(t2, e2) {
        if (!t2 || "object" != typeof t2) return {};
        if (!e2) return t2;
        const n2 = {};
        for (const i2 in t2) i2.startsWith(e2) ? n2[i2.substring(e2.length)] = t2[i2] : n2[i2] = t2[i2];
        return n2;
      }
      function re(t2, e2, n2, i2) {
        return se(t2, e2, n2, i2);
      }
      function se(t2, e2, n2, i2) {
        let r2;
        const s2 = {};
        for (let o2 = 0; o2 < t2.length; o2++) {
          const a2 = t2[o2], l2 = oe(a2);
          if (void 0 !== l2 && l2 !== e2.textNodeName) {
            const t3 = ie(a2[":@"] || {}, e2.attributeNamePrefix);
            n2.push(l2, t3);
          }
          if (l2 === e2.textNodeName) void 0 === r2 ? r2 = a2[l2] : r2 += "" + a2[l2];
          else {
            if (void 0 === l2) continue;
            if (a2[l2]) {
              let t3 = se(a2[l2], e2, n2, i2);
              const r3 = le(t3, e2);
              if (0 === Object.keys(t3).length && e2.alwaysCreateTextNode && (t3[e2.textNodeName] = ""), a2[":@"] ? ae(t3, a2[":@"], i2, e2) : 1 !== Object.keys(t3).length || void 0 === t3[e2.textNodeName] || e2.alwaysCreateTextNode ? 0 === Object.keys(t3).length && (e2.alwaysCreateTextNode ? t3[e2.textNodeName] = "" : t3 = "") : t3 = t3[e2.textNodeName], void 0 !== a2[ne] && "object" == typeof t3 && null !== t3 && (t3[ne] = a2[ne]), void 0 !== s2[l2] && Object.prototype.hasOwnProperty.call(s2, l2)) Array.isArray(s2[l2]) || (s2[l2] = [s2[l2]]), s2[l2].push(t3);
              else {
                const n3 = e2.jPath ? i2.toString() : i2;
                e2.isArray(l2, n3, r3) ? s2[l2] = [t3] : s2[l2] = t3;
              }
              void 0 !== l2 && l2 !== e2.textNodeName && n2.pop();
            }
          }
        }
        return "string" == typeof r2 ? r2.length > 0 && (s2[e2.textNodeName] = r2) : void 0 !== r2 && (s2[e2.textNodeName] = r2), s2;
      }
      function oe(t2) {
        const e2 = Object.keys(t2);
        for (let t3 = 0; t3 < e2.length; t3++) {
          const n2 = e2[t3];
          if (":@" !== n2) return n2;
        }
      }
      function ae(t2, e2, n2, i2) {
        if (e2) {
          const r2 = Object.keys(e2), s2 = r2.length;
          for (let o2 = 0; o2 < s2; o2++) {
            const s3 = r2[o2], a2 = s3.startsWith(i2.attributeNamePrefix) ? s3.substring(i2.attributeNamePrefix.length) : s3, l2 = i2.jPath ? n2.toString() + "." + a2 : n2;
            i2.isArray(s3, l2, true, true) ? t2[s3] = [e2[s3]] : t2[s3] = e2[s3];
          }
        }
      }
      function le(t2, e2) {
        const { textNodeName: n2 } = e2, i2 = Object.keys(t2).length;
        return 0 === i2 || !(1 !== i2 || !t2[n2] && "boolean" != typeof t2[n2] && 0 !== t2[n2]);
      }
      class ce {
        constructor(t2) {
          this.externalEntities = {}, this.options = T(t2);
        }
        parse(t2, e2) {
          if ("string" != typeof t2 && t2.toString) t2 = t2 instanceof Uint8Array && ("undefined" == typeof Buffer || !Buffer.isBuffer(t2)) ? new TextDecoder("utf-8", { ignoreBOM: true }).decode(t2) : t2.toString();
          else if ("string" != typeof t2) throw new Error("XML data is accepted in String or Bytes[] form.");
          if (e2) {
            true === e2 && (e2 = {});
            const n3 = l(t2, e2);
            if (true !== n3) throw Error(`${n3.err.msg}:${n3.err.line}:${n3.err.col}`);
          }
          const n2 = new Mt(this.options, this.externalEntities), i2 = n2.parseXml(t2);
          return this.options.preserveOrder || void 0 === i2 ? i2 : re(i2, this.options, n2.matcher, n2.readonlyMatcher);
        }
        addEntity(t2, e2) {
          if (-1 !== e2.indexOf("&")) throw new Error("Entity value can't have '&'");
          if (-1 !== t2.indexOf("&") || -1 !== t2.indexOf(";")) throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
          if ("&" === e2) throw new Error("An entity with value '&' is not permitted");
          this.externalEntities[t2] = e2;
        }
        static getMetaDataSymbol() {
          return C.getMetaDataSymbol();
        }
      }
      function pe(t2) {
        return "number" == typeof t2 && Object.is(t2, -0) ? "-0" : String(t2);
      }
      function he(t2) {
        return pe(t2).replace(/--/g, "- -").replace(/--/g, "- -").replace(/-$/, "- ");
      }
      function de(t2) {
        return pe(t2).replace(/\]\]>/g, "]]]]><![CDATA[>");
      }
      function ue(t2) {
        return pe(t2).replace(/"/g, "&quot;").replace(/'/g, "&apos;");
      }
      function fe(t2, e2, n2, i2, r2) {
        if (!n2.sanitizeName) return t2;
        const s2 = !e2 && "?" === t2[0], o2 = s2 ? t2.slice(1) : t2;
        if (r2(o2)) return t2;
        const a2 = n2.sanitizeName(o2, { isAttribute: e2, matcher: i2.readOnly() });
        if ("string" != typeof a2 || !r2(a2)) throw new Error(`sanitizeName returned an invalid XML name for "${o2}"`);
        return s2 ? "?" + a2 : a2;
      }
      function ge(t2, e2) {
        let n2 = "";
        e2.format && (n2 = "\n");
        const i2 = [];
        if (e2.stopNodes && Array.isArray(e2.stopNodes)) for (let t3 = 0; t3 < e2.stopNodes.length; t3++) {
          const n3 = e2.stopNodes[t3];
          "string" == typeof n3 ? i2.push(new ot(n3)) : n3 instanceof ot && i2.push(n3);
        }
        const r2 = (function(t3, e3) {
          if (!Array.isArray(t3) || 0 === t3.length) return "1.0";
          const n3 = t3[0];
          if ("?xml" === Ne(n3)) {
            const t4 = n3[":@"];
            if (t4) {
              const n4 = e3.attributeNamePrefix + "version";
              if (t4[n4]) return t4[n4];
            }
          }
          return "1.0";
        })(t2, e2), s2 = q("qName", { xmlVersion: r2 });
        return me(t2, e2, n2, new st(), i2, s2);
      }
      function me(t2, e2, n2, i2, r2, s2) {
        let o2 = "", a2 = false;
        if (e2.maxNestedTags && i2.getDepth() > e2.maxNestedTags) throw new Error("Maximum nested tags exceeded");
        if (!Array.isArray(t2)) {
          if (null != t2) {
            let n3 = pe(t2);
            return n3 = ve(n3, e2), n3;
          }
          return "";
        }
        for (let l2 = 0; l2 < t2.length; l2++) {
          const c2 = t2[l2], p2 = Ne(c2);
          if (void 0 === p2) continue;
          const h2 = p2 === e2.textNodeName || p2 === e2.cdataPropName || p2 === e2.commentPropName ? p2 : fe(p2, false, e2, i2, s2), d2 = xe(c2[":@"], e2);
          i2.push(h2, d2);
          const u2 = we(i2, r2);
          if (h2 === e2.textNodeName) {
            let t3 = c2[p2];
            u2 || (t3 = e2.tagValueProcessor(h2, t3), t3 = ve(t3, e2)), t3 = pe(t3), a2 && (o2 += n2), o2 += t3, a2 = false, i2.pop();
            continue;
          }
          if (h2 === e2.cdataPropName) {
            a2 && (o2 += n2), o2 += `<![CDATA[${de(c2[p2][0][e2.textNodeName])}]]>`, a2 = false, i2.pop();
            continue;
          }
          if (h2 === e2.commentPropName) {
            o2 += n2 + `<!--${he(c2[p2][0][e2.textNodeName])}-->`, a2 = true, i2.pop();
            continue;
          }
          if ("?" === h2[0]) {
            o2 += ("?xml" === h2 ? "" : n2) + `<${h2}${Ee(c2[":@"], e2, u2, i2, s2)}?>`, a2 = true, i2.pop();
            continue;
          }
          let f2 = n2;
          "" !== f2 && (f2 += e2.indentBy);
          const g2 = n2 + `<${h2}${Ee(c2[":@"], e2, u2, i2, s2)}`;
          let m2;
          m2 = u2 ? be(c2[p2], e2, i2.getDepth()) : me(c2[p2], e2, f2, i2, r2, s2), -1 !== e2.unpairedTags.indexOf(h2) ? e2.suppressUnpairedNode ? o2 += g2 + ">" : o2 += g2 + "/>" : m2 && 0 !== m2.length || !e2.suppressEmptyNode ? m2 && m2.endsWith(">") ? o2 += g2 + `>${m2}${n2}</${h2}>` : (o2 += g2 + ">", m2 && "" !== n2 && (m2.includes("/>") || m2.includes("</")) ? o2 += n2 + e2.indentBy + m2 + n2 : o2 += m2, o2 += `</${h2}>`) : o2 += g2 + "/>", a2 = true, i2.pop();
        }
        return o2;
      }
      function xe(t2, e2) {
        if (!t2 || e2.ignoreAttributes) return null;
        const n2 = {};
        let i2 = false;
        for (let r2 in t2) Object.prototype.hasOwnProperty.call(t2, r2) && (n2[r2.startsWith(e2.attributeNamePrefix) ? r2.substr(e2.attributeNamePrefix.length) : r2] = ue(t2[r2]), i2 = true);
        return i2 ? n2 : null;
      }
      function be(t2, e2, n2 = 0) {
        if (e2.maxNestedTags && n2 > e2.maxNestedTags) throw new Error("Maximum nested tags exceeded");
        if (!Array.isArray(t2)) return null != t2 ? pe(t2) : "";
        let i2 = "";
        for (let r2 = 0; r2 < t2.length; r2++) {
          const s2 = t2[r2], o2 = Ne(s2);
          if (o2 === e2.textNodeName) {
            if (void 0 === s2[o2] || null === s2[o2]) continue;
            i2 += pe(s2[o2]);
          } else if (o2 === e2.cdataPropName) i2 += s2[o2][0][e2.textNodeName];
          else if (o2 === e2.commentPropName) i2 += s2[o2][0][e2.textNodeName];
          else {
            if (o2 && "?" === o2[0]) continue;
            if (o2) {
              const t3 = ye(s2[":@"], e2), r3 = be(s2[o2], e2, n2 + 1);
              r3 && 0 !== r3.length ? i2 += `<${o2}${t3}>${r3}</${o2}>` : i2 += `<${o2}${t3}/>`;
            }
          }
        }
        return i2;
      }
      function ye(t2, e2) {
        let n2 = "";
        if (t2 && !e2.ignoreAttributes) for (let i2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, i2)) continue;
          let r2 = t2[i2];
          true === r2 && e2.suppressBooleanAttributes ? n2 += ` ${i2.substr(e2.attributeNamePrefix.length)}` : n2 += ` ${i2.substr(e2.attributeNamePrefix.length)}="${ue(r2)}"`;
        }
        return n2;
      }
      function Ne(t2) {
        const e2 = Object.keys(t2);
        for (let n2 = 0; n2 < e2.length; n2++) {
          const i2 = e2[n2];
          if (Object.prototype.hasOwnProperty.call(t2, i2) && ":@" !== i2) return i2;
        }
      }
      function Ee(t2, e2, n2, i2, r2) {
        let s2 = "";
        if (t2 && !e2.ignoreAttributes) for (let o2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, o2)) continue;
          const a2 = o2.substr(e2.attributeNamePrefix.length), l2 = n2 ? a2 : fe(a2, true, e2, i2, r2);
          let c2;
          n2 ? c2 = t2[o2] : (c2 = e2.attributeValueProcessor(o2, t2[o2]), c2 = ve(c2, e2)), true === c2 && e2.suppressBooleanAttributes ? s2 += ` ${l2}` : s2 += ` ${l2}="${ue(c2)}"`;
        }
        return s2;
      }
      function we(t2, e2) {
        if (!e2 || 0 === e2.length) return false;
        for (let n2 = 0; n2 < e2.length; n2++) if (t2.matches(e2[n2])) return true;
        return false;
      }
      function ve(t2, e2) {
        if (t2 && t2.length > 0 && e2.processEntities) for (let n2 = 0; n2 < e2.entities.length; n2++) {
          const i2 = e2.entities[n2];
          t2 = t2.replace(i2.regex, i2.val);
        }
        return t2;
      }
      const Se = { attributeNamePrefix: "@_", attributesGroupName: false, textNodeName: "#text", ignoreAttributes: true, cdataPropName: false, format: false, indentBy: "  ", suppressEmptyNode: false, suppressUnpairedNode: true, suppressBooleanAttributes: true, tagValueProcessor: function(t2, e2) {
        return e2;
      }, attributeValueProcessor: function(t2, e2) {
        return e2;
      }, preserveOrder: false, commentPropName: false, unpairedTags: [], entities: [{ regex: new RegExp("&", "g"), val: "&amp;" }, { regex: new RegExp(">", "g"), val: "&gt;" }, { regex: new RegExp("<", "g"), val: "&lt;" }, { regex: new RegExp("'", "g"), val: "&apos;" }, { regex: new RegExp('"', "g"), val: "&quot;" }], processEntities: true, stopNodes: [], oneListGroup: false, maxNestedTags: 100, jPath: true, sanitizeName: false };
      function Ae(t2) {
        if (this.options = Object.assign({}, Se, t2), this.options.stopNodes && Array.isArray(this.options.stopNodes) && (this.options.stopNodes = this.options.stopNodes.map((t3) => "string" == typeof t3 && t3.startsWith("*.") ? ".." + t3.substring(2) : t3)), this.stopNodeExpressions = [], this.options.stopNodes && Array.isArray(this.options.stopNodes)) for (let t3 = 0; t3 < this.options.stopNodes.length; t3++) {
          const e3 = this.options.stopNodes[t3];
          "string" == typeof e3 ? this.stopNodeExpressions.push(new ot(e3)) : e3 instanceof ot && this.stopNodeExpressions.push(e3);
        }
        var e2;
        true === this.options.ignoreAttributes || this.options.attributesGroupName ? this.isAttribute = function() {
          return false;
        } : (this.ignoreAttributesFn = "function" == typeof (e2 = this.options.ignoreAttributes) ? e2 : Array.isArray(e2) ? (t3) => {
          for (const n2 of e2) {
            if ("string" == typeof n2 && t3 === n2) return true;
            if (n2 instanceof RegExp && n2.test(t3)) return true;
          }
        } : () => false, this.attrPrefixLen = this.options.attributeNamePrefix.length, this.isAttribute = Ce), this.processTextOrObjNode = Te, this.options.format ? (this.indentate = _e, this.tagEndChar = ">\n", this.newLine = "\n") : (this.indentate = function() {
          return "";
        }, this.tagEndChar = ">", this.newLine = "");
      }
      function Te(t2, e2, n2, i2, r2) {
        const s2 = this.extractAttributes(t2);
        if (i2.push(e2, s2), this.checkStopNode(i2)) {
          const r3 = this.buildRawContent(t2, i2.getDepth()), s3 = this.buildAttributesForStopNode(t2);
          return i2.pop(), this.buildObjectNode(r3, e2, s3, n2);
        }
        const o2 = this.j2x(t2, n2 + 1, i2, r2);
        return i2.pop(), "?" === e2[0] ? this.buildTextValNode("", e2, o2.attrStr, n2, i2) : void 0 !== t2[this.options.textNodeName] && 1 === Object.keys(t2).length ? this.buildTextValNode(t2[this.options.textNodeName], e2, o2.attrStr, n2, i2) : this.buildObjectNode(o2.val, e2, o2.attrStr, n2);
      }
      function _e(t2) {
        return this.options.indentBy.repeat(t2);
      }
      function Ce(t2) {
        return !(!t2.startsWith(this.options.attributeNamePrefix) || t2 === this.options.textNodeName) && t2.substr(this.attrPrefixLen);
      }
      Ae.prototype.build = function(t2) {
        if (this.options.preserveOrder) return ge(t2, this.options);
        {
          Array.isArray(t2) && this.options.arrayNodeName && (t2 = { [this.options.arrayNodeName]: t2 });
          const e2 = new st(), n2 = (function(t3, e3) {
            const n3 = t3 && t3["?xml"];
            if (n3 && "object" == typeof n3) {
              if (e3.attributesGroupName && n3[e3.attributesGroupName]) {
                const t5 = n3[e3.attributesGroupName][e3.attributeNamePrefix + "version"];
                if (t5) return t5;
              }
              const t4 = n3[e3.attributeNamePrefix + "version"];
              if (t4) return t4;
            }
            return "1.0";
          })(t2, this.options), i2 = q("qName", { xmlVersion: n2 });
          return this.j2x(t2, 0, e2, i2).val;
        }
      }, Ae.prototype.j2x = function(t2, e2, n2, i2) {
        let r2 = "", s2 = "";
        if (this.options.maxNestedTags && n2.getDepth() >= this.options.maxNestedTags) throw new Error("Maximum nested tags exceeded");
        const o2 = this.options.jPath ? n2.toString() : n2, a2 = this.checkStopNode(n2);
        for (let l2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, l2)) continue;
          const c2 = t2[l2], p2 = null === c2 || "object" != typeof c2, h2 = l2 === this.options.textNodeName || l2 === this.options.cdataPropName || l2 === this.options.commentPropName || this.options.attributesGroupName && l2 === this.options.attributesGroupName || p2 && this.isAttribute(l2) ? l2 : fe(l2, false, this.options, n2, i2);
          if (void 0 === t2[l2]) this.isAttribute(l2) && (s2 += "");
          else if (null === t2[l2]) this.isAttribute(l2) || h2 === this.options.cdataPropName || h2 === this.options.commentPropName ? s2 += "" : "?" === h2[0] ? s2 += this.indentate(e2) + "<" + h2 + "?" + this.tagEndChar : s2 += this.indentate(e2) + "<" + h2 + "/" + this.tagEndChar;
          else if (t2[l2] instanceof Date) s2 += this.buildTextValNode(t2[l2], h2, "", e2, n2);
          else if ("object" != typeof t2[l2]) {
            const c3 = this.isAttribute(l2);
            if (c3 && !this.ignoreAttributesFn(c3, o2)) {
              const e3 = fe(c3, true, this.options, n2, i2);
              r2 += this.buildAttrPairStr(e3, pe(t2[l2]), a2);
            } else if (!c3) if (l2 === this.options.textNodeName) {
              let e3 = this.options.tagValueProcessor(l2, pe(t2[l2]));
              s2 += this.replaceEntitiesValue(e3);
            } else {
              n2.push(h2);
              const i3 = this.checkStopNode(n2);
              if (n2.pop(), i3) {
                const n3 = pe(t2[l2]);
                s2 += "" === n3 ? this.indentate(e2) + "<" + h2 + this.closeTag(h2) + this.tagEndChar : this.indentate(e2) + "<" + h2 + ">" + n3 + "</" + h2 + this.tagEndChar;
              } else s2 += this.buildTextValNode(t2[l2], h2, "", e2, n2);
            }
          } else if (Array.isArray(t2[l2])) {
            const r3 = t2[l2].length;
            let o3 = "", a3 = "";
            for (let c3 = 0; c3 < r3; c3++) {
              const r4 = t2[l2][c3];
              if (void 0 === r4) ;
              else if (null === r4) {
                const t3 = this.indentate(e2) + "<" + h2 + ("?" === h2[0] ? "?" : "/") + this.tagEndChar;
                this.options.oneListGroup ? s2 += t3 : o3 += t3;
              } else if ("object" != typeof r4 || r4 instanceof Date) if (this.options.oneListGroup) {
                let t3 = this.options.tagValueProcessor(h2, r4);
                t3 = this.replaceEntitiesValue(t3), t3 = pe(t3), o3 += t3;
              } else {
                n2.push(h2);
                const t3 = this.checkStopNode(n2);
                if (n2.pop(), t3) {
                  const t4 = pe(r4);
                  o3 += "" === t4 ? this.indentate(e2) + "<" + h2 + this.closeTag(h2) + this.tagEndChar : this.indentate(e2) + "<" + h2 + ">" + t4 + "</" + h2 + this.tagEndChar;
                } else o3 += this.buildTextValNode(r4, h2, "", e2, n2);
              }
              else if (this.options.oneListGroup) {
                n2.push(h2);
                const t3 = this.j2x(r4, e2 + 1, n2, i2);
                n2.pop(), o3 += t3.val, this.options.attributesGroupName && r4.hasOwnProperty(this.options.attributesGroupName) && (a3 += t3.attrStr);
              } else o3 += this.processTextOrObjNode(r4, h2, e2, n2, i2);
            }
            this.options.oneListGroup && (o3 = this.buildObjectNode(o3, h2, a3, e2)), s2 += o3;
          } else if (this.options.attributesGroupName && l2 === this.options.attributesGroupName) {
            const e3 = Object.keys(t2[l2]), s3 = e3.length;
            for (let o3 = 0; o3 < s3; o3++) {
              const s4 = t2[l2][e3[o3]];
              if (null == s4) continue;
              const c3 = fe(e3[o3], true, this.options, n2, i2);
              r2 += this.buildAttrPairStr(c3, pe(s4), a2);
            }
          } else s2 += this.processTextOrObjNode(t2[l2], h2, e2, n2, i2);
        }
        return { attrStr: r2, val: s2 };
      }, Ae.prototype.buildAttrPairStr = function(t2, e2, n2) {
        return n2 || (e2 = this.options.attributeValueProcessor(t2, pe(e2)), e2 = this.replaceEntitiesValue(e2)), this.options.suppressBooleanAttributes && "true" === e2 ? " " + t2 : " " + t2 + '="' + ue(e2) + '"';
      }, Ae.prototype.extractAttributes = function(t2) {
        if (!t2 || "object" != typeof t2) return null;
        const e2 = {};
        let n2 = false;
        if (this.options.attributesGroupName && t2[this.options.attributesGroupName]) {
          const i2 = t2[this.options.attributesGroupName];
          for (let t3 in i2) Object.prototype.hasOwnProperty.call(i2, t3) && (e2[t3.startsWith(this.options.attributeNamePrefix) ? t3.substring(this.options.attributeNamePrefix.length) : t3] = ue(i2[t3]), n2 = true);
        } else for (let i2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, i2)) continue;
          const r2 = this.isAttribute(i2);
          r2 && (e2[r2] = ue(t2[i2]), n2 = true);
        }
        return n2 ? e2 : null;
      }, Ae.prototype.buildRawContent = function(t2, e2 = 0) {
        if (this.options.maxNestedTags && e2 >= this.options.maxNestedTags) throw new Error("Maximum nested tags exceeded");
        if ("string" == typeof t2) return t2;
        if ("object" != typeof t2 || null === t2) return String(t2);
        if (void 0 !== t2[this.options.textNodeName]) {
          const e3 = t2[this.options.textNodeName];
          return null === e3 ? "" : pe(e3);
        }
        let n2 = "";
        for (let i2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, i2)) continue;
          if (this.isAttribute(i2)) continue;
          if (this.options.attributesGroupName && i2 === this.options.attributesGroupName) continue;
          const r2 = t2[i2];
          if (void 0 !== r2) if (null !== r2 || i2 === this.options.textNodeName) if (i2 === this.options.textNodeName) n2 += r2;
          else if (Array.isArray(r2)) {
            for (let t3 of r2) if ("string" == typeof t3 || "number" == typeof t3) n2 += `<${i2}>${t3}</${i2}>`;
            else if ("object" == typeof t3 && null !== t3) {
              const r3 = this.buildRawContent(t3, e2 + 1), s2 = this.buildAttributesForStopNode(t3);
              n2 += "" === r3 ? `<${i2}${s2}/>` : `<${i2}${s2}>${r3}</${i2}>`;
            }
          } else if ("object" == typeof r2 && null !== r2) {
            const t3 = this.buildRawContent(r2, e2 + 1), s2 = this.buildAttributesForStopNode(r2);
            n2 += "" === t3 ? `<${i2}${s2}/>` : `<${i2}${s2}>${t3}</${i2}>`;
          } else n2 += `<${i2}>${r2}</${i2}>`;
          else n2 += `<${i2}/>`;
        }
        return n2;
      }, Ae.prototype.buildAttributesForStopNode = function(t2) {
        if (!t2 || "object" != typeof t2) return "";
        let e2 = "";
        if (this.options.attributesGroupName && t2[this.options.attributesGroupName]) {
          const n2 = t2[this.options.attributesGroupName];
          for (let t3 in n2) {
            if (!Object.prototype.hasOwnProperty.call(n2, t3)) continue;
            const i2 = t3.startsWith(this.options.attributeNamePrefix) ? t3.substring(this.options.attributeNamePrefix.length) : t3, r2 = n2[t3];
            true === r2 && this.options.suppressBooleanAttributes ? e2 += " " + i2 : e2 += " " + i2 + '="' + ue(r2) + '"';
          }
        } else for (let n2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, n2)) continue;
          const i2 = this.isAttribute(n2);
          if (i2) {
            const r2 = t2[n2];
            true === r2 && this.options.suppressBooleanAttributes ? e2 += " " + i2 : e2 += " " + i2 + '="' + ue(r2) + '"';
          }
        }
        return e2;
      }, Ae.prototype.buildObjectNode = function(t2, e2, n2, i2) {
        if ("" === t2) return "?" === e2[0] ? this.indentate(i2) + "<" + e2 + n2 + "?" + this.tagEndChar : this.indentate(i2) + "<" + e2 + n2 + this.closeTag(e2) + this.tagEndChar;
        if ("?" === e2[0]) return this.indentate(i2) + "<" + e2 + n2 + "?" + this.tagEndChar;
        {
          let r2 = "</" + e2 + this.tagEndChar, s2 = "";
          return "?" === e2[0] && (s2 = "?", r2 = ""), !n2 && "" !== n2 || -1 !== t2.indexOf("<") ? false !== this.options.commentPropName && e2 === this.options.commentPropName && 0 === s2.length ? this.indentate(i2) + `<!--${he(t2)}-->` + this.newLine : this.indentate(i2) + "<" + e2 + n2 + s2 + this.tagEndChar + t2 + this.indentate(i2) + r2 : this.indentate(i2) + "<" + e2 + n2 + s2 + ">" + t2 + r2;
        }
      }, Ae.prototype.closeTag = function(t2) {
        let e2 = "";
        return -1 !== this.options.unpairedTags.indexOf(t2) ? this.options.suppressUnpairedNode || (e2 = "/") : e2 = this.options.suppressEmptyNode ? "/" : `></${t2}`, e2;
      }, Ae.prototype.checkStopNode = function(t2) {
        if (!this.stopNodeExpressions || 0 === this.stopNodeExpressions.length) return false;
        for (let e2 = 0; e2 < this.stopNodeExpressions.length; e2++) if (t2.matches(this.stopNodeExpressions[e2])) return true;
        return false;
      }, Ae.prototype.buildTextValNode = function(t2, e2, n2, i2, r2) {
        if (false !== this.options.cdataPropName && e2 === this.options.cdataPropName) {
          const e3 = de(t2);
          return this.indentate(i2) + `<![CDATA[${e3}]]>` + this.newLine;
        }
        if (false !== this.options.commentPropName && e2 === this.options.commentPropName) {
          const e3 = he(t2);
          return this.indentate(i2) + `<!--${e3}-->` + this.newLine;
        }
        if ("?" === e2[0]) return this.indentate(i2) + "<" + e2 + n2 + "?" + this.tagEndChar;
        {
          let r3 = this.options.tagValueProcessor(e2, t2);
          return r3 = this.replaceEntitiesValue(r3), r3 = pe(r3), "" === r3 ? this.indentate(i2) + "<" + e2 + n2 + this.closeTag(e2) + this.tagEndChar : this.indentate(i2) + "<" + e2 + n2 + ">" + r3 + "</" + e2 + this.tagEndChar;
        }
      }, Ae.prototype.replaceEntitiesValue = function(t2) {
        if (t2 && t2.length > 0 && this.options.processEntities) for (let e2 = 0; e2 < this.options.entities.length; e2++) {
          const n2 = this.options.entities[e2];
          t2 = t2.replace(n2.regex, n2.val);
        }
        return t2;
      };
      const $e = Ae, Oe = { validate: l };
      module.exports = e;
    })();
  }
});

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/server/stdio.js
import process2 from "node:process";

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  CONSTANT_CATCH: () => CONSTANT_CATCH,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  attachSchema: () => attachSchema,
  base64ToUint8Array: () => base64ToUint8Array,
  base64urlToUint8Array: () => base64urlToUint8Array,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  cloneDef: () => cloneDef,
  codePointLength: () => codePointLength,
  constantCatch: () => constantCatch,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  defineLazyInternal: () => defineLazyInternal,
  derived: () => derived,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  explicitlyAborted: () => explicitlyAborted,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  hexToUint8Array: () => hexToUint8Array,
  hide: () => hide,
  installLazyProp: () => installLazyProp,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  members: () => members,
  merge: () => merge,
  mergeDefs: () => mergeDefs,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  objectClone: () => objectClone,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  own: () => own,
  parsedType: () => parsedType,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  rawShape: () => rawShape,
  required: () => required,
  safeExtend: () => safeExtend,
  shallowClone: () => shallowClone,
  sizeCaps: () => sizeCaps,
  slugify: () => slugify,
  stringifyPrimitive: () => stringifyPrimitive,
  toZod: () => toZod,
  uint8ArrayToBase64: () => uint8ArrayToBase64,
  uint8ArrayToBase64url: () => uint8ArrayToBase64url,
  uint8ArrayToHex: () => uint8ArrayToHex,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function toZod() {
  return (schema) => schema;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error("Unexpected value in exhaustive check");
}
function assert(_) {
}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values2 = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values2;
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
var Cached = class {
  constructor(getter) {
    this._getter = getter;
    this._value = void 0;
  }
  get value() {
    const getter = this._getter;
    if (getter !== void 0) {
      this._value = getter();
      this._getter = void 0;
    }
    return this._value;
  }
};
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input === null || input === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step2) {
  const ratio = val / step2;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object3, key, getter) {
  let value = void 0;
  Object.defineProperty(object3, key, {
    get() {
      if (value === EVALUATING) {
        return void 0;
      }
      if (value === void 0) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object3, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
function objectClone(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function cloneDef(schema) {
  return mergeDefs(schema._zod.def);
}
function getElementAtPath(obj, path2) {
  if (!path2)
    return obj;
  return path2.reduce((acc, key) => acc?.[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str4 = "";
  for (let i = 0; i < length; i++) {
    str4 += chars[Math.floor(Math.random() * chars.length)];
  }
  return str4;
}
function esc(str4) {
  return JSON.stringify(str4);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === void 0)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return "promise";
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return "map";
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return "set";
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return "date";
      }
      if (typeof File !== "undefined" && data instanceof File) {
        return "file";
      }
      return "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
};
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str4) {
  return str4.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      target ?? (target = getter());
      return Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      target ?? (target = getter());
      return Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      target ?? (target = getter());
      return Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      target ?? (target = getter());
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      target ?? (target = getter());
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      target ?? (target = getter());
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      target ?? (target = getter());
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class2, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class2 && ((value, key) => selected && !selected.has(key) ? value : new Class2({ type: "optional", innerType: value })));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class2, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => (
    // overwrite with non-optional
    selected && !selected.has(key) ? value : new Class2({ type: "nonoptional", innerType: value })
  ));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path2, issues) {
  return issues.map((iss) => {
    var _a3;
    (_a3 = iss).path ?? (_a3.path = []);
    iss.path.unshift(path2);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a3;
  for (let i = start; i < issues.length; i++) {
    (_a3 = issues[i]).schema ?? (_a3.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config2) {
  var _a3;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a3 = iss).schema ?? (_a3.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str4) {
  const units = str4.length;
  if (!highSurrogate.test(str4))
    return units;
  let count = units;
  for (let i = 0; i < units - 1; i++) {
    if ((str4.charCodeAt(i) & 64512) === 55296 && (str4.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => {
    return Number.isNaN(Number.parseInt(k, 10));
  }).map((el) => el[1]);
}
function base64ToUint8Array(base642) {
  const binaryString = atob(base642);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}
function uint8ArrayToBase64(bytes) {
  let binaryString = "";
  for (let i = 0; i < bytes.length; i++) {
    binaryString += String.fromCharCode(bytes[i]);
  }
  return btoa(binaryString);
}
function base64urlToUint8Array(base64url2) {
  const base642 = base64url2.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - base642.length % 4) % 4);
  return base64ToUint8Array(base642 + padding);
}
function uint8ArrayToBase64url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function hexToUint8Array(hex) {
  const cleanHex = hex.replace(/^0x/, "");
  if (cleanHex.length % 2 !== 0) {
    throw new Error("Invalid hex string length");
  }
  const bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2) {
    bytes[i / 2] = Number.parseInt(cleanHex.slice(i, i + 2), 16);
  }
  return bytes;
}
function uint8ArrayToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var Class = class {
  constructor(..._args) {
  }
};
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? void 0 : proto;
}
var installing;
var broke = false;
var breaker = {
  configurable: true,
  get() {
    broke = true;
    return void 0;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = void 0;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: void 0 };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a;
var _zodDesc = { value: void 0, enumerable: false };
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer3, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = /* @__PURE__ */ new Set();
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = void 0;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer3(inst, def);
    if (initialized) {
      const own2 = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own2;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own2;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto2 = _.prototype;
    for (const k in proto2) {
      if (!Object.prototype.hasOwnProperty.call(proto2, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto2[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = void 0;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $ZodAsyncError = class extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
};
var $ZodEncodeError = class extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
};
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
var _issuesDesc = { value: void 0, enumerable: false };
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = void 0;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, void 0, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error2.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error3, path2 = []) => {
    for (const issue2 of error3.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, [...path2, ...issue2.path]));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, [...path2, ...issue2.path]);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, [...path2, ...issue2.path]);
      } else {
        const fullpath = [...path2, ...issue2.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue2));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue2));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node2 = curr[el];
            if (terminal) {
              node2._errors.push(mapper(issue2));
            }
            curr = node2;
            i++;
          }
        }
      }
    }
  };
  processError(error2);
  return fieldErrors;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError();
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
function failure(Err, issues, ctx) {
  let error2;
  return {
    success: false,
    get error() {
      if (!error2) {
        error2 = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = void 0;
        ctx = void 0;
      }
      return error2;
    },
    set error(e) {
      error2 = e;
      issues = void 0;
      ctx = void 0;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = ((schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== void 0) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === void 0)
      return false;
  }
  return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
var _encode = (_Err) => {
  const parse3 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse3(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decode = (_Err) => {
  const parse3 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse3(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _encodeAsync = (_Err) => {
  const parseAsync3 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync3(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decodeAsync = (_Err) => {
  const parseAsync3 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync3(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version2) => {
  if (!version2)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a3;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a3 = inst._zod).onattach ?? (_a3.onattach = []);
});
var _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.length !== void 0;
};
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      def.value !== BigInt(0) && payload.value % def.value === BigInt(0)
    ) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units > def.maximum ? codePointLength(input) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a3, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a3 = inst._zod).check ?? (_a3.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split("\n").filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join("\n")}
};`);
    return factory(...Object.values(this.closed));
  }
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a3;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary2) => {
            return handleCanaryResult(canary2, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {
      }
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var URL_BAD_FORMAT = 1;
var URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
  hostname.lastIndex = 0;
  return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url = validateURL(trimmed, def);
      if (url === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
});
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base642 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base642.padEnd(Math.ceil(base642.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = /* @__PURE__ */ new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse3 = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse3(payload, ctx);
  };
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== void 0 && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === void 0) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
    }
    return;
  }
  if (result.value === void 0) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = void 0;
    }
  } else {
    final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, /* @__PURE__ */ new Set());
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== void 0)
          propValues[key].add(void 0);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo2 = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo: memo2, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = /* @__PURE__ */ Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo2 ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== void 0;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return void 0;
  });
  const first2 = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first2) {
      return first2(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleUnionResults(results2, payload, inst, ctx);
    });
  };
});
function discriminatorMap(def) {
  const map = /* @__PURE__ */ new Map();
  for (const option of def.options) {
    const values2 = option._zod.propValues?.[def.discriminator];
    if (!values2 || values2.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values2) {
      if (map.has(value)) {
        if (value !== void 0)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map.set(value, null);
      } else {
        map.set(value, option);
      }
    }
  }
  return map;
}
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if (pv[zod.def.discriminator]?.has(void 0))
        undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          assignProp(propValues, k, /* @__PURE__ */ new Set());
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1)
      propValues[zod.def.discriminator]?.delete(void 0);
    return propValues;
  });
  def.options.forEach((option, i) => {
    const propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const value = input?.[def.discriminator];
    const opt = disc.value.get(value);
    if (opt && (value !== void 0 || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value2) => disc.value.get(value2) !== null),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left2, right2]) => {
        return handleIntersectionResults(payload, left2, right2);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = /* @__PURE__ */ new Map();
  let unrecIssue;
  const keyIssues = /* @__PURE__ */ new Map();
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values2 = def.keyType._zod.values;
    if (values2 && !def.partial) {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = /* @__PURE__ */ new Set();
      for (const key of values2) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result2) => {
              if (result2.issues.length) {
                payload.issues.push(...prefixIssues(key, result2.issues));
              }
              payload.value[outKey] = result2.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else if (values2) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => {
            if (result2.issues.length) {
              payload.issues.push(...prefixIssues(key, result2.issues));
            }
            payload.value[outKey] = result2.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values2 = getEnumValues(def.entries);
  const valuesSet = new Set(values2);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: values2,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values2 = new Set(def.values);
  inst._zod.values = values2;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values2.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? void 0 : result.value;
  return payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values2 = zod.def.innerType._zod.values;
    return values2 ? /* @__PURE__ */ new Set([...values2, void 0]) : void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result2) => handleOptionalResult(payload, result2));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleDefaultResult(result2, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === void 0) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleNonOptionalResult(result2, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === void 0) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleCatchResult(payload, result2, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right2) => handlePipeResult(right2, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left2) => handlePipeResult(left2, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodPreprocess = /* @__PURE__ */ $constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
});
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r2) => handleRefineResult(r2, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
};
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap();
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
function isRecursive(inst, stack, resolve2) {
  const cached2 = recursive.get(inst);
  if (cached2 !== void 0)
    return cached2 ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack, resolve2);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve2) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge2 = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge2(raw ? shape(raw, true) : ASSUMED);
      check(def.catchall);
      break;
    }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType);
      check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check(el);
      break;
    case "intersection":
      check(def.left);
      check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in);
      check(def.out);
      break;
    case "function":
      check(def.input);
      check(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const inner = def._cachedInner ?? (resolve2 ? inst._zod.innerType : void 0);
      merge2(inner ? isRecursive(inner, stack, false) : ASSUMED);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      kind;
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check(value);
        else if (Array.isArray(value))
          for (const el of value)
            check(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = /* @__PURE__ */ new WeakMap();
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
var handoff;
var open = [];
var memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = void 0;
    const entry2 = { value: empty, issues: null };
    bucket.set(payload.value, entry2);
    open.push(entry2);
    return empty;
  },
  guard(inst) {
    var _a3;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError();
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a3;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === void 0) {
          const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = void 0;
        const entry2 = open.length > depth ? open.pop() : void 0;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry2)
              entry2.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry2)
          entry2.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input) {
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type": {
        const expected = getTypeName(issue2.expected);
        const receivedType = parsedType(issue2.input);
        const received = getTypeName(receivedType, issue2.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        if (issue2.options && Array.isArray(issue2.options) && issue2.options.length > 0) {
          const opts = issue2.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue2.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a2;
var $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    const meta2 = _meta[0];
    this._map.set(schema, meta2);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.set(meta2.id, schema);
    }
    return this;
  }
  clear() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
    return this;
  }
  remove(schema) {
    const meta2 = this._map.get(schema);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.delete(meta2.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : void 0;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class2, params) {
  return new Class2({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _custom(Class2, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _refine(Class2, fn, _params) {
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = /* @__PURE__ */ _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {
    }),
    io: params?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? void 0
  };
}
function handleUnrepresentable(schema, ctx, json, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === void 0 || result === "throw")
    throw new Error(message);
  Object.assign(json, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a3;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = void 0;
  ctx.sharedEmitDoneFor = void 0;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta2 = ctx.metadataRegistry.get(schema);
  if (meta2)
    assignProps(result.schema, meta2);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a3 = result.schema).default ?? (_a3.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = /* @__PURE__ */ new Map();
  for (const entry2 of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry2[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry2[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry2[0]);
    }
  }
  const makeURI = (entry2) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry2[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id2) => id2);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry2[1].defId ?? entry2[1].schema.id ?? `schema${ctx.counter++}`;
      entry2[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry2[1] === root && !entry2[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry2[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry2) => {
    if (entry2[1].schema.$ref) {
      return;
    }
    const seen = entry2[1];
    const { ref, defId } = makeURI(entry2);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema2 = seen.schema;
    for (const key in schema2) {
      delete schema2[key];
    }
    schema2.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry2 of ctx.seen.entries()) {
      const seen = entry2[1];
      if (seen.cycle) {
        throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    }
  }
  for (const entry2 of ctx.seen.entries()) {
    const seen = entry2[1];
    if (schema === entry2[0]) {
      extractToDef(entry2);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry2[0])?.id;
      if (schema !== entry2[0] && ext) {
        extractToDef(entry2);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry2[0])?.id;
    if (id) {
      extractToDef(entry2);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry2);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry2);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]);
var UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members2) {
  const objects = [];
  for (const member of members2) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required2 = /* @__PURE__ */ new Set();
  for (const object3 of objects) {
    for (const key in object3.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === void 0)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object3.required ?? [])
      required2.add(key);
  }
  const folded = { type: "object", properties };
  if (required2.size)
    folded.required = [...required2];
  if (objects.every((object3) => object3.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object3 of objects) {
      const constraint = undeclaredConstraint(object3);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json) {
  const allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union2 = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union2[k]));
    if (Object.keys(union2).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union2);
    const branches = union2[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json.allOf;
  assignProps(json, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema2 = seen.def ?? seen.schema;
    const _cached = { ...schema2 };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema2.allOf = schema2.allOf ?? [];
        schema2.allOf.push(refSchema);
      } else {
        assignProps(schema2, refSchema);
      }
      assignProps(schema2, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema2[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema2[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema2.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema2) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema2[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema2,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry2 of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry2[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry2 of ctx.seen.entries()) {
        compactTypeUnion(entry2[1].def ?? entry2[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = /* @__PURE__ */ new Map();
      for (const seen of ctx.seen.values()) {
        for (const json of [seen.schema, seen.def]) {
          const allOf = json?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json);
          else
            carriers.set(allOf, [json]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json of carriers.get(allOf) ?? [])
          foldIntersection(json);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {
  } else {
  }
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== void 0 && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry2 of ctx.seen.entries()) {
      const seen = entry2[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) {
  } else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  if (agg[key] === void 0 || value > agg[key])
    agg[key] = value;
};
var narrowMax = (agg, key, value) => {
  if (agg[key] === void 0 || value < agg[key])
    agg[key] = value;
};
var narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
  agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
var contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== void 0)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== void 0)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== void 0)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== void 0)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== void 0)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== void 0) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
};
var exactPatterns = /* @__PURE__ */ new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time" || laxFormat) {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = /* @__PURE__ */ new Set();
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first2, ...rest] = divisors;
    if (first2 !== void 0)
      json.multipleOf = first2;
    if (rest.length)
      json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {
};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values2 = getEnumValues(def.entries);
  if (values2.length === 0) {
    json.not = {};
    return;
  }
  if (values2.every((v) => typeof v === "number"))
    json.type = "number";
  if (values2.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values2;
};
var literalProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === void 0) {
      if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {
  } else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json.type = "object";
  json.properties = {};
  for (const key in shape) {
    assignProp(json.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
  ctx.intersections.push(allOf);
};
function stringifyKeyNames(bySchema, json, visited) {
  if (json.$ref) {
    if (visited.has(json))
      return json;
    visited.add(json);
    const def = bySchema.get(json)?.def;
    if (!def)
      return json;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json = { ...json, [keyword]: mapped };
  }
  const types = Array.isArray(json.type) ? json.type : [json.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values2 = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
  if (!numericType && !values2?.some((v) => typeof v === "number"))
    return json;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values2)
    rest.pattern = (types.includes("number") ? number : integer).source;
  return rest;
}
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
  const bySchema = /* @__PURE__ */ new Map();
  for (const entry2 of ctx.seen.values()) {
    if (entry2.def && !bySchema.has(entry2.schema))
      bySchema.set(entry2.schema, entry2);
  }
  const rewrites = /* @__PURE__ */ new Map();
  for (const record2 of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record2);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry2 of ctx.seen.values()) {
    for (const carrier of [entry2.schema, entry2.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues.map(String);
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(void 0);
  } catch {
    handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue2) => {
    self.issues.push(issue2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues2) => {
    self.issues.push(...issues2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, void 0, {
  Parent: Error
});

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/parse.js
var parse = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en_default());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(util_exports.mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta2) {
    reg.add(this, meta2);
    return this;
  },
  refine(check, params) {
    return this.check(refine(check, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return util_exports.hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    util_exports.own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse2(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    util_exports.own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ $constructor(
  "_ZodString",
  (inst, def) => {
    $ZodString.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  },
  /* @__PURE__ */ util_exports.derived({
    format: (inst) => aggregateChecks(inst).format ?? null,
    minLength: (inst) => aggregateChecks(inst).minimum ?? null,
    maxLength: (inst) => aggregateChecks(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  })
);
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor(
  "ZodNumber",
  (inst, def) => {
    $ZodNumber.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
    inst.isFinite = true;
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => {
      const { minimum, exclusiveMinimum } = aggregateChecks(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      const { maximum, exclusiveMaximum } = aggregateChecks(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      const { isInt, multipleOf } = aggregateChecks(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  util_exports.installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return util_exports.extend(this, incoming);
  },
  safeExtend(incoming) {
    return util_exports.safeExtend(this, incoming);
  },
  merge(other) {
    return util_exports.merge(this, other);
  },
  pick(mask) {
    return util_exports.pick(this, mask);
  },
  omit(mask) {
    return util_exports.omit(this, mask);
  },
  partial(...args) {
    return util_exports.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return util_exports.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return util_exports.required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...util_exports.normalizeParams(params)
  };
  return new ZodObject(def);
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...util_exports.normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...util_exports.normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values2, params) => {
    const newEntries = {};
    for (const value of values2) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values2, params) => {
    const newEntries = { ...def.entries };
    for (const value of values2) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values2, params) {
  const entries = Array.isArray(values2) ? Object.fromEntries(values2.map((v) => [v, v])) : values2;
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(util_exports.issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(util_exports.issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : util_exports.constantCatch(catchValue)
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodPreprocess = /* @__PURE__ */ $constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodPreprocess.init(inst, def);
});
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function custom(fn, _params) {
  return _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/iso.js
var iso_exports = {};
__export(iso_exports, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date2,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
function date2(params) {
  return _isoDate(ZodISODate, params);
}
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/types.js
var LATEST_PROTOCOL_VERSION = "2025-11-25";
var SUPPORTED_PROTOCOL_VERSIONS = [LATEST_PROTOCOL_VERSION, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"];
var RELATED_TASK_META_KEY = "io.modelcontextprotocol/related-task";
var JSONRPC_VERSION = "2.0";
var AssertObjectSchema = custom((v) => v !== null && (typeof v === "object" || typeof v === "function"));
var ProgressTokenSchema = union([string2(), number2().int()]);
var CursorSchema = string2();
var TaskCreationParamsSchema = looseObject({
  /**
   * Requested duration in milliseconds to retain task from creation.
   */
  ttl: number2().optional(),
  /**
   * Time in milliseconds to wait between task status requests.
   */
  pollInterval: number2().optional()
});
var TaskMetadataSchema = object({
  ttl: number2().optional()
});
var RelatedTaskMetadataSchema = object({
  taskId: string2()
});
var RequestMetaSchema = looseObject({
  /**
   * If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.
   */
  progressToken: ProgressTokenSchema.optional(),
  /**
   * If specified, this request is related to the provided task.
   */
  [RELATED_TASK_META_KEY]: RelatedTaskMetadataSchema.optional()
});
var BaseRequestParamsSchema = object({
  /**
   * See [General fields: `_meta`](/specification/draft/basic/index#meta) for notes on `_meta` usage.
   */
  _meta: RequestMetaSchema.optional()
});
var TaskAugmentedRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * If specified, the caller is requesting task-augmented execution for this request.
   * The request will return a CreateTaskResult immediately, and the actual result can be
   * retrieved later via tasks/result.
   *
   * Task augmentation is subject to capability negotiation - receivers MUST declare support
   * for task augmentation of specific request types in their capabilities.
   */
  task: TaskMetadataSchema.optional()
});
var isTaskAugmentedRequestParams = (value) => TaskAugmentedRequestParamsSchema.safeParse(value).success;
var RequestSchema = object({
  method: string2(),
  params: BaseRequestParamsSchema.loose().optional()
});
var NotificationsParamsSchema = object({
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: RequestMetaSchema.optional()
});
var NotificationSchema = object({
  method: string2(),
  params: NotificationsParamsSchema.loose().optional()
});
var ResultSchema = looseObject({
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: RequestMetaSchema.optional()
});
var RequestIdSchema = union([string2(), number2().int()]);
var JSONRPCRequestSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  id: RequestIdSchema,
  ...RequestSchema.shape
}).strict();
var isJSONRPCRequest = (value) => JSONRPCRequestSchema.safeParse(value).success;
var JSONRPCNotificationSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  ...NotificationSchema.shape
}).strict();
var isJSONRPCNotification = (value) => JSONRPCNotificationSchema.safeParse(value).success;
var JSONRPCResultResponseSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  id: RequestIdSchema,
  result: ResultSchema
}).strict();
var isJSONRPCResultResponse = (value) => JSONRPCResultResponseSchema.safeParse(value).success;
var ErrorCode;
(function(ErrorCode2) {
  ErrorCode2[ErrorCode2["ConnectionClosed"] = -32e3] = "ConnectionClosed";
  ErrorCode2[ErrorCode2["RequestTimeout"] = -32001] = "RequestTimeout";
  ErrorCode2[ErrorCode2["ParseError"] = -32700] = "ParseError";
  ErrorCode2[ErrorCode2["InvalidRequest"] = -32600] = "InvalidRequest";
  ErrorCode2[ErrorCode2["MethodNotFound"] = -32601] = "MethodNotFound";
  ErrorCode2[ErrorCode2["InvalidParams"] = -32602] = "InvalidParams";
  ErrorCode2[ErrorCode2["InternalError"] = -32603] = "InternalError";
  ErrorCode2[ErrorCode2["UrlElicitationRequired"] = -32042] = "UrlElicitationRequired";
})(ErrorCode || (ErrorCode = {}));
var JSONRPCErrorResponseSchema = object({
  jsonrpc: literal(JSONRPC_VERSION),
  id: RequestIdSchema.optional(),
  error: object({
    /**
     * The error type that occurred.
     */
    code: number2().int(),
    /**
     * A short description of the error. The message SHOULD be limited to a concise single sentence.
     */
    message: string2(),
    /**
     * Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).
     */
    data: unknown().optional()
  })
}).strict();
var isJSONRPCErrorResponse = (value) => JSONRPCErrorResponseSchema.safeParse(value).success;
var JSONRPCMessageSchema = union([
  JSONRPCRequestSchema,
  JSONRPCNotificationSchema,
  JSONRPCResultResponseSchema,
  JSONRPCErrorResponseSchema
]);
var JSONRPCResponseSchema = union([JSONRPCResultResponseSchema, JSONRPCErrorResponseSchema]);
var EmptyResultSchema = ResultSchema.strict();
var CancelledNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The ID of the request to cancel.
   *
   * This MUST correspond to the ID of a request previously issued in the same direction.
   */
  requestId: RequestIdSchema.optional(),
  /**
   * An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.
   */
  reason: string2().optional()
});
var CancelledNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/cancelled"),
  params: CancelledNotificationParamsSchema
});
var IconSchema = object({
  /**
   * URL or data URI for the icon.
   */
  src: string2(),
  /**
   * Optional MIME type for the icon.
   */
  mimeType: string2().optional(),
  /**
   * Optional array of strings that specify sizes at which the icon can be used.
   * Each string should be in WxH format (e.g., `"48x48"`, `"96x96"`) or `"any"` for scalable formats like SVG.
   *
   * If not provided, the client should assume that the icon can be used at any size.
   */
  sizes: array(string2()).optional(),
  /**
   * Optional specifier for the theme this icon is designed for. `light` indicates
   * the icon is designed to be used with a light background, and `dark` indicates
   * the icon is designed to be used with a dark background.
   *
   * If not provided, the client should assume the icon can be used with any theme.
   */
  theme: _enum(["light", "dark"]).optional()
});
var IconsSchema = object({
  /**
   * Optional set of sized icons that the client can display in a user interface.
   *
   * Clients that support rendering icons MUST support at least the following MIME types:
   * - `image/png` - PNG images (safe, universal compatibility)
   * - `image/jpeg` (and `image/jpg`) - JPEG images (safe, universal compatibility)
   *
   * Clients that support rendering icons SHOULD also support:
   * - `image/svg+xml` - SVG images (scalable but requires security precautions)
   * - `image/webp` - WebP images (modern, efficient format)
   */
  icons: array(IconSchema).optional()
});
var BaseMetadataSchema = object({
  /** Intended for programmatic or logical use, but used as a display name in past specs or fallback */
  name: string2(),
  /**
   * Intended for UI and end-user contexts — optimized to be human-readable and easily understood,
   * even by those unfamiliar with domain-specific terminology.
   *
   * If not provided, the name should be used for display (except for Tool,
   * where `annotations.title` should be given precedence over using `name`,
   * if present).
   */
  title: string2().optional()
});
var ImplementationSchema = BaseMetadataSchema.extend({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  version: string2(),
  /**
   * An optional URL of the website for this implementation.
   */
  websiteUrl: string2().optional(),
  /**
   * An optional human-readable description of what this implementation does.
   *
   * This can be used by clients or servers to provide context about their purpose
   * and capabilities. For example, a server might describe the types of resources
   * or tools it provides, while a client might describe its intended use case.
   */
  description: string2().optional()
});
var FormElicitationCapabilitySchema = intersection(object({
  applyDefaults: boolean2().optional()
}), record(string2(), unknown()));
var ElicitationCapabilitySchema = preprocess((value) => {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    if (Object.keys(value).length === 0) {
      return { form: {} };
    }
  }
  return value;
}, intersection(object({
  form: FormElicitationCapabilitySchema.optional(),
  url: AssertObjectSchema.optional()
}), record(string2(), unknown()).optional()));
var ClientTasksCapabilitySchema = looseObject({
  /**
   * Present if the client supports listing tasks.
   */
  list: AssertObjectSchema.optional(),
  /**
   * Present if the client supports cancelling tasks.
   */
  cancel: AssertObjectSchema.optional(),
  /**
   * Capabilities for task creation on specific request types.
   */
  requests: looseObject({
    /**
     * Task support for sampling requests.
     */
    sampling: looseObject({
      createMessage: AssertObjectSchema.optional()
    }).optional(),
    /**
     * Task support for elicitation requests.
     */
    elicitation: looseObject({
      create: AssertObjectSchema.optional()
    }).optional()
  }).optional()
});
var ServerTasksCapabilitySchema = looseObject({
  /**
   * Present if the server supports listing tasks.
   */
  list: AssertObjectSchema.optional(),
  /**
   * Present if the server supports cancelling tasks.
   */
  cancel: AssertObjectSchema.optional(),
  /**
   * Capabilities for task creation on specific request types.
   */
  requests: looseObject({
    /**
     * Task support for tool requests.
     */
    tools: looseObject({
      call: AssertObjectSchema.optional()
    }).optional()
  }).optional()
});
var ClientCapabilitiesSchema = object({
  /**
   * Experimental, non-standard capabilities that the client supports.
   */
  experimental: record(string2(), AssertObjectSchema).optional(),
  /**
   * Present if the client supports sampling from an LLM.
   */
  sampling: object({
    /**
     * Present if the client supports context inclusion via includeContext parameter.
     * If not declared, servers SHOULD only use `includeContext: "none"` (or omit it).
     */
    context: AssertObjectSchema.optional(),
    /**
     * Present if the client supports tool use via tools and toolChoice parameters.
     */
    tools: AssertObjectSchema.optional()
  }).optional(),
  /**
   * Present if the client supports eliciting user input.
   */
  elicitation: ElicitationCapabilitySchema.optional(),
  /**
   * Present if the client supports listing roots.
   */
  roots: object({
    /**
     * Whether the client supports issuing notifications for changes to the roots list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the client supports task creation.
   */
  tasks: ClientTasksCapabilitySchema.optional(),
  /**
   * Extensions that the client supports. Keys are extension identifiers (vendor-prefix/extension-name).
   */
  extensions: record(string2(), AssertObjectSchema).optional()
});
var InitializeRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The latest version of the Model Context Protocol that the client supports. The client MAY decide to support older versions as well.
   */
  protocolVersion: string2(),
  capabilities: ClientCapabilitiesSchema,
  clientInfo: ImplementationSchema
});
var InitializeRequestSchema = RequestSchema.extend({
  method: literal("initialize"),
  params: InitializeRequestParamsSchema
});
var ServerCapabilitiesSchema = object({
  /**
   * Experimental, non-standard capabilities that the server supports.
   */
  experimental: record(string2(), AssertObjectSchema).optional(),
  /**
   * Present if the server supports sending log messages to the client.
   */
  logging: AssertObjectSchema.optional(),
  /**
   * Present if the server supports sending completions to the client.
   */
  completions: AssertObjectSchema.optional(),
  /**
   * Present if the server offers any prompt templates.
   */
  prompts: object({
    /**
     * Whether this server supports issuing notifications for changes to the prompt list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the server offers any resources to read.
   */
  resources: object({
    /**
     * Whether this server supports clients subscribing to resource updates.
     */
    subscribe: boolean2().optional(),
    /**
     * Whether this server supports issuing notifications for changes to the resource list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the server offers any tools to call.
   */
  tools: object({
    /**
     * Whether this server supports issuing notifications for changes to the tool list.
     */
    listChanged: boolean2().optional()
  }).optional(),
  /**
   * Present if the server supports task creation.
   */
  tasks: ServerTasksCapabilitySchema.optional(),
  /**
   * Extensions that the server supports. Keys are extension identifiers (vendor-prefix/extension-name).
   */
  extensions: record(string2(), AssertObjectSchema).optional()
});
var InitializeResultSchema = ResultSchema.extend({
  /**
   * The version of the Model Context Protocol that the server wants to use. This may not match the version that the client requested. If the client cannot support this version, it MUST disconnect.
   */
  protocolVersion: string2(),
  capabilities: ServerCapabilitiesSchema,
  serverInfo: ImplementationSchema,
  /**
   * Instructions describing how to use the server and its features.
   *
   * This can be used by clients to improve the LLM's understanding of available tools, resources, etc. It can be thought of like a "hint" to the model. For example, this information MAY be added to the system prompt.
   */
  instructions: string2().optional()
});
var InitializedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/initialized"),
  params: NotificationsParamsSchema.optional()
});
var PingRequestSchema = RequestSchema.extend({
  method: literal("ping"),
  params: BaseRequestParamsSchema.optional()
});
var ProgressSchema = object({
  /**
   * The progress thus far. This should increase every time progress is made, even if the total is unknown.
   */
  progress: number2(),
  /**
   * Total number of items to process (or total progress required), if known.
   */
  total: optional(number2()),
  /**
   * An optional message describing the current progress.
   */
  message: optional(string2())
});
var ProgressNotificationParamsSchema = object({
  ...NotificationsParamsSchema.shape,
  ...ProgressSchema.shape,
  /**
   * The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.
   */
  progressToken: ProgressTokenSchema
});
var ProgressNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/progress"),
  params: ProgressNotificationParamsSchema
});
var PaginatedRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * An opaque token representing the current pagination position.
   * If provided, the server should return results starting after this cursor.
   */
  cursor: CursorSchema.optional()
});
var PaginatedRequestSchema = RequestSchema.extend({
  params: PaginatedRequestParamsSchema.optional()
});
var PaginatedResultSchema = ResultSchema.extend({
  /**
   * An opaque token representing the pagination position after the last returned result.
   * If present, there may be more results available.
   */
  nextCursor: CursorSchema.optional()
});
var TaskStatusSchema = _enum(["working", "input_required", "completed", "failed", "cancelled"]);
var TaskSchema = object({
  taskId: string2(),
  status: TaskStatusSchema,
  /**
   * Time in milliseconds to keep task results available after completion.
   * If null, the task has unlimited lifetime until manually cleaned up.
   */
  ttl: union([number2(), _null3()]),
  /**
   * ISO 8601 timestamp when the task was created.
   */
  createdAt: string2(),
  /**
   * ISO 8601 timestamp when the task was last updated.
   */
  lastUpdatedAt: string2(),
  pollInterval: optional(number2()),
  /**
   * Optional diagnostic message for failed tasks or other status information.
   */
  statusMessage: optional(string2())
});
var CreateTaskResultSchema = ResultSchema.extend({
  task: TaskSchema
});
var TaskStatusNotificationParamsSchema = NotificationsParamsSchema.merge(TaskSchema);
var TaskStatusNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/tasks/status"),
  params: TaskStatusNotificationParamsSchema
});
var GetTaskRequestSchema = RequestSchema.extend({
  method: literal("tasks/get"),
  params: BaseRequestParamsSchema.extend({
    taskId: string2()
  })
});
var GetTaskResultSchema = ResultSchema.merge(TaskSchema);
var GetTaskPayloadRequestSchema = RequestSchema.extend({
  method: literal("tasks/result"),
  params: BaseRequestParamsSchema.extend({
    taskId: string2()
  })
});
var GetTaskPayloadResultSchema = ResultSchema.loose();
var ListTasksRequestSchema = PaginatedRequestSchema.extend({
  method: literal("tasks/list")
});
var ListTasksResultSchema = PaginatedResultSchema.extend({
  tasks: array(TaskSchema)
});
var CancelTaskRequestSchema = RequestSchema.extend({
  method: literal("tasks/cancel"),
  params: BaseRequestParamsSchema.extend({
    taskId: string2()
  })
});
var CancelTaskResultSchema = ResultSchema.merge(TaskSchema);
var ResourceContentsSchema = object({
  /**
   * The URI of this resource.
   */
  uri: string2(),
  /**
   * The MIME type of this resource, if known.
   */
  mimeType: optional(string2()),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var TextResourceContentsSchema = ResourceContentsSchema.extend({
  /**
   * The text of the item. This must only be set if the item can actually be represented as text (not binary data).
   */
  text: string2()
});
var Base64Schema = string2().refine((val) => {
  try {
    atob(val);
    return true;
  } catch {
    return false;
  }
}, { message: "Invalid Base64 string" });
var BlobResourceContentsSchema = ResourceContentsSchema.extend({
  /**
   * A base64-encoded string representing the binary data of the item.
   */
  blob: Base64Schema
});
var RoleSchema = _enum(["user", "assistant"]);
var AnnotationsSchema = object({
  /**
   * Intended audience(s) for the resource.
   */
  audience: array(RoleSchema).optional(),
  /**
   * Importance hint for the resource, from 0 (least) to 1 (most).
   */
  priority: number2().min(0).max(1).optional(),
  /**
   * ISO 8601 timestamp for the most recent modification.
   */
  lastModified: iso_exports.datetime({ offset: true }).optional()
});
var ResourceSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * The URI of this resource.
   */
  uri: string2(),
  /**
   * A description of what this resource represents.
   *
   * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
   */
  description: optional(string2()),
  /**
   * The MIME type of this resource, if known.
   */
  mimeType: optional(string2()),
  /**
   * The size of the raw resource content, in bytes (i.e., before base64 encoding or any tokenization), if known.
   *
   * This can be used by Hosts to display file sizes and estimate context window usage.
   */
  size: optional(number2()),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: optional(looseObject({}))
});
var ResourceTemplateSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * A URI template (according to RFC 6570) that can be used to construct resource URIs.
   */
  uriTemplate: string2(),
  /**
   * A description of what this template is for.
   *
   * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
   */
  description: optional(string2()),
  /**
   * The MIME type for all resources that match this template. This should only be included if all resources matching this template have the same type.
   */
  mimeType: optional(string2()),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: optional(looseObject({}))
});
var ListResourcesRequestSchema = PaginatedRequestSchema.extend({
  method: literal("resources/list")
});
var ListResourcesResultSchema = PaginatedResultSchema.extend({
  resources: array(ResourceSchema)
});
var ListResourceTemplatesRequestSchema = PaginatedRequestSchema.extend({
  method: literal("resources/templates/list")
});
var ListResourceTemplatesResultSchema = PaginatedResultSchema.extend({
  resourceTemplates: array(ResourceTemplateSchema)
});
var ResourceRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The URI of the resource to read. The URI can use any protocol; it is up to the server how to interpret it.
   *
   * @format uri
   */
  uri: string2()
});
var ReadResourceRequestParamsSchema = ResourceRequestParamsSchema;
var ReadResourceRequestSchema = RequestSchema.extend({
  method: literal("resources/read"),
  params: ReadResourceRequestParamsSchema
});
var ReadResourceResultSchema = ResultSchema.extend({
  contents: array(union([TextResourceContentsSchema, BlobResourceContentsSchema]))
});
var ResourceListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/resources/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var SubscribeRequestParamsSchema = ResourceRequestParamsSchema;
var SubscribeRequestSchema = RequestSchema.extend({
  method: literal("resources/subscribe"),
  params: SubscribeRequestParamsSchema
});
var UnsubscribeRequestParamsSchema = ResourceRequestParamsSchema;
var UnsubscribeRequestSchema = RequestSchema.extend({
  method: literal("resources/unsubscribe"),
  params: UnsubscribeRequestParamsSchema
});
var ResourceUpdatedNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.
   */
  uri: string2()
});
var ResourceUpdatedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/resources/updated"),
  params: ResourceUpdatedNotificationParamsSchema
});
var PromptArgumentSchema = object({
  /**
   * The name of the argument.
   */
  name: string2(),
  /**
   * A human-readable description of the argument.
   */
  description: optional(string2()),
  /**
   * Whether this argument must be provided.
   */
  required: optional(boolean2())
});
var PromptSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * An optional description of what this prompt provides
   */
  description: optional(string2()),
  /**
   * A list of arguments to use for templating the prompt.
   */
  arguments: optional(array(PromptArgumentSchema)),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: optional(looseObject({}))
});
var ListPromptsRequestSchema = PaginatedRequestSchema.extend({
  method: literal("prompts/list")
});
var ListPromptsResultSchema = PaginatedResultSchema.extend({
  prompts: array(PromptSchema)
});
var GetPromptRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The name of the prompt or prompt template.
   */
  name: string2(),
  /**
   * Arguments to use for templating the prompt.
   */
  arguments: record(string2(), string2()).optional()
});
var GetPromptRequestSchema = RequestSchema.extend({
  method: literal("prompts/get"),
  params: GetPromptRequestParamsSchema
});
var TextContentSchema = object({
  type: literal("text"),
  /**
   * The text content of the message.
   */
  text: string2(),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ImageContentSchema = object({
  type: literal("image"),
  /**
   * The base64-encoded image data.
   */
  data: Base64Schema,
  /**
   * The MIME type of the image. Different providers may support different image types.
   */
  mimeType: string2(),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var AudioContentSchema = object({
  type: literal("audio"),
  /**
   * The base64-encoded audio data.
   */
  data: Base64Schema,
  /**
   * The MIME type of the audio. Different providers may support different audio types.
   */
  mimeType: string2(),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ToolUseContentSchema = object({
  type: literal("tool_use"),
  /**
   * The name of the tool to invoke.
   * Must match a tool name from the request's tools array.
   */
  name: string2(),
  /**
   * Unique identifier for this tool call.
   * Used to correlate with ToolResultContent in subsequent messages.
   */
  id: string2(),
  /**
   * Arguments to pass to the tool.
   * Must conform to the tool's inputSchema.
   */
  input: record(string2(), unknown()),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var EmbeddedResourceSchema = object({
  type: literal("resource"),
  resource: union([TextResourceContentsSchema, BlobResourceContentsSchema]),
  /**
   * Optional annotations for the client.
   */
  annotations: AnnotationsSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ResourceLinkSchema = ResourceSchema.extend({
  type: literal("resource_link")
});
var ContentBlockSchema = union([
  TextContentSchema,
  ImageContentSchema,
  AudioContentSchema,
  ResourceLinkSchema,
  EmbeddedResourceSchema
]);
var PromptMessageSchema = object({
  role: RoleSchema,
  content: ContentBlockSchema
});
var GetPromptResultSchema = ResultSchema.extend({
  /**
   * An optional description for the prompt.
   */
  description: string2().optional(),
  messages: array(PromptMessageSchema)
});
var PromptListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/prompts/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var ToolAnnotationsSchema = object({
  /**
   * A human-readable title for the tool.
   */
  title: string2().optional(),
  /**
   * If true, the tool does not modify its environment.
   *
   * Default: false
   */
  readOnlyHint: boolean2().optional(),
  /**
   * If true, the tool may perform destructive updates to its environment.
   * If false, the tool performs only additive updates.
   *
   * (This property is meaningful only when `readOnlyHint == false`)
   *
   * Default: true
   */
  destructiveHint: boolean2().optional(),
  /**
   * If true, calling the tool repeatedly with the same arguments
   * will have no additional effect on the its environment.
   *
   * (This property is meaningful only when `readOnlyHint == false`)
   *
   * Default: false
   */
  idempotentHint: boolean2().optional(),
  /**
   * If true, this tool may interact with an "open world" of external
   * entities. If false, the tool's domain of interaction is closed.
   * For example, the world of a web search tool is open, whereas that
   * of a memory tool is not.
   *
   * Default: true
   */
  openWorldHint: boolean2().optional()
});
var ToolExecutionSchema = object({
  /**
   * Indicates the tool's preference for task-augmented execution.
   * - "required": Clients MUST invoke the tool as a task
   * - "optional": Clients MAY invoke the tool as a task or normal request
   * - "forbidden": Clients MUST NOT attempt to invoke the tool as a task
   *
   * If not present, defaults to "forbidden".
   */
  taskSupport: _enum(["required", "optional", "forbidden"]).optional()
});
var ToolSchema = object({
  ...BaseMetadataSchema.shape,
  ...IconsSchema.shape,
  /**
   * A human-readable description of the tool.
   */
  description: string2().optional(),
  /**
   * A JSON Schema 2020-12 object defining the expected parameters for the tool.
   * Must have type: 'object' at the root level per MCP spec.
   */
  inputSchema: object({
    type: literal("object"),
    properties: record(string2(), AssertObjectSchema).optional(),
    required: array(string2()).optional()
  }).catchall(unknown()),
  /**
   * An optional JSON Schema 2020-12 object defining the structure of the tool's output
   * returned in the structuredContent field of a CallToolResult.
   * Must have type: 'object' at the root level per MCP spec.
   */
  outputSchema: object({
    type: literal("object"),
    properties: record(string2(), AssertObjectSchema).optional(),
    required: array(string2()).optional()
  }).catchall(unknown()).optional(),
  /**
   * Optional additional tool information.
   */
  annotations: ToolAnnotationsSchema.optional(),
  /**
   * Execution-related properties for this tool.
   */
  execution: ToolExecutionSchema.optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ListToolsRequestSchema = PaginatedRequestSchema.extend({
  method: literal("tools/list")
});
var ListToolsResultSchema = PaginatedResultSchema.extend({
  tools: array(ToolSchema)
});
var CallToolResultSchema = ResultSchema.extend({
  /**
   * A list of content objects that represent the result of the tool call.
   *
   * If the Tool does not define an outputSchema, this field MUST be present in the result.
   * For backwards compatibility, this field is always present, but it may be empty.
   */
  content: array(ContentBlockSchema).default([]),
  /**
   * An object containing structured tool output.
   *
   * If the Tool defines an outputSchema, this field MUST be present in the result, and contain a JSON object that matches the schema.
   */
  structuredContent: record(string2(), unknown()).optional(),
  /**
   * Whether the tool call ended in an error.
   *
   * If not set, this is assumed to be false (the call was successful).
   *
   * Any errors that originate from the tool SHOULD be reported inside the result
   * object, with `isError` set to true, _not_ as an MCP protocol-level error
   * response. Otherwise, the LLM would not be able to see that an error occurred
   * and self-correct.
   *
   * However, any errors in _finding_ the tool, an error indicating that the
   * server does not support tool calls, or any other exceptional conditions,
   * should be reported as an MCP error response.
   */
  isError: boolean2().optional()
});
var CompatibilityCallToolResultSchema = CallToolResultSchema.or(ResultSchema.extend({
  toolResult: unknown()
}));
var CallToolRequestParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  /**
   * The name of the tool to call.
   */
  name: string2(),
  /**
   * Arguments to pass to the tool.
   */
  arguments: record(string2(), unknown()).optional()
});
var CallToolRequestSchema = RequestSchema.extend({
  method: literal("tools/call"),
  params: CallToolRequestParamsSchema
});
var ToolListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/tools/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var ListChangedOptionsBaseSchema = object({
  /**
   * If true, the list will be refreshed automatically when a list changed notification is received.
   * The callback will be called with the updated list.
   *
   * If false, the callback will be called with null items, allowing manual refresh.
   *
   * @default true
   */
  autoRefresh: boolean2().default(true),
  /**
   * Debounce time in milliseconds for list changed notification processing.
   *
   * Multiple notifications received within this timeframe will only trigger one refresh.
   * Set to 0 to disable debouncing.
   *
   * @default 300
   */
  debounceMs: number2().int().nonnegative().default(300)
});
var LoggingLevelSchema = _enum(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]);
var SetLevelRequestParamsSchema = BaseRequestParamsSchema.extend({
  /**
   * The level of logging that the client wants to receive from the server. The server should send all logs at this level and higher (i.e., more severe) to the client as notifications/logging/message.
   */
  level: LoggingLevelSchema
});
var SetLevelRequestSchema = RequestSchema.extend({
  method: literal("logging/setLevel"),
  params: SetLevelRequestParamsSchema
});
var LoggingMessageNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The severity of this log message.
   */
  level: LoggingLevelSchema,
  /**
   * An optional name of the logger issuing this message.
   */
  logger: string2().optional(),
  /**
   * The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.
   */
  data: unknown()
});
var LoggingMessageNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/message"),
  params: LoggingMessageNotificationParamsSchema
});
var ModelHintSchema = object({
  /**
   * A hint for a model name.
   */
  name: string2().optional()
});
var ModelPreferencesSchema = object({
  /**
   * Optional hints to use for model selection.
   */
  hints: array(ModelHintSchema).optional(),
  /**
   * How much to prioritize cost when selecting a model.
   */
  costPriority: number2().min(0).max(1).optional(),
  /**
   * How much to prioritize sampling speed (latency) when selecting a model.
   */
  speedPriority: number2().min(0).max(1).optional(),
  /**
   * How much to prioritize intelligence and capabilities when selecting a model.
   */
  intelligencePriority: number2().min(0).max(1).optional()
});
var ToolChoiceSchema = object({
  /**
   * Controls when tools are used:
   * - "auto": Model decides whether to use tools (default)
   * - "required": Model MUST use at least one tool before completing
   * - "none": Model MUST NOT use any tools
   */
  mode: _enum(["auto", "required", "none"]).optional()
});
var ToolResultContentSchema = object({
  type: literal("tool_result"),
  toolUseId: string2().describe("The unique identifier for the corresponding tool call."),
  content: array(ContentBlockSchema).default([]),
  structuredContent: object({}).loose().optional(),
  isError: boolean2().optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var SamplingContentSchema = discriminatedUnion("type", [TextContentSchema, ImageContentSchema, AudioContentSchema]);
var SamplingMessageContentBlockSchema = discriminatedUnion("type", [
  TextContentSchema,
  ImageContentSchema,
  AudioContentSchema,
  ToolUseContentSchema,
  ToolResultContentSchema
]);
var SamplingMessageSchema = object({
  role: RoleSchema,
  content: union([SamplingMessageContentBlockSchema, array(SamplingMessageContentBlockSchema)]),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var CreateMessageRequestParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  messages: array(SamplingMessageSchema),
  /**
   * The server's preferences for which model to select. The client MAY modify or omit this request.
   */
  modelPreferences: ModelPreferencesSchema.optional(),
  /**
   * An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.
   */
  systemPrompt: string2().optional(),
  /**
   * A request to include context from one or more MCP servers (including the caller), to be attached to the prompt.
   * The client MAY ignore this request.
   *
   * Default is "none". Values "thisServer" and "allServers" are soft-deprecated. Servers SHOULD only use these values if the client
   * declares ClientCapabilities.sampling.context. These values may be removed in future spec releases.
   */
  includeContext: _enum(["none", "thisServer", "allServers"]).optional(),
  temperature: number2().optional(),
  /**
   * The requested maximum number of tokens to sample (to prevent runaway completions).
   *
   * The client MAY choose to sample fewer tokens than the requested maximum.
   */
  maxTokens: number2().int(),
  stopSequences: array(string2()).optional(),
  /**
   * Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.
   */
  metadata: AssertObjectSchema.optional(),
  /**
   * Tools that the model may use during generation.
   * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
   */
  tools: array(ToolSchema).optional(),
  /**
   * Controls how the model uses tools.
   * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
   * Default is `{ mode: "auto" }`.
   */
  toolChoice: ToolChoiceSchema.optional()
});
var CreateMessageRequestSchema = RequestSchema.extend({
  method: literal("sampling/createMessage"),
  params: CreateMessageRequestParamsSchema
});
var CreateMessageResultSchema = ResultSchema.extend({
  /**
   * The name of the model that generated the message.
   */
  model: string2(),
  /**
   * The reason why sampling stopped, if known.
   *
   * Standard values:
   * - "endTurn": Natural end of the assistant's turn
   * - "stopSequence": A stop sequence was encountered
   * - "maxTokens": Maximum token limit was reached
   *
   * This field is an open string to allow for provider-specific stop reasons.
   */
  stopReason: optional(_enum(["endTurn", "stopSequence", "maxTokens"]).or(string2())),
  role: RoleSchema,
  /**
   * Response content. Single content block (text, image, or audio).
   */
  content: SamplingContentSchema
});
var CreateMessageResultWithToolsSchema = ResultSchema.extend({
  /**
   * The name of the model that generated the message.
   */
  model: string2(),
  /**
   * The reason why sampling stopped, if known.
   *
   * Standard values:
   * - "endTurn": Natural end of the assistant's turn
   * - "stopSequence": A stop sequence was encountered
   * - "maxTokens": Maximum token limit was reached
   * - "toolUse": The model wants to use one or more tools
   *
   * This field is an open string to allow for provider-specific stop reasons.
   */
  stopReason: optional(_enum(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(string2())),
  role: RoleSchema,
  /**
   * Response content. May be a single block or array. May include ToolUseContent if stopReason is "toolUse".
   */
  content: union([SamplingMessageContentBlockSchema, array(SamplingMessageContentBlockSchema)])
});
var BooleanSchemaSchema = object({
  type: literal("boolean"),
  title: string2().optional(),
  description: string2().optional(),
  default: boolean2().optional()
});
var StringSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  minLength: number2().optional(),
  maxLength: number2().optional(),
  format: _enum(["email", "uri", "date", "date-time"]).optional(),
  default: string2().optional()
});
var NumberSchemaSchema = object({
  type: _enum(["number", "integer"]),
  title: string2().optional(),
  description: string2().optional(),
  minimum: number2().optional(),
  maximum: number2().optional(),
  default: number2().optional()
});
var UntitledSingleSelectEnumSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  enum: array(string2()),
  default: string2().optional()
});
var TitledSingleSelectEnumSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  oneOf: array(object({
    const: string2(),
    title: string2()
  })),
  default: string2().optional()
});
var LegacyTitledEnumSchemaSchema = object({
  type: literal("string"),
  title: string2().optional(),
  description: string2().optional(),
  enum: array(string2()),
  enumNames: array(string2()).optional(),
  default: string2().optional()
});
var SingleSelectEnumSchemaSchema = union([UntitledSingleSelectEnumSchemaSchema, TitledSingleSelectEnumSchemaSchema]);
var UntitledMultiSelectEnumSchemaSchema = object({
  type: literal("array"),
  title: string2().optional(),
  description: string2().optional(),
  minItems: number2().optional(),
  maxItems: number2().optional(),
  items: object({
    type: literal("string"),
    enum: array(string2())
  }),
  default: array(string2()).optional()
});
var TitledMultiSelectEnumSchemaSchema = object({
  type: literal("array"),
  title: string2().optional(),
  description: string2().optional(),
  minItems: number2().optional(),
  maxItems: number2().optional(),
  items: object({
    anyOf: array(object({
      const: string2(),
      title: string2()
    }))
  }),
  default: array(string2()).optional()
});
var MultiSelectEnumSchemaSchema = union([UntitledMultiSelectEnumSchemaSchema, TitledMultiSelectEnumSchemaSchema]);
var EnumSchemaSchema = union([LegacyTitledEnumSchemaSchema, SingleSelectEnumSchemaSchema, MultiSelectEnumSchemaSchema]);
var PrimitiveSchemaDefinitionSchema = union([EnumSchemaSchema, BooleanSchemaSchema, StringSchemaSchema, NumberSchemaSchema]);
var ElicitRequestFormParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  /**
   * The elicitation mode.
   *
   * Optional for backward compatibility. Clients MUST treat missing mode as "form".
   */
  mode: literal("form").optional(),
  /**
   * The message to present to the user describing what information is being requested.
   */
  message: string2(),
  /**
   * A restricted subset of JSON Schema.
   * Only top-level properties are allowed, without nesting.
   */
  requestedSchema: object({
    type: literal("object"),
    properties: record(string2(), PrimitiveSchemaDefinitionSchema),
    required: array(string2()).optional()
  })
});
var ElicitRequestURLParamsSchema = TaskAugmentedRequestParamsSchema.extend({
  /**
   * The elicitation mode.
   */
  mode: literal("url"),
  /**
   * The message to present to the user explaining why the interaction is needed.
   */
  message: string2(),
  /**
   * The ID of the elicitation, which must be unique within the context of the server.
   * The client MUST treat this ID as an opaque value.
   */
  elicitationId: string2(),
  /**
   * The URL that the user should navigate to.
   */
  url: string2().url()
});
var ElicitRequestParamsSchema = union([ElicitRequestFormParamsSchema, ElicitRequestURLParamsSchema]);
var ElicitRequestSchema = RequestSchema.extend({
  method: literal("elicitation/create"),
  params: ElicitRequestParamsSchema
});
var ElicitationCompleteNotificationParamsSchema = NotificationsParamsSchema.extend({
  /**
   * The ID of the elicitation that completed.
   */
  elicitationId: string2()
});
var ElicitationCompleteNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/elicitation/complete"),
  params: ElicitationCompleteNotificationParamsSchema
});
var ElicitResultSchema = ResultSchema.extend({
  /**
   * The user action in response to the elicitation.
   * - "accept": User submitted the form/confirmed the action
   * - "decline": User explicitly decline the action
   * - "cancel": User dismissed without making an explicit choice
   */
  action: _enum(["accept", "decline", "cancel"]),
  /**
   * The submitted form data, only present when action is "accept".
   * Contains values matching the requested schema.
   * Per MCP spec, content is "typically omitted" for decline/cancel actions.
   * We normalize null to undefined for leniency while maintaining type compatibility.
   */
  content: preprocess((val) => val === null ? void 0 : val, record(string2(), union([string2(), number2(), boolean2(), array(string2())])).optional())
});
var ResourceTemplateReferenceSchema = object({
  type: literal("ref/resource"),
  /**
   * The URI or URI template of the resource.
   */
  uri: string2()
});
var PromptReferenceSchema = object({
  type: literal("ref/prompt"),
  /**
   * The name of the prompt or prompt template
   */
  name: string2()
});
var CompleteRequestParamsSchema = BaseRequestParamsSchema.extend({
  ref: union([PromptReferenceSchema, ResourceTemplateReferenceSchema]),
  /**
   * The argument's information
   */
  argument: object({
    /**
     * The name of the argument
     */
    name: string2(),
    /**
     * The value of the argument to use for completion matching.
     */
    value: string2()
  }),
  context: object({
    /**
     * Previously-resolved variables in a URI template or prompt.
     */
    arguments: record(string2(), string2()).optional()
  }).optional()
});
var CompleteRequestSchema = RequestSchema.extend({
  method: literal("completion/complete"),
  params: CompleteRequestParamsSchema
});
var CompleteResultSchema = ResultSchema.extend({
  completion: looseObject({
    /**
     * An array of completion values. Must not exceed 100 items.
     */
    values: array(string2()).max(100),
    /**
     * The total number of completion options available. This can exceed the number of values actually sent in the response.
     */
    total: optional(number2().int()),
    /**
     * Indicates whether there are additional completion options beyond those provided in the current response, even if the exact total is unknown.
     */
    hasMore: optional(boolean2())
  })
});
var RootSchema = object({
  /**
   * The URI identifying the root. This *must* start with file:// for now.
   */
  uri: string2().startsWith("file://"),
  /**
   * An optional name for the root.
   */
  name: string2().optional(),
  /**
   * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
   * for notes on _meta usage.
   */
  _meta: record(string2(), unknown()).optional()
});
var ListRootsRequestSchema = RequestSchema.extend({
  method: literal("roots/list"),
  params: BaseRequestParamsSchema.optional()
});
var ListRootsResultSchema = ResultSchema.extend({
  roots: array(RootSchema)
});
var RootsListChangedNotificationSchema = NotificationSchema.extend({
  method: literal("notifications/roots/list_changed"),
  params: NotificationsParamsSchema.optional()
});
var ClientRequestSchema = union([
  PingRequestSchema,
  InitializeRequestSchema,
  CompleteRequestSchema,
  SetLevelRequestSchema,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListResourceTemplatesRequestSchema,
  ReadResourceRequestSchema,
  SubscribeRequestSchema,
  UnsubscribeRequestSchema,
  CallToolRequestSchema,
  ListToolsRequestSchema,
  GetTaskRequestSchema,
  GetTaskPayloadRequestSchema,
  ListTasksRequestSchema,
  CancelTaskRequestSchema
]);
var ClientNotificationSchema = union([
  CancelledNotificationSchema,
  ProgressNotificationSchema,
  InitializedNotificationSchema,
  RootsListChangedNotificationSchema,
  TaskStatusNotificationSchema
]);
var ClientResultSchema = union([
  EmptyResultSchema,
  CreateMessageResultSchema,
  CreateMessageResultWithToolsSchema,
  ElicitResultSchema,
  ListRootsResultSchema,
  GetTaskResultSchema,
  ListTasksResultSchema,
  CreateTaskResultSchema
]);
var ServerRequestSchema = union([
  PingRequestSchema,
  CreateMessageRequestSchema,
  ElicitRequestSchema,
  ListRootsRequestSchema,
  GetTaskRequestSchema,
  GetTaskPayloadRequestSchema,
  ListTasksRequestSchema,
  CancelTaskRequestSchema
]);
var ServerNotificationSchema = union([
  CancelledNotificationSchema,
  ProgressNotificationSchema,
  LoggingMessageNotificationSchema,
  ResourceUpdatedNotificationSchema,
  ResourceListChangedNotificationSchema,
  ToolListChangedNotificationSchema,
  PromptListChangedNotificationSchema,
  TaskStatusNotificationSchema,
  ElicitationCompleteNotificationSchema
]);
var ServerResultSchema = union([
  EmptyResultSchema,
  InitializeResultSchema,
  CompleteResultSchema,
  GetPromptResultSchema,
  ListPromptsResultSchema,
  ListResourcesResultSchema,
  ListResourceTemplatesResultSchema,
  ReadResourceResultSchema,
  CallToolResultSchema,
  ListToolsResultSchema,
  GetTaskResultSchema,
  ListTasksResultSchema,
  CreateTaskResultSchema
]);
var McpError = class _McpError extends Error {
  constructor(code, message, data) {
    super(`MCP error ${code}: ${message}`);
    this.code = code;
    this.data = data;
    this.name = "McpError";
  }
  /**
   * Factory method to create the appropriate error type based on the error code and data
   */
  static fromError(code, message, data) {
    if (code === ErrorCode.UrlElicitationRequired && data) {
      const errorData = data;
      if (errorData.elicitations) {
        return new UrlElicitationRequiredError(errorData.elicitations, message);
      }
    }
    return new _McpError(code, message, data);
  }
};
var UrlElicitationRequiredError = class extends McpError {
  constructor(elicitations, message = `URL elicitation${elicitations.length > 1 ? "s" : ""} required`) {
    super(ErrorCode.UrlElicitationRequired, message, {
      elicitations
    });
  }
  get elicitations() {
    return this.data?.elicitations ?? [];
  }
};

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/shared/stdio.js
var STDIO_DEFAULT_MAX_BUFFER_SIZE = 10 * 1024 * 1024;
var ReadBuffer = class {
  constructor(options) {
    this._maxBufferSize = options?.maxBufferSize ?? STDIO_DEFAULT_MAX_BUFFER_SIZE;
  }
  append(chunk) {
    const newSize = (this._buffer?.length ?? 0) + chunk.length;
    if (newSize > this._maxBufferSize) {
      this.clear();
      throw new Error(`ReadBuffer exceeded maximum size of ${this._maxBufferSize} bytes`);
    }
    this._buffer = this._buffer ? Buffer.concat([this._buffer, chunk]) : chunk;
  }
  readMessage() {
    if (!this._buffer) {
      return null;
    }
    const index = this._buffer.indexOf("\n");
    if (index === -1) {
      return null;
    }
    const line = this._buffer.toString("utf8", 0, index).replace(/\r$/, "");
    this._buffer = this._buffer.subarray(index + 1);
    return deserializeMessage(line);
  }
  clear() {
    this._buffer = void 0;
  }
};
function deserializeMessage(line) {
  return JSONRPCMessageSchema.parse(JSON.parse(line));
}
function serializeMessage(message) {
  return JSON.stringify(message) + "\n";
}

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/server/stdio.js
var StdioServerTransport = class {
  constructor(_stdin = process2.stdin, _stdout = process2.stdout, options) {
    this._stdin = _stdin;
    this._stdout = _stdout;
    this._started = false;
    this._ondata = (chunk) => {
      try {
        this._readBuffer.append(chunk);
        this.processReadBuffer();
      } catch (error2) {
        this.onerror?.(error2);
        this.close().catch(() => {
        });
      }
    };
    this._onerror = (error2) => {
      this.onerror?.(error2);
    };
    this._readBuffer = new ReadBuffer({ maxBufferSize: options?.maxBufferSize });
  }
  /**
   * Starts listening for messages on stdin.
   */
  async start() {
    if (this._started) {
      throw new Error("StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.");
    }
    this._started = true;
    this._stdin.on("data", this._ondata);
    this._stdin.on("error", this._onerror);
  }
  processReadBuffer() {
    while (true) {
      try {
        const message = this._readBuffer.readMessage();
        if (message === null) {
          break;
        }
        this.onmessage?.(message);
      } catch (error2) {
        this.onerror?.(error2);
      }
    }
  }
  async close() {
    this._stdin.off("data", this._ondata);
    this._stdin.off("error", this._onerror);
    const remainingDataListeners = this._stdin.listenerCount("data");
    if (remainingDataListeners === 0) {
      this._stdin.pause();
    }
    this._readBuffer.clear();
    this.onclose?.();
  }
  send(message) {
    return new Promise((resolve2) => {
      const json = serializeMessage(message);
      if (this._stdout.write(json)) {
        resolve2();
      } else {
        this._stdout.once("drain", resolve2);
      }
    });
  }
};

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/server/zod-compat.js
function isZ4Schema(s) {
  const schema = s;
  return !!schema._zod;
}
function safeParse3(schema, data) {
  if (isZ4Schema(schema)) {
    const result2 = safeParse(schema, data);
    return result2;
  }
  const v3Schema = schema;
  const result = v3Schema.safeParse(data);
  return result;
}
function getObjectShape(schema) {
  if (!schema)
    return void 0;
  let rawShape2;
  if (isZ4Schema(schema)) {
    const v4Schema = schema;
    rawShape2 = v4Schema._zod?.def?.shape;
  } else {
    const v3Schema = schema;
    rawShape2 = v3Schema.shape;
  }
  if (!rawShape2)
    return void 0;
  if (typeof rawShape2 === "function") {
    try {
      return rawShape2();
    } catch {
      return void 0;
    }
  }
  return rawShape2;
}
function getLiteralValue(schema) {
  if (isZ4Schema(schema)) {
    const v4Schema = schema;
    const def2 = v4Schema._zod?.def;
    if (def2) {
      if (def2.value !== void 0)
        return def2.value;
      if (Array.isArray(def2.values) && def2.values.length > 0) {
        return def2.values[0];
      }
    }
  }
  const v3Schema = schema;
  const def = v3Schema._def;
  if (def) {
    if (def.value !== void 0)
      return def.value;
    if (Array.isArray(def.values) && def.values.length > 0) {
      return def.values[0];
    }
  }
  const directValue = schema.value;
  if (directValue !== void 0)
    return directValue;
  return void 0;
}

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/experimental/tasks/interfaces.js
function isTerminal(status) {
  return status === "completed" || status === "failed" || status === "cancelled";
}

// node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@4.6.7/node_modules/zod-to-json-schema/dist/esm/parsers/string.js
var ALPHA_NUMERIC = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/server/zod-json-schema-compat.js
function getMethodLiteral(schema) {
  const shape = getObjectShape(schema);
  const methodSchema = shape?.method;
  if (!methodSchema) {
    throw new Error("Schema is missing a method literal");
  }
  const value = getLiteralValue(methodSchema);
  if (typeof value !== "string") {
    throw new Error("Schema method literal must be a string");
  }
  return value;
}
function parseWithCompat(schema, data) {
  const result = safeParse3(schema, data);
  if (!result.success) {
    throw result.error;
  }
  return result.data;
}

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/shared/protocol.js
var DEFAULT_REQUEST_TIMEOUT_MSEC = 6e4;
var Protocol = class {
  constructor(_options) {
    this._options = _options;
    this._requestMessageId = 0;
    this._requestHandlers = /* @__PURE__ */ new Map();
    this._requestHandlerAbortControllers = /* @__PURE__ */ new Map();
    this._notificationHandlers = /* @__PURE__ */ new Map();
    this._responseHandlers = /* @__PURE__ */ new Map();
    this._progressHandlers = /* @__PURE__ */ new Map();
    this._timeoutInfo = /* @__PURE__ */ new Map();
    this._pendingDebouncedNotifications = /* @__PURE__ */ new Set();
    this._taskProgressTokens = /* @__PURE__ */ new Map();
    this._requestResolvers = /* @__PURE__ */ new Map();
    this.setNotificationHandler(CancelledNotificationSchema, (notification) => {
      this._oncancel(notification);
    });
    this.setNotificationHandler(ProgressNotificationSchema, (notification) => {
      this._onprogress(notification);
    });
    this.setRequestHandler(
      PingRequestSchema,
      // Automatic pong by default.
      (_request) => ({})
    );
    this._taskStore = _options?.taskStore;
    this._taskMessageQueue = _options?.taskMessageQueue;
    if (this._taskStore) {
      this.setRequestHandler(GetTaskRequestSchema, async (request, extra) => {
        const task = await this._taskStore.getTask(request.params.taskId, extra.sessionId);
        if (!task) {
          throw new McpError(ErrorCode.InvalidParams, "Failed to retrieve task: Task not found");
        }
        return {
          ...task
        };
      });
      this.setRequestHandler(GetTaskPayloadRequestSchema, async (request, extra) => {
        const handleTaskResult = async () => {
          const taskId = request.params.taskId;
          if (!await this._taskStore.getTask(taskId, extra.sessionId)) {
            throw new McpError(ErrorCode.InvalidParams, `Task not found: ${taskId}`);
          }
          if (this._taskMessageQueue) {
            let queuedMessage;
            while (queuedMessage = await this._taskMessageQueue.dequeue(taskId, extra.sessionId)) {
              if (queuedMessage.type === "response" || queuedMessage.type === "error") {
                const message = queuedMessage.message;
                const requestId = message.id;
                const resolver = this._requestResolvers.get(requestId);
                if (resolver) {
                  this._requestResolvers.delete(requestId);
                  if (queuedMessage.type === "response") {
                    resolver(message);
                  } else {
                    const errorMessage = message;
                    const error2 = new McpError(errorMessage.error.code, errorMessage.error.message, errorMessage.error.data);
                    resolver(error2);
                  }
                } else {
                  const messageType = queuedMessage.type === "response" ? "Response" : "Error";
                  this._onerror(new Error(`${messageType} handler missing for request ${requestId}`));
                }
                continue;
              }
              await this._transport?.send(queuedMessage.message, { relatedRequestId: extra.requestId });
            }
          }
          const task = await this._taskStore.getTask(taskId, extra.sessionId);
          if (!task) {
            throw new McpError(ErrorCode.InvalidParams, `Task not found: ${taskId}`);
          }
          if (!isTerminal(task.status)) {
            await this._waitForTaskUpdate(taskId, extra.signal, extra.sessionId);
            return await handleTaskResult();
          }
          if (isTerminal(task.status)) {
            const result = await this._taskStore.getTaskResult(taskId, extra.sessionId);
            this._clearTaskQueue(taskId, extra.sessionId);
            return {
              ...result,
              _meta: {
                ...result._meta,
                [RELATED_TASK_META_KEY]: {
                  taskId
                }
              }
            };
          }
          return await handleTaskResult();
        };
        return await handleTaskResult();
      });
      this.setRequestHandler(ListTasksRequestSchema, async (request, extra) => {
        try {
          const { tasks, nextCursor } = await this._taskStore.listTasks(request.params?.cursor, extra.sessionId);
          return {
            tasks,
            nextCursor,
            _meta: {}
          };
        } catch (error2) {
          throw new McpError(ErrorCode.InvalidParams, `Failed to list tasks: ${error2 instanceof Error ? error2.message : String(error2)}`);
        }
      });
      this.setRequestHandler(CancelTaskRequestSchema, async (request, extra) => {
        try {
          const task = await this._taskStore.getTask(request.params.taskId, extra.sessionId);
          if (!task) {
            throw new McpError(ErrorCode.InvalidParams, `Task not found: ${request.params.taskId}`);
          }
          if (isTerminal(task.status)) {
            throw new McpError(ErrorCode.InvalidParams, `Cannot cancel task in terminal status: ${task.status}`);
          }
          await this._taskStore.updateTaskStatus(request.params.taskId, "cancelled", "Client cancelled task execution.", extra.sessionId);
          this._clearTaskQueue(request.params.taskId, extra.sessionId);
          const cancelledTask = await this._taskStore.getTask(request.params.taskId, extra.sessionId);
          if (!cancelledTask) {
            throw new McpError(ErrorCode.InvalidParams, `Task not found after cancellation: ${request.params.taskId}`);
          }
          return {
            _meta: {},
            ...cancelledTask
          };
        } catch (error2) {
          if (error2 instanceof McpError) {
            throw error2;
          }
          throw new McpError(ErrorCode.InvalidRequest, `Failed to cancel task: ${error2 instanceof Error ? error2.message : String(error2)}`);
        }
      });
    }
  }
  async _oncancel(notification) {
    if (!notification.params.requestId) {
      return;
    }
    const controller = this._requestHandlerAbortControllers.get(notification.params.requestId);
    controller?.abort(notification.params.reason);
  }
  _setupTimeout(messageId, timeout, maxTotalTimeout, onTimeout, resetTimeoutOnProgress = false) {
    this._timeoutInfo.set(messageId, {
      timeoutId: setTimeout(onTimeout, timeout),
      startTime: Date.now(),
      timeout,
      maxTotalTimeout,
      resetTimeoutOnProgress,
      onTimeout
    });
  }
  _resetTimeout(messageId) {
    const info = this._timeoutInfo.get(messageId);
    if (!info)
      return false;
    const totalElapsed = Date.now() - info.startTime;
    if (info.maxTotalTimeout && totalElapsed >= info.maxTotalTimeout) {
      this._timeoutInfo.delete(messageId);
      throw McpError.fromError(ErrorCode.RequestTimeout, "Maximum total timeout exceeded", {
        maxTotalTimeout: info.maxTotalTimeout,
        totalElapsed
      });
    }
    clearTimeout(info.timeoutId);
    info.timeoutId = setTimeout(info.onTimeout, info.timeout);
    return true;
  }
  _cleanupTimeout(messageId) {
    const info = this._timeoutInfo.get(messageId);
    if (info) {
      clearTimeout(info.timeoutId);
      this._timeoutInfo.delete(messageId);
    }
  }
  /**
   * Attaches to the given transport, starts it, and starts listening for messages.
   *
   * The Protocol object assumes ownership of the Transport, replacing any callbacks that have already been set, and expects that it is the only user of the Transport instance going forward.
   */
  async connect(transport) {
    if (this._transport) {
      throw new Error("Already connected to a transport. Call close() before connecting to a new transport, or use a separate Protocol instance per connection.");
    }
    this._transport = transport;
    const _onclose = this.transport?.onclose;
    this._transport.onclose = () => {
      _onclose?.();
      this._onclose();
    };
    const _onerror = this.transport?.onerror;
    this._transport.onerror = (error2) => {
      _onerror?.(error2);
      this._onerror(error2);
    };
    const _onmessage = this._transport?.onmessage;
    this._transport.onmessage = (message, extra) => {
      _onmessage?.(message, extra);
      if (isJSONRPCResultResponse(message) || isJSONRPCErrorResponse(message)) {
        this._onresponse(message);
      } else if (isJSONRPCRequest(message)) {
        this._onrequest(message, extra);
      } else if (isJSONRPCNotification(message)) {
        this._onnotification(message);
      } else {
        this._onerror(new Error(`Unknown message type: ${JSON.stringify(message)}`));
      }
    };
    await this._transport.start();
  }
  _onclose() {
    const responseHandlers = this._responseHandlers;
    this._responseHandlers = /* @__PURE__ */ new Map();
    this._progressHandlers.clear();
    this._taskProgressTokens.clear();
    this._pendingDebouncedNotifications.clear();
    for (const info of this._timeoutInfo.values()) {
      clearTimeout(info.timeoutId);
    }
    this._timeoutInfo.clear();
    for (const controller of this._requestHandlerAbortControllers.values()) {
      controller.abort();
    }
    this._requestHandlerAbortControllers.clear();
    const error2 = McpError.fromError(ErrorCode.ConnectionClosed, "Connection closed");
    this._transport = void 0;
    this.onclose?.();
    for (const handler of responseHandlers.values()) {
      handler(error2);
    }
  }
  _onerror(error2) {
    this.onerror?.(error2);
  }
  _onnotification(notification) {
    const handler = this._notificationHandlers.get(notification.method) ?? this.fallbackNotificationHandler;
    if (handler === void 0) {
      return;
    }
    Promise.resolve().then(() => handler(notification)).catch((error2) => this._onerror(new Error(`Uncaught error in notification handler: ${error2}`)));
  }
  _onrequest(request, extra) {
    const handler = this._requestHandlers.get(request.method) ?? this.fallbackRequestHandler;
    const capturedTransport = this._transport;
    const relatedTaskId = request.params?._meta?.[RELATED_TASK_META_KEY]?.taskId;
    const sessionId = capturedTransport?.sessionId;
    const store = this._taskStore;
    let relatedTaskFound = true;
    let relatedTaskLookup;
    if (relatedTaskId && store && this._taskMessageQueue && sessionId !== void 0) {
      relatedTaskFound = false;
      relatedTaskLookup = (async () => {
        if (!await store.getTask(relatedTaskId, sessionId)) {
          throw new McpError(ErrorCode.InvalidParams, `Task not found: ${relatedTaskId}`);
        }
        relatedTaskFound = true;
      })();
    }
    if (handler === void 0) {
      const errorResponse = {
        jsonrpc: "2.0",
        id: request.id,
        error: {
          code: ErrorCode.MethodNotFound,
          message: "Method not found"
        }
      };
      if (relatedTaskId && relatedTaskLookup) {
        const queuedError = { type: "error", message: errorResponse, timestamp: Date.now() };
        relatedTaskLookup.then(() => this._enqueueTaskMessage(relatedTaskId, queuedError, sessionId), () => capturedTransport?.send(errorResponse)).catch((error2) => this._onerror(new Error(`Failed to send an error response: ${error2}`)));
      } else if (relatedTaskId && this._taskMessageQueue) {
        this._enqueueTaskMessage(relatedTaskId, {
          type: "error",
          message: errorResponse,
          timestamp: Date.now()
        }, capturedTransport?.sessionId).catch((error2) => this._onerror(new Error(`Failed to enqueue error response: ${error2}`)));
      } else {
        capturedTransport?.send(errorResponse).catch((error2) => this._onerror(new Error(`Failed to send an error response: ${error2}`)));
      }
      return;
    }
    const abortController = new AbortController();
    this._requestHandlerAbortControllers.set(request.id, abortController);
    const taskCreationParams = isTaskAugmentedRequestParams(request.params) ? request.params.task : void 0;
    const taskStore = this._taskStore ? this.requestTaskStore(request, capturedTransport?.sessionId) : void 0;
    const fullExtra = {
      signal: abortController.signal,
      sessionId: capturedTransport?.sessionId,
      _meta: request.params?._meta,
      sendNotification: async (notification) => {
        if (abortController.signal.aborted)
          return;
        const notificationOptions = { relatedRequestId: request.id };
        if (relatedTaskId) {
          notificationOptions.relatedTask = { taskId: relatedTaskId };
        }
        await this.notification(notification, notificationOptions);
      },
      sendRequest: async (r, resultSchema, options) => {
        if (abortController.signal.aborted) {
          throw new McpError(ErrorCode.ConnectionClosed, "Request was cancelled");
        }
        const requestOptions = { ...options, relatedRequestId: request.id };
        if (relatedTaskId && !requestOptions.relatedTask) {
          requestOptions.relatedTask = { taskId: relatedTaskId };
        }
        const effectiveTaskId = requestOptions.relatedTask?.taskId ?? relatedTaskId;
        if (effectiveTaskId && taskStore) {
          await taskStore.updateTaskStatus(effectiveTaskId, "input_required");
        }
        return await this.request(r, resultSchema, requestOptions);
      },
      authInfo: extra?.authInfo,
      requestId: request.id,
      requestInfo: extra?.requestInfo,
      taskId: relatedTaskId,
      taskStore,
      taskRequestedTtl: taskCreationParams?.ttl,
      closeSSEStream: extra?.closeSSEStream,
      closeStandaloneSSEStream: extra?.closeStandaloneSSEStream
    };
    (relatedTaskLookup ?? Promise.resolve()).then(() => {
      if (relatedTaskLookup && abortController.signal.aborted) {
        throw new McpError(ErrorCode.ConnectionClosed, "Request was cancelled");
      }
      if (taskCreationParams) {
        this.assertTaskHandlerCapability(request.method);
      }
    }).then(() => handler(request, fullExtra)).then(async (result) => {
      if (abortController.signal.aborted) {
        return;
      }
      const response = {
        result,
        jsonrpc: "2.0",
        id: request.id
      };
      if (relatedTaskId && this._taskMessageQueue) {
        await this._enqueueTaskMessage(relatedTaskId, {
          type: "response",
          message: response,
          timestamp: Date.now()
        }, capturedTransport?.sessionId);
      } else {
        await capturedTransport?.send(response);
      }
    }, async (error2) => {
      if (abortController.signal.aborted) {
        return;
      }
      const errorResponse = {
        jsonrpc: "2.0",
        id: request.id,
        error: {
          code: Number.isSafeInteger(error2["code"]) ? error2["code"] : ErrorCode.InternalError,
          message: error2.message ?? "Internal error",
          ...error2["data"] !== void 0 && { data: error2["data"] }
        }
      };
      if (relatedTaskId && this._taskMessageQueue && relatedTaskFound) {
        await this._enqueueTaskMessage(relatedTaskId, {
          type: "error",
          message: errorResponse,
          timestamp: Date.now()
        }, capturedTransport?.sessionId);
      } else {
        await capturedTransport?.send(errorResponse);
      }
    }).catch((error2) => this._onerror(new Error(`Failed to send response: ${error2}`))).finally(() => {
      if (this._requestHandlerAbortControllers.get(request.id) === abortController) {
        this._requestHandlerAbortControllers.delete(request.id);
      }
    });
  }
  _onprogress(notification) {
    const { progressToken, ...params } = notification.params;
    const messageId = Number(progressToken);
    const handler = this._progressHandlers.get(messageId);
    if (!handler) {
      this._onerror(new Error(`Received a progress notification for an unknown token: ${JSON.stringify(notification)}`));
      return;
    }
    const responseHandler = this._responseHandlers.get(messageId);
    const timeoutInfo = this._timeoutInfo.get(messageId);
    if (timeoutInfo && responseHandler && timeoutInfo.resetTimeoutOnProgress) {
      try {
        this._resetTimeout(messageId);
      } catch (error2) {
        this._responseHandlers.delete(messageId);
        this._progressHandlers.delete(messageId);
        this._cleanupTimeout(messageId);
        responseHandler(error2);
        return;
      }
    }
    handler(params);
  }
  _onresponse(response) {
    const messageId = Number(response.id);
    const resolver = this._requestResolvers.get(messageId);
    if (resolver) {
      this._requestResolvers.delete(messageId);
      if (isJSONRPCResultResponse(response)) {
        resolver(response);
      } else {
        const error2 = new McpError(response.error.code, response.error.message, response.error.data);
        resolver(error2);
      }
      return;
    }
    const handler = this._responseHandlers.get(messageId);
    if (handler === void 0) {
      this._onerror(new Error(`Received a response for an unknown message ID: ${JSON.stringify(response)}`));
      return;
    }
    this._responseHandlers.delete(messageId);
    this._cleanupTimeout(messageId);
    let isTaskResponse = false;
    if (isJSONRPCResultResponse(response) && response.result && typeof response.result === "object") {
      const result = response.result;
      if (result.task && typeof result.task === "object") {
        const task = result.task;
        if (typeof task.taskId === "string") {
          isTaskResponse = true;
          this._taskProgressTokens.set(task.taskId, messageId);
        }
      }
    }
    if (!isTaskResponse) {
      this._progressHandlers.delete(messageId);
    }
    if (isJSONRPCResultResponse(response)) {
      handler(response);
    } else {
      const error2 = McpError.fromError(response.error.code, response.error.message, response.error.data);
      handler(error2);
    }
  }
  get transport() {
    return this._transport;
  }
  /**
   * Closes the connection.
   */
  async close() {
    await this._transport?.close();
  }
  /**
   * Sends a request and returns an AsyncGenerator that yields response messages.
   * The generator is guaranteed to end with either a 'result' or 'error' message.
   *
   * @example
   * ```typescript
   * const stream = protocol.requestStream(request, resultSchema, options);
   * for await (const message of stream) {
   *   switch (message.type) {
   *     case 'taskCreated':
   *       console.log('Task created:', message.task.taskId);
   *       break;
   *     case 'taskStatus':
   *       console.log('Task status:', message.task.status);
   *       break;
   *     case 'result':
   *       console.log('Final result:', message.result);
   *       break;
   *     case 'error':
   *       console.error('Error:', message.error);
   *       break;
   *   }
   * }
   * ```
   *
   * @experimental Use `client.experimental.tasks.requestStream()` to access this method.
   */
  async *requestStream(request, resultSchema, options) {
    const { task } = options ?? {};
    if (!task) {
      try {
        const result = await this.request(request, resultSchema, options);
        yield { type: "result", result };
      } catch (error2) {
        yield {
          type: "error",
          error: error2 instanceof McpError ? error2 : new McpError(ErrorCode.InternalError, String(error2))
        };
      }
      return;
    }
    let taskId;
    try {
      const createResult = await this.request(request, CreateTaskResultSchema, options);
      if (createResult.task) {
        taskId = createResult.task.taskId;
        yield { type: "taskCreated", task: createResult.task };
      } else {
        throw new McpError(ErrorCode.InternalError, "Task creation did not return a task");
      }
      while (true) {
        const task2 = await this.getTask({ taskId }, options);
        yield { type: "taskStatus", task: task2 };
        if (isTerminal(task2.status)) {
          if (task2.status === "completed") {
            const result = await this.getTaskResult({ taskId }, resultSchema, options);
            yield { type: "result", result };
          } else if (task2.status === "failed") {
            yield {
              type: "error",
              error: new McpError(ErrorCode.InternalError, `Task ${taskId} failed`)
            };
          } else if (task2.status === "cancelled") {
            yield {
              type: "error",
              error: new McpError(ErrorCode.InternalError, `Task ${taskId} was cancelled`)
            };
          }
          return;
        }
        if (task2.status === "input_required") {
          const result = await this.getTaskResult({ taskId }, resultSchema, options);
          yield { type: "result", result };
          return;
        }
        const pollInterval = task2.pollInterval ?? this._options?.defaultTaskPollInterval ?? 1e3;
        await new Promise((resolve2) => setTimeout(resolve2, pollInterval));
        options?.signal?.throwIfAborted();
      }
    } catch (error2) {
      yield {
        type: "error",
        error: error2 instanceof McpError ? error2 : new McpError(ErrorCode.InternalError, String(error2))
      };
    }
  }
  /**
   * Sends a request and waits for a response.
   *
   * Do not use this method to emit notifications! Use notification() instead.
   */
  request(request, resultSchema, options) {
    const { relatedRequestId, resumptionToken, onresumptiontoken, task, relatedTask } = options ?? {};
    return new Promise((resolve2, reject) => {
      const earlyReject = (error2) => {
        reject(error2);
      };
      if (!this._transport) {
        earlyReject(new Error("Not connected"));
        return;
      }
      if (this._options?.enforceStrictCapabilities === true) {
        try {
          this.assertCapabilityForMethod(request.method);
          if (task) {
            this.assertTaskCapability(request.method);
          }
        } catch (e) {
          earlyReject(e);
          return;
        }
      }
      options?.signal?.throwIfAborted();
      const messageId = this._requestMessageId++;
      const jsonrpcRequest = {
        ...request,
        jsonrpc: "2.0",
        id: messageId
      };
      if (options?.onprogress) {
        this._progressHandlers.set(messageId, options.onprogress);
        jsonrpcRequest.params = {
          ...request.params,
          _meta: {
            ...request.params?._meta || {},
            progressToken: messageId
          }
        };
      }
      if (task) {
        jsonrpcRequest.params = {
          ...jsonrpcRequest.params,
          task
        };
      }
      if (relatedTask) {
        jsonrpcRequest.params = {
          ...jsonrpcRequest.params,
          _meta: {
            ...jsonrpcRequest.params?._meta || {},
            [RELATED_TASK_META_KEY]: relatedTask
          }
        };
      }
      const cancel = (reason) => {
        this._responseHandlers.delete(messageId);
        this._progressHandlers.delete(messageId);
        this._cleanupTimeout(messageId);
        this._transport?.send({
          jsonrpc: "2.0",
          method: "notifications/cancelled",
          params: {
            requestId: messageId,
            reason: String(reason)
          }
        }, { relatedRequestId, resumptionToken, onresumptiontoken }).catch((error3) => this._onerror(new Error(`Failed to send cancellation: ${error3}`)));
        const error2 = reason instanceof McpError ? reason : new McpError(ErrorCode.RequestTimeout, String(reason));
        reject(error2);
      };
      this._responseHandlers.set(messageId, (response) => {
        if (options?.signal?.aborted) {
          return;
        }
        if (response instanceof Error) {
          return reject(response);
        }
        try {
          const parseResult = safeParse3(resultSchema, response.result);
          if (!parseResult.success) {
            reject(parseResult.error);
          } else {
            resolve2(parseResult.data);
          }
        } catch (error2) {
          reject(error2);
        }
      });
      options?.signal?.addEventListener("abort", () => {
        cancel(options?.signal?.reason);
      });
      const timeout = options?.timeout ?? DEFAULT_REQUEST_TIMEOUT_MSEC;
      const timeoutHandler = () => cancel(McpError.fromError(ErrorCode.RequestTimeout, "Request timed out", { timeout }));
      this._setupTimeout(messageId, timeout, options?.maxTotalTimeout, timeoutHandler, options?.resetTimeoutOnProgress ?? false);
      const relatedTaskId = relatedTask?.taskId;
      if (relatedTaskId) {
        const responseResolver = (response) => {
          const handler = this._responseHandlers.get(messageId);
          if (handler) {
            handler(response);
          } else {
            this._onerror(new Error(`Response handler missing for side-channeled request ${messageId}`));
          }
        };
        this._requestResolvers.set(messageId, responseResolver);
        this._enqueueTaskMessage(relatedTaskId, {
          type: "request",
          message: jsonrpcRequest,
          timestamp: Date.now()
        }).catch((error2) => {
          this._cleanupTimeout(messageId);
          reject(error2);
        });
      } else {
        this._transport.send(jsonrpcRequest, { relatedRequestId, resumptionToken, onresumptiontoken }).catch((error2) => {
          this._cleanupTimeout(messageId);
          reject(error2);
        });
      }
    });
  }
  /**
   * Gets the current status of a task.
   *
   * @experimental Use `client.experimental.tasks.getTask()` to access this method.
   */
  async getTask(params, options) {
    return this.request({ method: "tasks/get", params }, GetTaskResultSchema, options);
  }
  /**
   * Retrieves the result of a completed task.
   *
   * @experimental Use `client.experimental.tasks.getTaskResult()` to access this method.
   */
  async getTaskResult(params, resultSchema, options) {
    return this.request({ method: "tasks/result", params }, resultSchema, options);
  }
  /**
   * Lists tasks, optionally starting from a pagination cursor.
   *
   * @experimental Use `client.experimental.tasks.listTasks()` to access this method.
   */
  async listTasks(params, options) {
    return this.request({ method: "tasks/list", params }, ListTasksResultSchema, options);
  }
  /**
   * Cancels a specific task.
   *
   * @experimental Use `client.experimental.tasks.cancelTask()` to access this method.
   */
  async cancelTask(params, options) {
    return this.request({ method: "tasks/cancel", params }, CancelTaskResultSchema, options);
  }
  /**
   * Emits a notification, which is a one-way message that does not expect a response.
   */
  async notification(notification, options) {
    if (!this._transport) {
      throw new Error("Not connected");
    }
    this.assertNotificationCapability(notification.method);
    const relatedTaskId = options?.relatedTask?.taskId;
    if (relatedTaskId) {
      const jsonrpcNotification2 = {
        ...notification,
        jsonrpc: "2.0",
        params: {
          ...notification.params,
          _meta: {
            ...notification.params?._meta || {},
            [RELATED_TASK_META_KEY]: options.relatedTask
          }
        }
      };
      await this._enqueueTaskMessage(relatedTaskId, {
        type: "notification",
        message: jsonrpcNotification2,
        timestamp: Date.now()
      });
      return;
    }
    const debouncedMethods = this._options?.debouncedNotificationMethods ?? [];
    const canDebounce = debouncedMethods.includes(notification.method) && !notification.params && !options?.relatedRequestId && !options?.relatedTask;
    if (canDebounce) {
      if (this._pendingDebouncedNotifications.has(notification.method)) {
        return;
      }
      this._pendingDebouncedNotifications.add(notification.method);
      Promise.resolve().then(() => {
        this._pendingDebouncedNotifications.delete(notification.method);
        if (!this._transport) {
          return;
        }
        let jsonrpcNotification2 = {
          ...notification,
          jsonrpc: "2.0"
        };
        if (options?.relatedTask) {
          jsonrpcNotification2 = {
            ...jsonrpcNotification2,
            params: {
              ...jsonrpcNotification2.params,
              _meta: {
                ...jsonrpcNotification2.params?._meta || {},
                [RELATED_TASK_META_KEY]: options.relatedTask
              }
            }
          };
        }
        this._transport?.send(jsonrpcNotification2, options).catch((error2) => this._onerror(error2));
      });
      return;
    }
    let jsonrpcNotification = {
      ...notification,
      jsonrpc: "2.0"
    };
    if (options?.relatedTask) {
      jsonrpcNotification = {
        ...jsonrpcNotification,
        params: {
          ...jsonrpcNotification.params,
          _meta: {
            ...jsonrpcNotification.params?._meta || {},
            [RELATED_TASK_META_KEY]: options.relatedTask
          }
        }
      };
    }
    await this._transport.send(jsonrpcNotification, options);
  }
  /**
   * Registers a handler to invoke when this protocol object receives a request with the given method.
   *
   * Note that this will replace any previous request handler for the same method.
   */
  setRequestHandler(requestSchema, handler) {
    const method = getMethodLiteral(requestSchema);
    this.assertRequestHandlerCapability(method);
    this._requestHandlers.set(method, (request, extra) => {
      const parsed = parseWithCompat(requestSchema, request);
      return Promise.resolve(handler(parsed, extra));
    });
  }
  /**
   * Removes the request handler for the given method.
   */
  removeRequestHandler(method) {
    this._requestHandlers.delete(method);
  }
  /**
   * Asserts that a request handler has not already been set for the given method, in preparation for a new one being automatically installed.
   */
  assertCanSetRequestHandler(method) {
    if (this._requestHandlers.has(method)) {
      throw new Error(`A request handler for ${method} already exists, which would be overridden`);
    }
  }
  /**
   * Registers a handler to invoke when this protocol object receives a notification with the given method.
   *
   * Note that this will replace any previous notification handler for the same method.
   */
  setNotificationHandler(notificationSchema, handler) {
    const method = getMethodLiteral(notificationSchema);
    this._notificationHandlers.set(method, (notification) => {
      const parsed = parseWithCompat(notificationSchema, notification);
      return Promise.resolve(handler(parsed));
    });
  }
  /**
   * Removes the notification handler for the given method.
   */
  removeNotificationHandler(method) {
    this._notificationHandlers.delete(method);
  }
  /**
   * Cleans up the progress handler associated with a task.
   * This should be called when a task reaches a terminal status.
   */
  _cleanupTaskProgressHandler(taskId) {
    const progressToken = this._taskProgressTokens.get(taskId);
    if (progressToken !== void 0) {
      this._progressHandlers.delete(progressToken);
      this._taskProgressTokens.delete(taskId);
    }
  }
  /**
   * Enqueues a task-related message for side-channel delivery via tasks/result.
   * @param taskId The task ID to associate the message with
   * @param message The message to enqueue
   * @param sessionId Optional session ID for binding the operation to a specific session
   * @throws Error if taskStore is not configured or if enqueue fails (e.g., queue overflow)
   *
   * Note: If enqueue fails, it's the TaskMessageQueue implementation's responsibility to handle
   * the error appropriately (e.g., by failing the task, logging, etc.). The Protocol layer
   * simply propagates the error.
   */
  async _enqueueTaskMessage(taskId, message, sessionId) {
    if (!this._taskStore || !this._taskMessageQueue) {
      throw new Error("Cannot enqueue task message: taskStore and taskMessageQueue are not configured");
    }
    const maxQueueSize = this._options?.maxTaskQueueSize;
    await this._taskMessageQueue.enqueue(taskId, message, sessionId ?? this._transport?.sessionId, maxQueueSize);
  }
  /**
   * Clears the message queue for a task and rejects any pending request resolvers.
   * @param taskId The task ID whose queue should be cleared
   * @param sessionId Optional session ID for binding the operation to a specific session
   */
  async _clearTaskQueue(taskId, sessionId) {
    if (this._taskMessageQueue) {
      const messages = await this._taskMessageQueue.dequeueAll(taskId, sessionId);
      for (const message of messages) {
        if (message.type === "request" && isJSONRPCRequest(message.message)) {
          const requestId = message.message.id;
          const resolver = this._requestResolvers.get(requestId);
          if (resolver) {
            resolver(new McpError(ErrorCode.InternalError, "Task cancelled or completed"));
            this._requestResolvers.delete(requestId);
          } else {
            this._onerror(new Error(`Resolver missing for request ${requestId} during task ${taskId} cleanup`));
          }
        }
      }
    }
  }
  /**
   * Waits for a task update (new messages or status change) with abort signal support.
   * Uses polling to check for updates at the task's configured poll interval.
   * @param taskId The task ID to wait for
   * @param signal Abort signal to cancel the wait
   * @param sessionId Session of the request that waits, passed to the task store
   * @returns Promise that resolves when an update occurs or rejects if aborted
   */
  async _waitForTaskUpdate(taskId, signal, sessionId) {
    let interval = this._options?.defaultTaskPollInterval ?? 1e3;
    try {
      const task = await this._taskStore?.getTask(taskId, sessionId);
      if (task?.pollInterval) {
        interval = task.pollInterval;
      }
    } catch {
    }
    return new Promise((resolve2, reject) => {
      if (signal.aborted) {
        reject(new McpError(ErrorCode.InvalidRequest, "Request cancelled"));
        return;
      }
      const timeoutId = setTimeout(resolve2, interval);
      signal.addEventListener("abort", () => {
        clearTimeout(timeoutId);
        reject(new McpError(ErrorCode.InvalidRequest, "Request cancelled"));
      }, { once: true });
    });
  }
  requestTaskStore(request, sessionId) {
    const taskStore = this._taskStore;
    if (!taskStore) {
      throw new Error("No task store configured");
    }
    return {
      createTask: async (taskParams) => {
        if (!request) {
          throw new Error("No request provided");
        }
        return await taskStore.createTask(taskParams, request.id, {
          method: request.method,
          params: request.params
        }, sessionId);
      },
      getTask: async (taskId) => {
        const task = await taskStore.getTask(taskId, sessionId);
        if (!task) {
          throw new McpError(ErrorCode.InvalidParams, "Failed to retrieve task: Task not found");
        }
        return task;
      },
      storeTaskResult: async (taskId, status, result) => {
        await taskStore.storeTaskResult(taskId, status, result, sessionId);
        const task = await taskStore.getTask(taskId, sessionId);
        if (task) {
          const notification = TaskStatusNotificationSchema.parse({
            method: "notifications/tasks/status",
            params: task
          });
          await this.notification(notification);
          if (isTerminal(task.status)) {
            this._cleanupTaskProgressHandler(taskId);
          }
        }
      },
      getTaskResult: (taskId) => {
        return taskStore.getTaskResult(taskId, sessionId);
      },
      updateTaskStatus: async (taskId, status, statusMessage) => {
        const task = await taskStore.getTask(taskId, sessionId);
        if (!task) {
          throw new McpError(ErrorCode.InvalidParams, `Task "${taskId}" not found - it may have been cleaned up`);
        }
        if (isTerminal(task.status)) {
          throw new McpError(ErrorCode.InvalidParams, `Cannot update task "${taskId}" from terminal status "${task.status}" to "${status}". Terminal states (completed, failed, cancelled) cannot transition to other states.`);
        }
        await taskStore.updateTaskStatus(taskId, status, statusMessage, sessionId);
        const updatedTask = await taskStore.getTask(taskId, sessionId);
        if (updatedTask) {
          const notification = TaskStatusNotificationSchema.parse({
            method: "notifications/tasks/status",
            params: updatedTask
          });
          await this.notification(notification);
          if (isTerminal(updatedTask.status)) {
            this._cleanupTaskProgressHandler(taskId);
          }
        }
      },
      listTasks: (cursor) => {
        return taskStore.listTasks(cursor, sessionId);
      }
    };
  }
};
function isPlainObject2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function mergeCapabilities(base, additional) {
  const result = { ...base };
  for (const key in additional) {
    const k = key;
    const addValue = additional[k];
    if (addValue === void 0)
      continue;
    const baseValue = result[k];
    if (isPlainObject2(baseValue) && isPlainObject2(addValue)) {
      result[k] = { ...baseValue, ...addValue };
    } else {
      result[k] = addValue;
    }
  }
  return result;
}

// stub:ajv-provider
var AjvJsonSchemaValidator = class {
  getValidator() {
    throw new Error("elicitation is not supported");
  }
};

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/experimental/tasks/server.js
var ExperimentalServerTasks = class {
  constructor(_server) {
    this._server = _server;
  }
  /**
   * Sends a request and returns an AsyncGenerator that yields response messages.
   * The generator is guaranteed to end with either a 'result' or 'error' message.
   *
   * This method provides streaming access to request processing, allowing you to
   * observe intermediate task status updates for task-augmented requests.
   *
   * @param request - The request to send
   * @param resultSchema - Zod schema for validating the result
   * @param options - Optional request options (timeout, signal, task creation params, etc.)
   * @returns AsyncGenerator that yields ResponseMessage objects
   *
   * @experimental
   */
  requestStream(request, resultSchema, options) {
    return this._server.requestStream(request, resultSchema, options);
  }
  /**
   * Sends a sampling request and returns an AsyncGenerator that yields response messages.
   * The generator is guaranteed to end with either a 'result' or 'error' message.
   *
   * For task-augmented requests, yields 'taskCreated' and 'taskStatus' messages
   * before the final result.
   *
   * @example
   * ```typescript
   * const stream = server.experimental.tasks.createMessageStream({
   *     messages: [{ role: 'user', content: { type: 'text', text: 'Hello' } }],
   *     maxTokens: 100
   * }, {
   *     onprogress: (progress) => {
   *         // Handle streaming tokens via progress notifications
   *         console.log('Progress:', progress.message);
   *     }
   * });
   *
   * for await (const message of stream) {
   *     switch (message.type) {
   *         case 'taskCreated':
   *             console.log('Task created:', message.task.taskId);
   *             break;
   *         case 'taskStatus':
   *             console.log('Task status:', message.task.status);
   *             break;
   *         case 'result':
   *             console.log('Final result:', message.result);
   *             break;
   *         case 'error':
   *             console.error('Error:', message.error);
   *             break;
   *     }
   * }
   * ```
   *
   * @param params - The sampling request parameters
   * @param options - Optional request options (timeout, signal, task creation params, onprogress, etc.)
   * @returns AsyncGenerator that yields ResponseMessage objects
   *
   * @experimental
   */
  createMessageStream(params, options) {
    const clientCapabilities = this._server.getClientCapabilities();
    if ((params.tools || params.toolChoice) && !clientCapabilities?.sampling?.tools) {
      throw new Error("Client does not support sampling tools capability.");
    }
    if (params.messages.length > 0) {
      const lastMessage = params.messages[params.messages.length - 1];
      const lastContent = Array.isArray(lastMessage.content) ? lastMessage.content : [lastMessage.content];
      const hasToolResults = lastContent.some((c) => c.type === "tool_result");
      const previousMessage = params.messages.length > 1 ? params.messages[params.messages.length - 2] : void 0;
      const previousContent = previousMessage ? Array.isArray(previousMessage.content) ? previousMessage.content : [previousMessage.content] : [];
      const hasPreviousToolUse = previousContent.some((c) => c.type === "tool_use");
      if (hasToolResults) {
        if (lastContent.some((c) => c.type !== "tool_result")) {
          throw new Error("The last message must contain only tool_result content if any is present");
        }
        if (!hasPreviousToolUse) {
          throw new Error("tool_result blocks are not matching any tool_use from the previous message");
        }
      }
      if (hasPreviousToolUse) {
        const toolUseIds = new Set(previousContent.filter((c) => c.type === "tool_use").map((c) => c.id));
        const toolResultIds = new Set(lastContent.filter((c) => c.type === "tool_result").map((c) => c.toolUseId));
        if (toolUseIds.size !== toolResultIds.size || ![...toolUseIds].every((id) => toolResultIds.has(id))) {
          throw new Error("ids of tool_result blocks and tool_use blocks from previous message do not match");
        }
      }
    }
    return this.requestStream({
      method: "sampling/createMessage",
      params
    }, CreateMessageResultSchema, options);
  }
  /**
   * Sends an elicitation request and returns an AsyncGenerator that yields response messages.
   * The generator is guaranteed to end with either a 'result' or 'error' message.
   *
   * For task-augmented requests (especially URL-based elicitation), yields 'taskCreated'
   * and 'taskStatus' messages before the final result.
   *
   * @example
   * ```typescript
   * const stream = server.experimental.tasks.elicitInputStream({
   *     mode: 'url',
   *     message: 'Please authenticate',
   *     elicitationId: 'auth-123',
   *     url: 'https://example.com/auth'
   * }, {
   *     task: { ttl: 300000 } // Task-augmented for long-running auth flow
   * });
   *
   * for await (const message of stream) {
   *     switch (message.type) {
   *         case 'taskCreated':
   *             console.log('Task created:', message.task.taskId);
   *             break;
   *         case 'taskStatus':
   *             console.log('Task status:', message.task.status);
   *             break;
   *         case 'result':
   *             console.log('User action:', message.result.action);
   *             break;
   *         case 'error':
   *             console.error('Error:', message.error);
   *             break;
   *     }
   * }
   * ```
   *
   * @param params - The elicitation request parameters
   * @param options - Optional request options (timeout, signal, task creation params, etc.)
   * @returns AsyncGenerator that yields ResponseMessage objects
   *
   * @experimental
   */
  elicitInputStream(params, options) {
    const clientCapabilities = this._server.getClientCapabilities();
    const mode = params.mode ?? "form";
    switch (mode) {
      case "url": {
        if (!clientCapabilities?.elicitation?.url) {
          throw new Error("Client does not support url elicitation.");
        }
        break;
      }
      case "form": {
        if (!clientCapabilities?.elicitation?.form) {
          throw new Error("Client does not support form elicitation.");
        }
        break;
      }
    }
    const normalizedParams = mode === "form" && params.mode === void 0 ? { ...params, mode: "form" } : params;
    return this.requestStream({
      method: "elicitation/create",
      params: normalizedParams
    }, ElicitResultSchema, options);
  }
  /**
   * Gets the current status of a task.
   *
   * @param taskId - The task identifier
   * @param options - Optional request options
   * @returns The task status
   *
   * @experimental
   */
  async getTask(taskId, options) {
    return this._server.getTask({ taskId }, options);
  }
  /**
   * Retrieves the result of a completed task.
   *
   * @param taskId - The task identifier
   * @param resultSchema - Zod schema for validating the result
   * @param options - Optional request options
   * @returns The task result
   *
   * @experimental
   */
  async getTaskResult(taskId, resultSchema, options) {
    return this._server.getTaskResult({ taskId }, resultSchema, options);
  }
  /**
   * Lists tasks with optional pagination.
   *
   * @param cursor - Optional pagination cursor
   * @param options - Optional request options
   * @returns List of tasks with optional next cursor
   *
   * @experimental
   */
  async listTasks(cursor, options) {
    return this._server.listTasks(cursor ? { cursor } : void 0, options);
  }
  /**
   * Cancels a running task.
   *
   * @param taskId - The task identifier
   * @param options - Optional request options
   *
   * @experimental
   */
  async cancelTask(taskId, options) {
    return this._server.cancelTask({ taskId }, options);
  }
};

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/experimental/tasks/helpers.js
function assertToolsCallTaskCapability(requests, method, entityName) {
  if (!requests) {
    throw new Error(`${entityName} does not support task creation (required for ${method})`);
  }
  switch (method) {
    case "tools/call":
      if (!requests.tools?.call) {
        throw new Error(`${entityName} does not support task creation for tools/call (required for ${method})`);
      }
      break;
    default:
      break;
  }
}
function assertClientRequestTaskCapability(requests, method, entityName) {
  if (!requests) {
    throw new Error(`${entityName} does not support task creation (required for ${method})`);
  }
  switch (method) {
    case "sampling/createMessage":
      if (!requests.sampling?.createMessage) {
        throw new Error(`${entityName} does not support task creation for sampling/createMessage (required for ${method})`);
      }
      break;
    case "elicitation/create":
      if (!requests.elicitation?.create) {
        throw new Error(`${entityName} does not support task creation for elicitation/create (required for ${method})`);
      }
      break;
    default:
      break;
  }
}

// node_modules/.pnpm/@modelcontextprotocol+sdk@1.32.2_zod@4.6.7/node_modules/@modelcontextprotocol/sdk/dist/esm/server/index.js
var Server = class extends Protocol {
  /**
   * Initializes this server with the given name and version information.
   */
  constructor(_serverInfo, options) {
    super(options);
    this._serverInfo = _serverInfo;
    this._loggingLevels = /* @__PURE__ */ new Map();
    this.LOG_LEVEL_SEVERITY = new Map(LoggingLevelSchema.options.map((level, index) => [level, index]));
    this.isMessageIgnored = (level, sessionId) => {
      const currentLevel = this._loggingLevels.get(sessionId);
      return currentLevel ? this.LOG_LEVEL_SEVERITY.get(level) < this.LOG_LEVEL_SEVERITY.get(currentLevel) : false;
    };
    this._capabilities = options?.capabilities ?? {};
    this._instructions = options?.instructions;
    this._jsonSchemaValidator = options?.jsonSchemaValidator ?? new AjvJsonSchemaValidator();
    this.setRequestHandler(InitializeRequestSchema, (request) => this._oninitialize(request));
    this.setNotificationHandler(InitializedNotificationSchema, () => this.oninitialized?.());
    if (this._capabilities.logging) {
      this.setRequestHandler(SetLevelRequestSchema, async (request, extra) => {
        const transportSessionId = extra.sessionId || extra.requestInfo?.headers["mcp-session-id"] || void 0;
        const { level } = request.params;
        const parseResult = LoggingLevelSchema.safeParse(level);
        if (parseResult.success) {
          this._loggingLevels.set(transportSessionId, parseResult.data);
        }
        return {};
      });
    }
  }
  /**
   * Access experimental features.
   *
   * WARNING: These APIs are experimental and may change without notice.
   *
   * @experimental
   */
  get experimental() {
    if (!this._experimental) {
      this._experimental = {
        tasks: new ExperimentalServerTasks(this)
      };
    }
    return this._experimental;
  }
  /**
   * Registers new capabilities. This can only be called before connecting to a transport.
   *
   * The new capabilities will be merged with any existing capabilities previously given (e.g., at initialization).
   */
  registerCapabilities(capabilities) {
    if (this.transport) {
      throw new Error("Cannot register capabilities after connecting to transport");
    }
    this._capabilities = mergeCapabilities(this._capabilities, capabilities);
  }
  /**
   * Override request handler registration to enforce server-side validation for tools/call.
   */
  setRequestHandler(requestSchema, handler) {
    const shape = getObjectShape(requestSchema);
    const methodSchema = shape?.method;
    if (!methodSchema) {
      throw new Error("Schema is missing a method literal");
    }
    const methodValue = getLiteralValue(methodSchema);
    if (typeof methodValue !== "string") {
      throw new Error("Schema method literal must be a string");
    }
    const method = methodValue;
    if (method === "tools/call") {
      const wrappedHandler = async (request, extra) => {
        const validatedRequest = safeParse3(CallToolRequestSchema, request);
        if (!validatedRequest.success) {
          const errorMessage = validatedRequest.error instanceof Error ? validatedRequest.error.message : String(validatedRequest.error);
          throw new McpError(ErrorCode.InvalidParams, `Invalid tools/call request: ${errorMessage}`);
        }
        const { params } = validatedRequest.data;
        const result = await Promise.resolve(handler(request, extra));
        if (params.task) {
          const taskValidationResult = safeParse3(CreateTaskResultSchema, result);
          if (!taskValidationResult.success) {
            const errorMessage = taskValidationResult.error instanceof Error ? taskValidationResult.error.message : String(taskValidationResult.error);
            throw new McpError(ErrorCode.InvalidParams, `Invalid task creation result: ${errorMessage}`);
          }
          return taskValidationResult.data;
        }
        const validationResult = safeParse3(CallToolResultSchema, result);
        if (!validationResult.success) {
          const errorMessage = validationResult.error instanceof Error ? validationResult.error.message : String(validationResult.error);
          throw new McpError(ErrorCode.InvalidParams, `Invalid tools/call result: ${errorMessage}`);
        }
        return validationResult.data;
      };
      return super.setRequestHandler(requestSchema, wrappedHandler);
    }
    return super.setRequestHandler(requestSchema, handler);
  }
  assertCapabilityForMethod(method) {
    switch (method) {
      case "sampling/createMessage":
        if (!this._clientCapabilities?.sampling) {
          throw new Error(`Client does not support sampling (required for ${method})`);
        }
        break;
      case "elicitation/create":
        if (!this._clientCapabilities?.elicitation) {
          throw new Error(`Client does not support elicitation (required for ${method})`);
        }
        break;
      case "roots/list":
        if (!this._clientCapabilities?.roots) {
          throw new Error(`Client does not support listing roots (required for ${method})`);
        }
        break;
      case "ping":
        break;
    }
  }
  assertNotificationCapability(method) {
    switch (method) {
      case "notifications/message":
        if (!this._capabilities.logging) {
          throw new Error(`Server does not support logging (required for ${method})`);
        }
        break;
      case "notifications/resources/updated":
      case "notifications/resources/list_changed":
        if (!this._capabilities.resources) {
          throw new Error(`Server does not support notifying about resources (required for ${method})`);
        }
        break;
      case "notifications/tools/list_changed":
        if (!this._capabilities.tools) {
          throw new Error(`Server does not support notifying of tool list changes (required for ${method})`);
        }
        break;
      case "notifications/prompts/list_changed":
        if (!this._capabilities.prompts) {
          throw new Error(`Server does not support notifying of prompt list changes (required for ${method})`);
        }
        break;
      case "notifications/elicitation/complete":
        if (!this._clientCapabilities?.elicitation?.url) {
          throw new Error(`Client does not support URL elicitation (required for ${method})`);
        }
        break;
      case "notifications/cancelled":
        break;
      case "notifications/progress":
        break;
    }
  }
  assertRequestHandlerCapability(method) {
    if (!this._capabilities) {
      return;
    }
    switch (method) {
      case "completion/complete":
        if (!this._capabilities.completions) {
          throw new Error(`Server does not support completions (required for ${method})`);
        }
        break;
      case "logging/setLevel":
        if (!this._capabilities.logging) {
          throw new Error(`Server does not support logging (required for ${method})`);
        }
        break;
      case "prompts/get":
      case "prompts/list":
        if (!this._capabilities.prompts) {
          throw new Error(`Server does not support prompts (required for ${method})`);
        }
        break;
      case "resources/list":
      case "resources/templates/list":
      case "resources/read":
        if (!this._capabilities.resources) {
          throw new Error(`Server does not support resources (required for ${method})`);
        }
        break;
      case "tools/call":
      case "tools/list":
        if (!this._capabilities.tools) {
          throw new Error(`Server does not support tools (required for ${method})`);
        }
        break;
      case "tasks/get":
      case "tasks/list":
      case "tasks/result":
      case "tasks/cancel":
        if (!this._capabilities.tasks) {
          throw new Error(`Server does not support tasks capability (required for ${method})`);
        }
        break;
      case "ping":
      case "initialize":
        break;
    }
  }
  assertTaskCapability(method) {
    assertClientRequestTaskCapability(this._clientCapabilities?.tasks?.requests, method, "Client");
  }
  assertTaskHandlerCapability(method) {
    if (!this._capabilities) {
      return;
    }
    assertToolsCallTaskCapability(this._capabilities.tasks?.requests, method, "Server");
  }
  async _oninitialize(request) {
    const requestedVersion = request.params.protocolVersion;
    this._clientCapabilities = request.params.capabilities;
    this._clientVersion = request.params.clientInfo;
    const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion) ? requestedVersion : LATEST_PROTOCOL_VERSION;
    return {
      protocolVersion,
      capabilities: this.getCapabilities(),
      serverInfo: this._serverInfo,
      ...this._instructions && { instructions: this._instructions }
    };
  }
  /**
   * After initialization has completed, this will be populated with the client's reported capabilities.
   */
  getClientCapabilities() {
    return this._clientCapabilities;
  }
  /**
   * After initialization has completed, this will be populated with information about the client's name and version.
   */
  getClientVersion() {
    return this._clientVersion;
  }
  getCapabilities() {
    return this._capabilities;
  }
  async ping() {
    return this.request({ method: "ping" }, EmptyResultSchema);
  }
  // Implementation
  async createMessage(params, options) {
    if (params.tools || params.toolChoice) {
      if (!this._clientCapabilities?.sampling?.tools) {
        throw new Error("Client does not support sampling tools capability.");
      }
    }
    if (params.messages.length > 0) {
      const lastMessage = params.messages[params.messages.length - 1];
      const lastContent = Array.isArray(lastMessage.content) ? lastMessage.content : [lastMessage.content];
      const hasToolResults = lastContent.some((c) => c.type === "tool_result");
      const previousMessage = params.messages.length > 1 ? params.messages[params.messages.length - 2] : void 0;
      const previousContent = previousMessage ? Array.isArray(previousMessage.content) ? previousMessage.content : [previousMessage.content] : [];
      const hasPreviousToolUse = previousContent.some((c) => c.type === "tool_use");
      if (hasToolResults) {
        if (lastContent.some((c) => c.type !== "tool_result")) {
          throw new Error("The last message must contain only tool_result content if any is present");
        }
        if (!hasPreviousToolUse) {
          throw new Error("tool_result blocks are not matching any tool_use from the previous message");
        }
      }
      if (hasPreviousToolUse) {
        const toolUseIds = new Set(previousContent.filter((c) => c.type === "tool_use").map((c) => c.id));
        const toolResultIds = new Set(lastContent.filter((c) => c.type === "tool_result").map((c) => c.toolUseId));
        if (toolUseIds.size !== toolResultIds.size || ![...toolUseIds].every((id) => toolResultIds.has(id))) {
          throw new Error("ids of tool_result blocks and tool_use blocks from previous message do not match");
        }
      }
    }
    if (params.tools) {
      return this.request({ method: "sampling/createMessage", params }, CreateMessageResultWithToolsSchema, options);
    }
    return this.request({ method: "sampling/createMessage", params }, CreateMessageResultSchema, options);
  }
  /**
   * Creates an elicitation request for the given parameters.
   * For backwards compatibility, `mode` may be omitted for form requests and will default to `'form'`.
   * @param params The parameters for the elicitation request.
   * @param options Optional request options.
   * @returns The result of the elicitation request.
   */
  async elicitInput(params, options) {
    const mode = params.mode ?? "form";
    switch (mode) {
      case "url": {
        if (!this._clientCapabilities?.elicitation?.url) {
          throw new Error("Client does not support url elicitation.");
        }
        const urlParams = params;
        return this.request({ method: "elicitation/create", params: urlParams }, ElicitResultSchema, options);
      }
      case "form": {
        if (!this._clientCapabilities?.elicitation?.form) {
          throw new Error("Client does not support form elicitation.");
        }
        const formParams = params.mode === "form" ? params : { ...params, mode: "form" };
        const result = await this.request({ method: "elicitation/create", params: formParams }, ElicitResultSchema, options);
        if (result.action === "accept" && result.content && formParams.requestedSchema) {
          try {
            const validator = this._jsonSchemaValidator.getValidator(formParams.requestedSchema);
            const validationResult = validator(result.content);
            if (!validationResult.valid) {
              throw new McpError(ErrorCode.InvalidParams, `Elicitation response content does not match requested schema: ${validationResult.errorMessage}`);
            }
          } catch (error2) {
            if (error2 instanceof McpError) {
              throw error2;
            }
            throw new McpError(ErrorCode.InternalError, `Error validating elicitation response: ${error2 instanceof Error ? error2.message : String(error2)}`);
          }
        }
        return result;
      }
    }
  }
  /**
   * Creates a reusable callback that, when invoked, will send a `notifications/elicitation/complete`
   * notification for the specified elicitation ID.
   *
   * @param elicitationId The ID of the elicitation to mark as complete.
   * @param options Optional notification options. Useful when the completion notification should be related to a prior request.
   * @returns A function that emits the completion notification when awaited.
   */
  createElicitationCompletionNotifier(elicitationId, options) {
    if (!this._clientCapabilities?.elicitation?.url) {
      throw new Error("Client does not support URL elicitation (required for notifications/elicitation/complete)");
    }
    return () => this.notification({
      method: "notifications/elicitation/complete",
      params: {
        elicitationId
      }
    }, options);
  }
  async listRoots(params, options) {
    return this.request({ method: "roots/list", params }, ListRootsResultSchema, options);
  }
  /**
   * Sends a logging message to the client, if connected.
   * Note: You only need to send the parameters object, not the entire JSON RPC message
   * @see LoggingMessageNotification
   * @param params
   * @param sessionId optional for stateless and backward compatibility
   */
  async sendLoggingMessage(params, sessionId) {
    if (this._capabilities.logging) {
      if (!this.isMessageIgnored(params.level, sessionId)) {
        return this.notification({ method: "notifications/message", params });
      }
    }
  }
  async sendResourceUpdated(params) {
    return this.notification({
      method: "notifications/resources/updated",
      params
    });
  }
  async sendResourceListChanged() {
    return this.notification({
      method: "notifications/resources/list_changed"
    });
  }
  async sendToolListChanged() {
    return this.notification({ method: "notifications/tools/list_changed" });
  }
  async sendPromptListChanged() {
    return this.notification({ method: "notifications/prompts/list_changed" });
  }
};

// packages/core/dist/parsers/xml.js
import { createRequire } from "node:module";
var load = createRequire(import.meta.url);
function xmlParser(alwaysArray = []) {
  const arrays = new Set(alwaysArray);
  let parser;
  return (xml) => {
    parser ??= new (require_fxp()).XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_",
      removeNSPrefix: true,
      parseAttributeValue: false,
      trimValues: true,
      processEntities: true,
      isArray: (name) => arrays.has(name)
    });
    return parser.parse(xml);
  };
}

// packages/core/dist/parsers/saml.js
var parseXml = xmlParser([
  "Attribute",
  "AttributeValue",
  "AudienceRestriction",
  "Audience",
  "KeyDescriptor",
  "SingleSignOnService",
  "SingleLogoutService",
  "AssertionConsumerService",
  "NameIDFormat",
  "RequestedAttribute"
]);
function getText(val) {
  if (val === null || val === void 0)
    return null;
  if (typeof val === "string")
    return val.trim() || null;
  if (typeof val === "number")
    return String(val);
  if (typeof val === "object") {
    const obj = val;
    if ("#text" in obj)
      return getText(obj["#text"]);
  }
  return null;
}
function getAttributeValues(val) {
  if (val === null || val === void 0)
    return [];
  if (typeof val === "string")
    return val ? [val] : [];
  if (typeof val === "number")
    return [String(val)];
  if (Array.isArray(val))
    return val.flatMap(getAttributeValues);
  if (typeof val === "object") {
    const obj = val;
    if ("#text" in obj)
      return getAttributeValues(obj["#text"]);
  }
  return [];
}
function extractAttributes(attrStmt) {
  if (!attrStmt || typeof attrStmt !== "object")
    return {};
  const stmt = attrStmt;
  const attrs = stmt["Attribute"];
  if (!Array.isArray(attrs))
    return {};
  const result = {};
  for (const attr of attrs) {
    if (typeof attr !== "object" || attr === null)
      continue;
    const a = attr;
    const name = a["@_Name"] ?? a["@_FriendlyName"] ?? "(unnamed)";
    result[name] = getAttributeValues(a["AttributeValue"]);
  }
  return result;
}
function parseAssertion(node2) {
  const subject = node2["Subject"] ?? {};
  const nameIdNode = subject["NameID"];
  const subjectConfirmation = subject["SubjectConfirmation"];
  const confirmationData = subjectConfirmation?.["SubjectConfirmationData"];
  const conditions = node2["Conditions"] ?? {};
  const audienceRestrictions = conditions["AudienceRestriction"] ?? [];
  const audiences = audienceRestrictions.flatMap((ar) => {
    if (typeof ar !== "object" || ar === null)
      return [];
    const a = ar;
    const aud = a["Audience"];
    if (Array.isArray(aud))
      return aud.map((v) => getText(v)).filter((v) => v !== null);
    const t = getText(aud);
    return t ? [t] : [];
  });
  const authnStmt = node2["AuthnStatement"];
  const authnCtx = authnStmt?.["AuthnContext"];
  const attrStmtRaw = node2["AttributeStatement"];
  const attributes = Array.isArray(attrStmtRaw) ? Object.assign({}, ...attrStmtRaw.map(extractAttributes)) : extractAttributes(attrStmtRaw);
  return {
    id: node2["@_ID"] ?? null,
    issuer: getText(node2["Issuer"]),
    issueInstant: node2["@_IssueInstant"] ?? null,
    subject: {
      nameId: getText(nameIdNode),
      nameIdFormat: typeof nameIdNode === "object" && nameIdNode !== null ? nameIdNode["@_Format"] ?? null : null,
      confirmationMethod: subjectConfirmation?.["@_Method"] ?? null,
      confirmationNotOnOrAfter: confirmationData?.["@_NotOnOrAfter"] ?? null,
      confirmationRecipient: confirmationData?.["@_Recipient"] ?? null
    },
    conditions: {
      notBefore: conditions["@_NotBefore"] ?? null,
      notOnOrAfter: conditions["@_NotOnOrAfter"] ?? null,
      audiences
    },
    authnStatement: authnStmt ? {
      authnInstant: authnStmt["@_AuthnInstant"] ?? null,
      sessionNotOnOrAfter: authnStmt["@_SessionNotOnOrAfter"] ?? null,
      authnContextClassRef: getText(authnCtx?.["AuthnContextClassRef"])
    } : null,
    attributes,
    isSigned: "Signature" in node2
  };
}
function decodeBase64Saml(base642) {
  return Buffer.from(base642.replace(/\s/g, ""), "base64").toString("utf-8");
}
function parseSamlXml(xml) {
  const errors = [];
  let parsed;
  try {
    parsed = parseXml(xml);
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
      parseErrors: [`XML parse failed: ${String(err)}`]
    };
  }
  const responseNode = parsed["Response"] ?? parsed["AuthnResponse"];
  const standaloneAssertion = parsed["Assertion"];
  if (standaloneAssertion) {
    let assertion;
    try {
      assertion = parseAssertion(standaloneAssertion);
    } catch (err) {
      errors.push(`Assertion parse failed: ${String(err)}`);
      assertion = {
        id: null,
        issuer: null,
        issueInstant: null,
        subject: { nameId: null, nameIdFormat: null, confirmationMethod: null, confirmationNotOnOrAfter: null, confirmationRecipient: null },
        conditions: { notBefore: null, notOnOrAfter: null, audiences: [] },
        authnStatement: null,
        attributes: {},
        isSigned: false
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
      parseErrors: errors
    };
  }
  if (!responseNode) {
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
      parseErrors: ["No <Response> or <Assertion> root element found"]
    };
  }
  const statusNode = responseNode["Status"];
  const statusCodeNode = statusNode?.["StatusCode"];
  const statusMessageNode = statusNode?.["StatusMessage"];
  const assertionRaw = responseNode["Assertion"];
  const assertionNodes = Array.isArray(assertionRaw) ? assertionRaw : assertionRaw ? [assertionRaw] : [];
  const assertions = [];
  for (const node2 of assertionNodes) {
    try {
      assertions.push(parseAssertion(node2));
    } catch (err) {
      errors.push(`Assertion parse failed: ${String(err)}`);
    }
  }
  return {
    type: "response",
    id: responseNode["@_ID"] ?? null,
    issuer: getText(responseNode["Issuer"]),
    issueInstant: responseNode["@_IssueInstant"] ?? null,
    statusCode: statusCodeNode?.["@_Value"] ?? null,
    statusMessage: getText(statusMessageNode),
    destination: responseNode["@_Destination"] ?? null,
    inResponseTo: responseNode["@_InResponseTo"] ?? null,
    assertions,
    isSigned: "Signature" in responseNode,
    parseErrors: errors
  };
}

// packages/core/dist/validators/time.js
var CLOCK_SKEW_THRESHOLD_SECONDS = 300;
function validateTimeConditions(notBefore, notOnOrAfter) {
  const now = /* @__PURE__ */ new Date();
  const issues = [];
  const recommendations = [];
  const expiresAt = notOnOrAfter ? new Date(notOnOrAfter) : null;
  const validFrom = notBefore ? new Date(notBefore) : null;
  const isExpired = expiresAt ? now >= expiresAt : false;
  const isNotYetValid = validFrom ? now < validFrom : false;
  const secondsUntilExpiry = expiresAt ? Math.floor((expiresAt.getTime() - now.getTime()) / 1e3) : null;
  const clockSkewSeconds = isExpired && expiresAt ? Math.floor((now.getTime() - expiresAt.getTime()) / 1e3) : 0;
  if (isExpired) {
    const minutesAgo = Math.ceil(clockSkewSeconds / 60);
    issues.push(`Assertion expired ${minutesAgo} minute(s) ago (NotOnOrAfter: ${notOnOrAfter}, current server time: ${now.toISOString()})`);
    if (clockSkewSeconds <= CLOCK_SKEW_THRESHOLD_SECONDS) {
      recommendations.push(`Clock skew of ~${clockSkewSeconds}s is within the typical \xB15 min tolerance window. Sync NTP on the IdP server, or enable clock skew tolerance on the SP.`);
    } else {
      recommendations.push(`The assertion is ${minutesAgo} minute(s) old \u2014 beyond typical clock skew tolerance. A stale or replayed assertion is likely. Check if the SAML response is being cached or re-submitted.`);
    }
  }
  if (isNotYetValid && validFrom) {
    const secondsAhead = Math.ceil((validFrom.getTime() - now.getTime()) / 1e3);
    issues.push(`Assertion not yet valid \u2014 NotBefore is ${secondsAhead}s in the future (${notBefore}). The IdP clock appears to be ahead of the SP clock.`);
    recommendations.push(`Sync NTP on both IdP and SP servers.`);
  }
  if (!notBefore && !notOnOrAfter) {
    issues.push(`No time conditions present \u2014 assertion has no expiry window.`);
    recommendations.push(`Configure the IdP to include NotBefore and NotOnOrAfter on assertions (5 min window is standard).`);
  }
  return {
    valid: !isExpired && !isNotYetValid,
    isExpired,
    isNotYetValid,
    clockSkewSeconds,
    secondsUntilExpiry,
    validFrom: notBefore,
    expiresAt: notOnOrAfter,
    issues,
    recommendations
  };
}

// packages/core/dist/masking/masker.js
import { createHmac, randomBytes } from "node:crypto";

// packages/core/dist/masking/patterns.js
var EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g;
var IPV4_RE = /(?<![\d.])(?<!oid:)(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?!\d|\.\d)/gi;
var IPV6_RE = /(?<![\w:.])[0-9a-f]{0,4}(?::{1,2}[0-9a-f]{1,4}){1,7}(?::{2})?(?![\w:]|\.\w)|(?<![\w:.])::(?![\w:]|\.\w)/gi;
var PHONE_RE = /(?<![\w+])\+(?:[\s().-]?\d){8,15}(?!\d)/g;
function maskEmail(email2) {
  const at = email2.lastIndexOf("@");
  if (at <= 0)
    return email2;
  return `${email2.charAt(0)}***${email2.slice(at)}`;
}
function isIpv6(candidate) {
  const lower = candidate.toLowerCase();
  if (!/^[0-9a-f:]+$/.test(lower))
    return false;
  const doubleColons = lower.split("::").length - 1;
  if (doubleColons > 1 || lower.includes(":::"))
    return false;
  const groups = lower.split(":").filter((g) => g.length > 0);
  if (groups.some((g) => g.length > 4))
    return false;
  if (doubleColons === 0)
    return groups.length === 8 && lower.split(":").length === 8;
  return groups.length >= 2 && groups.length <= 7;
}
var PROTECTED_SPAN_RE = /\b[a-z][a-z0-9+.-]*:\/\/[^\s"'<>]+|\burn:[^\s"'<>]+/gi;
var NAME_ATTR_BEFORE_RE = /(?:Friendly)?Name=["']$/i;
function maskIpAndPhone(segment, onMatch) {
  let out = !segment.includes(".") ? segment : segment.replace(IPV4_RE, (m, ...rest) => {
    const offset = rest[rest.length - 2];
    return NAME_ATTR_BEFORE_RE.test(segment.slice(0, offset)) ? m : onMatch("ip", m);
  });
  if (out.includes(":"))
    out = out.replace(IPV6_RE, (m) => isIpv6(m) ? onMatch("ip", m) : m);
  return !out.includes("+") ? out : out.replace(PHONE_RE, (m) => onMatch("phone", m));
}
function maskPatterns(text, onMatch) {
  const withEmails = text.includes("@") ? text.replace(EMAIL_RE, (m) => onMatch("email", m)) : text;
  if (!withEmails.includes(":"))
    return maskIpAndPhone(withEmails, onMatch);
  let out = "";
  let last = 0;
  for (const span of withEmails.matchAll(PROTECTED_SPAN_RE)) {
    out += maskIpAndPhone(withEmails.slice(last, span.index), onMatch) + span[0];
    last = span.index + span[0].length;
  }
  return out + maskIpAndPhone(withEmails.slice(last), onMatch);
}

// packages/core/dist/masking/masker.js
var REMOVED = "[removed]";
var ALWAYS_REMOVED_KEYS = /* @__PURE__ */ new Set([
  "cookie",
  "cookies",
  "set-cookie",
  "authorization",
  "proxy-authorization",
  "password",
  "passwd",
  "client_secret",
  "access_token",
  "refresh_token",
  "id_token",
  "session_token",
  "sessionid",
  "session_id",
  "sid",
  "signature",
  "signaturevalue",
  "rawtoken"
]);
function normalizeKey(k) {
  return k.toLowerCase().replace(/[-_]/g, "");
}
var ALWAYS_REMOVED_NORMALIZED = new Set([...ALWAYS_REMOVED_KEYS].map(normalizeKey));
function isAlwaysRemovedKey(key) {
  return ALWAYS_REMOVED_NORMALIZED.has(normalizeKey(key));
}
var KNOWN_OIDS = {
  "0.9.2342.19200300.100.1.3": "email",
  "2.5.4.42": "person",
  "2.5.4.4": "person",
  "2.16.840.1.113730.3.1.241": "person",
  "2.5.4.3": "person",
  "0.9.2342.19200300.100.1.1": "user"
};
var PERSON_NAMES = /* @__PURE__ */ new Set([
  "givenname",
  "surname",
  "firstname",
  "lastname",
  "displayname",
  "fullname",
  "name",
  "cn",
  "sn",
  "nickname",
  "manager",
  "familyname",
  "middlename"
]);
var USER_NAMES = /* @__PURE__ */ new Set([
  "nameidentifier",
  "objectidentifier",
  "uid",
  "userid",
  "employeeid",
  "onpremsid",
  "samaccountname",
  "sub",
  "oid"
]);
function classifyAttribute(name) {
  const oid = /^(?:urn:oid:)?(\d+(?:\.\d+)+)$/i.exec(name.trim());
  if (oid)
    return KNOWN_OIDS[oid[1]] ?? "value";
  let seg = name.trim();
  if (/^urn:/i.test(seg) || seg.includes("://")) {
    seg = seg.split(/[/:.]/).filter((s2) => s2.length > 0).pop() ?? seg;
  }
  const s = seg.toLowerCase();
  if (s.includes("tenantid") || s.includes("identityprovider") || s.includes("authnmethodsreferences") || s.includes("authncontext")) {
    return "keep";
  }
  if (s.includes("mail") || s.includes("upn") || s.includes("userprincipalname"))
    return "email";
  if (s.includes("group") || s.includes("memberof"))
    return "group";
  if (s.includes("role"))
    return "role";
  if (s.includes("phone") || s.includes("mobile") || s.includes("telephone"))
    return "phone";
  if (s.includes("ipaddr") || s.includes("ipaddress"))
    return "ip";
  if (PERSON_NAMES.has(s))
    return "person";
  if (USER_NAMES.has(s))
    return "user";
  return "value";
}
var OID_KEYS = /* @__PURE__ */ new Set(["attributeNames", "attribute", "source", "name", "friendlyName"]);
var EMAIL_LIKE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var Masker = class {
  enabled;
  salt;
  maskToRaws = /* @__PURE__ */ new Map();
  rawToMask = /* @__PURE__ */ new Map();
  constructor(opts) {
    this.enabled = opts.enabled;
    this.salt = opts.salt ?? randomBytes(16);
  }
  record(mask, raw, redact = true) {
    const trimmed = raw.trim();
    let set = this.maskToRaws.get(mask);
    if (!set) {
      set = /* @__PURE__ */ new Set();
      this.maskToRaws.set(mask, set);
    }
    set.add(trimmed);
    if (!redact)
      return;
    this.rawToMask.set(trimmed, mask);
    this.rawToMask.set(raw, mask);
  }
  token(kind, raw) {
    if (!this.enabled)
      return raw;
    const trimmed = raw.trim();
    if (trimmed === "")
      return raw;
    const h = createHmac("sha256", this.salt).update(`${kind}\0${trimmed}`).digest("hex").slice(0, 8);
    const mask = `${kind}_${h}`;
    this.record(mask, raw, kind !== "value");
    return mask;
  }
  email(raw) {
    if (!this.enabled)
      return raw;
    const trimmed = raw.trim();
    if (!/^[^@\s]+@[^@\s]+$/.test(trimmed))
      return this.token("user", raw);
    const mask = maskEmail(trimmed);
    this.record(mask, raw);
    return mask;
  }
  identifier(raw, format) {
    if (!this.enabled)
      return raw;
    const trimmed = raw.trim();
    if (EMAIL_LIKE.test(trimmed) || format != null && /emailAddress$/i.test(format.trim())) {
      return this.email(raw);
    }
    return this.token("user", raw);
  }
  attributeValue(attributeName, raw) {
    if (!this.enabled)
      return raw;
    switch (classifyAttribute(attributeName)) {
      case "keep":
        return raw;
      case "email":
        return this.email(raw);
      case "user":
        return this.identifier(raw);
      case "person":
        return this.token("person", raw);
      case "group":
        return this.token("group", raw);
      case "role":
        return this.token("role", raw);
      case "phone":
        return this.token("phone", raw);
      case "ip":
        return this.token("ip", raw);
      default:
        return this.token("value", raw);
    }
  }
  text(s) {
    if (!this.enabled)
      return s;
    let out = maskPatterns(s, (kind, raw) => {
      if (kind === "email")
        return this.email(raw);
      return this.token(kind === "ip" ? "ip" : "phone", raw);
    });
    const re = this.redactionRegex(out);
    if (re)
      out = out.replace(re, (m) => this.rawToMask.get(m) ?? m);
    return out;
  }
  /** Longest first, so a value never hides a longer one that contains it. */
  redactionRegex(text) {
    const raws = [];
    for (const r of this.rawToMask.keys())
      if (r.length >= 3 && text.includes(r))
        raws.push(r);
    if (raws.length === 0)
      return null;
    raws.sort((a, b) => b.length - a.length);
    return new RegExp(`(?<![A-Za-z0-9])(?:${raws.map(escapeRegExp).join("|")})(?![A-Za-z0-9])`, "g");
  }
  deep(value, key) {
    if (typeof value === "string") {
      if (key !== void 0 && OID_KEYS.has(key) && /^\d+(\.\d+)+$/.test(value))
        return value;
      return this.text(value);
    }
    if (Array.isArray(value))
      return value.map((v) => this.deep(v, key));
    if (value !== null && typeof value === "object" && !(value instanceof Date)) {
      const out = {};
      for (const [k, v] of Object.entries(value)) {
        out[k] = isAlwaysRemovedKey(k) ? REMOVED : this.deep(v, k);
      }
      return out;
    }
    return value;
  }
  unmask(text) {
    let out = text;
    const masks = [...this.maskToRaws.keys()].sort((a, b) => b.length - a.length);
    for (const mask of masks) {
      const raws = this.maskToRaws.get(mask);
      if (raws.size !== 1)
        continue;
      out = out.split(mask).join([...raws][0]);
    }
    return out;
  }
  resolve(input) {
    const raws = this.maskToRaws.get(input);
    if (!raws)
      return { value: input, ambiguous: false };
    if (raws.size > 1)
      return { value: input, ambiguous: true };
    return { value: [...raws][0], ambiguous: false };
  }
};

// packages/core/dist/masking/shapes.js
function maskSamlParsed(p, m) {
  return {
    ...p,
    statusMessage: p.statusMessage === null ? null : m.text(p.statusMessage),
    parseErrors: p.parseErrors.map((e) => m.text(e)),
    assertions: p.assertions.map((a) => {
      const attributes = {};
      for (const [name, values2] of Object.entries(a.attributes)) {
        attributes[name] = values2.map((v) => m.attributeValue(name, v));
      }
      return {
        ...a,
        subject: {
          ...a.subject,
          nameId: a.subject.nameId === null ? null : m.identifier(a.subject.nameId, a.subject.nameIdFormat)
        },
        attributes
      };
    })
  };
}
function mapValue(v, fn) {
  if (typeof v === "string")
    return fn(v);
  if (typeof v === "number" || typeof v === "bigint")
    return fn(String(v));
  if (v === null || v === void 0)
    return v;
  if (Array.isArray(v))
    return v.map((x) => mapValue(x, fn));
  if (typeof v === "object") {
    const o = {};
    for (const [k, x] of Object.entries(v))
      o[k] = mapValue(x, fn);
    return o;
  }
  return REMOVED;
}
var KEPT_CLAIMS = /* @__PURE__ */ new Set([
  "iss",
  "aud",
  "tid",
  "azp",
  "appid",
  "ver",
  "scp",
  "amr",
  "acr",
  "nonce",
  "iat",
  "exp",
  "nbf",
  "authtime",
  "athash",
  "chash",
  "idp",
  "uti"
]);
function maskClaims(claims, m) {
  const out = {};
  for (const [k, v] of Object.entries(claims)) {
    const n = k.toLowerCase().replace(/[-_]/g, "");
    switch (n) {
      case "sub":
      case "oid":
      case "puid":
      case "uid":
        out[k] = mapValue(v, (s) => m.token("user", s));
        break;
      case "email":
      case "upn":
      case "preferredusername":
      case "uniquename":
      case "loginhint":
        out[k] = mapValue(v, (s) => m.identifier(s));
        break;
      case "name":
      case "givenname":
      case "familyname":
      case "nickname":
      case "middlename":
        out[k] = mapValue(v, (s) => m.token("person", s));
        break;
      case "groups":
        out[k] = mapValue(v, (s) => m.token("group", s));
        break;
      case "roles":
      case "role":
        out[k] = mapValue(v, (s) => m.token("role", s));
        break;
      case "ipaddr":
        out[k] = mapValue(v, (s) => m.token("ip", s));
        break;
      case "phonenumber":
        out[k] = mapValue(v, (s) => m.token("phone", s));
        break;
      case "sid":
        out[k] = REMOVED;
        break;
      default: {
        const cls = classifyAttribute(n);
        if (KEPT_CLAIMS.has(n) || cls === "value" || cls === "keep" || typeof v === "boolean") {
          out[k] = v;
        } else {
          out[k] = mapValue(v, (s) => m.attributeValue(n, s));
        }
      }
    }
  }
  return out;
}
function maskDecodedJwt(d, m) {
  const decodeError = d.decodeError === null || !m.enabled ? d.decodeError : d.decodeError.split(": ")[0];
  return {
    ...d,
    header: { ...d.header },
    payload: maskClaims(d.payload, m),
    rawToken: REMOVED,
    decodeError
  };
}
var NS = "(?:[\\w.-]+:)?";
var SIGNATURE_VALUE_RE = new RegExp(`(<${NS}SignatureValue\\b[^>]*(?<!/)>)([\\s\\S]*?)(</${NS}SignatureValue>)`, "g");
var NAME_ID_RE = new RegExp(`(<${NS}NameID\\b([^>]*?)(?<!/)>)([\\s\\S]*?)(</${NS}NameID>)`, "g");
var ATTRIBUTE_RE = new RegExp(`(<${NS}Attribute\\b([^>]*?)(?<!/)>)([\\s\\S]*?)(</${NS}Attribute>)`, "g");
var ATTRIBUTE_VALUE_RE = new RegExp(`(<${NS}AttributeValue\\b[^>]*(?<!/)>)([\\s\\S]*?)(</${NS}AttributeValue>)`, "g");
function maskInner(content, m, fn) {
  const cleaned = content.replace(/<!--[\s\S]*?-->/g, "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  if (cleaned.trim() === "")
    return content;
  if (cleaned.includes("<"))
    return m.token("value", content);
  return fn(cleaned);
}
function xmlAttr(attrs, name) {
  const re = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`);
  const match = re.exec(attrs);
  return match ? match[1] ?? match[2] ?? null : null;
}
var SESSION_INDEX_RE = /(\bSessionIndex\s*=\s*)(?:"[^"]*"|'[^']*')/g;
function removeSignatureValues(xml) {
  return xml.replace(SIGNATURE_VALUE_RE, (_all, open2, _content, close) => `${open2}${REMOVED}${close}`).replace(SESSION_INDEX_RE, (_all, lead) => `${lead}"${REMOVED}"`);
}
function maskSamlXmlText(xml, m) {
  let out = removeSignatureValues(xml);
  out = out.replace(NAME_ID_RE, (_all, open2, attrs, content, close) => `${open2}${maskInner(content, m, (c) => m.identifier(c, xmlAttr(attrs, "Format")))}${close}`);
  out = out.replace(ATTRIBUTE_RE, (_all, open2, attrs, body, close) => {
    const name = xmlAttr(attrs, "Name") ?? xmlAttr(attrs, "FriendlyName") ?? "";
    const maskedBody = body.replace(ATTRIBUTE_VALUE_RE, (_whole, vOpen, content, vClose) => `${vOpen}${maskInner(content, m, (c) => m.attributeValue(name, c))}${vClose}`);
    return `${open2}${maskedBody}${close}`;
  });
  return m.text(out);
}

// packages/core/dist/artifacts/files.js
import { readFile, realpath, stat } from "node:fs/promises";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
var MAX_ARTIFACT_BYTES = 10 * 1024 * 1024;
var MAX_HAR_BYTES = 100 * 1024 * 1024;
var ArtifactLoadError = class extends Error {
  path;
  reason;
  constructor(filePath, reason) {
    super(`Cannot load "${filePath}": ${reason}`);
    this.name = "ArtifactLoadError";
    this.path = filePath;
    this.reason = reason;
  }
};
function normalizeRoot(rootOrUri) {
  if (typeof rootOrUri !== "string")
    return null;
  if (rootOrUri.startsWith("file://")) {
    try {
      return path.resolve(fileURLToPath(rootOrUri));
    } catch {
      return null;
    }
  }
  if (path.isAbsolute(rootOrUri))
    return path.resolve(rootOrUri);
  return null;
}
function parseAllowedDirs(value) {
  if (value === void 0 || value === "")
    return { dirs: null };
  const entries = value.split(path.delimiter).filter((e) => e !== "");
  if (entries.length === 0)
    return { dirs: null };
  if (entries.some((e) => !path.isAbsolute(e))) {
    return {
      dirs: [],
      error: "SSO_INTEGRATION_AGENT_ALLOWED_DIRS contains a non-absolute entry; every entry must be an absolute path"
    };
  }
  return { dirs: entries.map((e) => path.resolve(e)) };
}
async function realDirs(dirs) {
  const out = [];
  for (const d of dirs) {
    try {
      out.push(await realpath(d));
    } catch {
    }
  }
  return out;
}
function isInside(root, target) {
  const rel = path.relative(root, target);
  return rel === "" || rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
}
async function resolveViaParent(filePath) {
  let current = path.resolve(filePath);
  const rest = [];
  for (; ; ) {
    try {
      return path.join(await realpath(current), ...rest);
    } catch {
      const parent = path.dirname(current);
      if (parent === current)
        return path.resolve(filePath);
      rest.unshift(path.basename(current));
      current = parent;
    }
  }
}
async function readArtifactFile(filePath, policy, opts = {}) {
  const maxBytes = opts.maxBytes ?? MAX_ARTIFACT_BYTES;
  const shown = typeof filePath === "string" ? filePath : String(filePath);
  const fail = (reason) => {
    throw new ArtifactLoadError(shown, reason);
  };
  if (typeof filePath !== "string" || filePath.length === 0)
    fail("path must be a non-empty string");
  if (filePath.includes("\0"))
    fail("path contains a NUL character");
  if (!path.isAbsolute(filePath))
    fail("only absolute paths are accepted");
  if (policy.allowedDirsError)
    fail(policy.allowedDirsError);
  const checkInside = async (target) => {
    if (policy.roots !== null) {
      if (policy.roots.length === 0)
        fail("the client shared no folders (MCP roots)");
      const roots = await realDirs(policy.roots);
      if (!roots.some((r) => isInside(r, target))) {
        fail("outside the folders the client shared (MCP roots)");
      }
    }
    if (policy.allowedDirs !== null) {
      const dirs = await realDirs(policy.allowedDirs);
      if (!dirs.some((d) => isInside(d, target)))
        fail("outside SSO_INTEGRATION_AGENT_ALLOWED_DIRS");
    }
  };
  let real;
  try {
    real = await realpath(filePath);
  } catch (err) {
    await checkInside(await resolveViaParent(filePath));
    const code = err.code;
    if (code === "ENOENT" || code === "ENOTDIR")
      return fail("file not found");
    if (code === "EACCES" || code === "EPERM")
      return fail("permission denied");
    return fail("cannot be read");
  }
  await checkInside(real);
  let st;
  try {
    st = await stat(real);
  } catch {
    return fail("cannot be read");
  }
  if (!st.isFile())
    return fail("not a regular file");
  const size = st.size;
  if (size > maxBytes) {
    fail(`file is ${(size / (1024 * 1024)).toFixed(1)} MB; the limit is ${Math.round(maxBytes / (1024 * 1024))} MB`);
  }
  let text;
  try {
    text = await readFile(real, "utf-8");
  } catch (err) {
    const code = err.code;
    return fail(code === "EACCES" || code === "EPERM" ? "permission denied" : "cannot be read");
  }
  if (text.includes("\0"))
    fail("binary file; expected text (XML, base64 or a JWT)");
  return text;
}

// packages/core/dist/har/detect.js
function looksLikeHar(content) {
  const head = content.slice(0, 4096).replace(/^﻿/, "");
  if (!/^\s*\{/.test(head))
    return false;
  return /^\s*\{\s*"log"\s*:/.test(head) || /"log"\s*:\s*\{/.test(head) && /"entries"\s*:/.test(content.slice(0, 1e6));
}

// packages/core/dist/tools/context.js
var HAR_REFUSAL = "This is a HAR capture (browser network log). Call extract_from_har with its artifact_id or absolute path; it returns only the sign-in parts.";
var PASTED_NOTE = "This content was pasted into the conversation, so it has already been sent to your AI provider. To keep raw data on this machine, call load_artifact with the file's absolute path and pass the returned artifact_id instead.";
var ARTIFACT_INPUT_PROPERTIES = {
  artifact_id: {
    type: "string",
    description: "Id returned by load_artifact (or another tool). Raw data stays local."
  },
  path: {
    type: "string",
    description: "Absolute path to a local file; it is read locally and never sent to the AI."
  }
};
function nonEmpty(v) {
  return typeof v === "string" && v.trim() !== "";
}
async function resolveArtifactInput(input, ctx, pastedField) {
  const r = await resolveAny(input, ctx, pastedField);
  if (!("error" in r) && looksLikeHar(r.content))
    return { error: HAR_REFUSAL };
  return r;
}
async function resolveAny(input, ctx, pastedField) {
  const id = input["artifact_id"];
  const filePath = input["path"];
  const pasted = input[pastedField];
  const given = [id, filePath, pasted].filter(nonEmpty).length;
  if (given !== 1) {
    return { error: `Provide exactly one of "artifact_id", "path" or "${pastedField}".` };
  }
  if (nonEmpty(id)) {
    const artifact2 = ctx.session.getArtifact(id);
    if (!artifact2) {
      return {
        error: `Unknown artifact_id "${id}". Artifact ids only last while this server or CLI run is alive; load the file again with load_artifact using its absolute path.`
      };
    }
    return { content: artifact2.content, artifact: artifact2, pasted: false };
  }
  if (nonEmpty(filePath)) {
    try {
      const artifact2 = await ctx.session.loadFile(filePath);
      return { content: artifact2.content, artifact: artifact2, pasted: false };
    } catch (err) {
      if (err instanceof ArtifactLoadError)
        return { error: err.message };
      throw err;
    }
  }
  const content = pasted;
  const bytes = Buffer.byteLength(content, "utf-8");
  if (bytes > MAX_ARTIFACT_BYTES) {
    return {
      error: `Pasted content is ${(bytes / (1024 * 1024)).toFixed(1)} MB; the limit is 10 MB. Save it to a file and use load_artifact.`
    };
  }
  const artifact = ctx.session.addArtifact(content, { origin: "pasted" });
  return { content: artifact.content, artifact, pasted: true };
}
function withArtifact(data, r) {
  return {
    ...data,
    artifact_id: r.artifact.id,
    ...r.pasted ? { privacyNote: PASTED_NOTE } : {}
  };
}

// packages/core/dist/tools/saml-tools.js
async function handleDecodeSamlAssertion(input, ctx) {
  const r = await resolveArtifactInput(input, ctx, "base64");
  if ("error" in r)
    return { success: false, error: r.error };
  try {
    const xml = decodeBase64Saml(r.content);
    if (!xml.trimStart().startsWith("<")) {
      return { success: false, error: "The input is not base64-encoded SAML XML (the decoded text is not XML)." };
    }
    const derived2 = ctx.session.addArtifact(xml, { origin: "derived", derivedFrom: r.artifact.id });
    return {
      success: true,
      data: withArtifact({
        source_artifact_id: r.artifact.id,
        xml: ctx.session.maskingEnabled ? maskSamlXmlText(xml, ctx.session.masker) : removeSignatureValues(xml),
        hint: "Pass artifact_id to parse_saml_response to extract structured data"
      }, { ...r, artifact: derived2 })
    };
  } catch (err) {
    return { success: false, error: `Base64 decode failed: ${String(err)}` };
  }
}
async function handleParseSamlResponse(input, ctx) {
  const r = await resolveArtifactInput(input, ctx, "xml");
  if ("error" in r)
    return { success: false, error: r.error };
  try {
    const xml = r.artifact.type === "saml_assertion_b64" ? decodeBase64Saml(r.content) : r.content;
    const parsed = maskSamlParsed(parseSamlXml(xml), ctx.session.masker);
    return { success: true, data: withArtifact(parsed, r) };
  } catch (err) {
    return { success: false, error: `Parse failed: ${String(err)}` };
  }
}
function handleValidateSamlConditions(input) {
  const notBefore = typeof input["notBefore"] === "string" ? input["notBefore"] : null;
  const notOnOrAfter = typeof input["notOnOrAfter"] === "string" ? input["notOnOrAfter"] : null;
  return { success: true, data: validateTimeConditions(notBefore, notOnOrAfter) };
}

// packages/core/dist/parsers/metadata.js
var parseXml2 = xmlParser([
  "KeyDescriptor",
  "SingleSignOnService",
  "SingleLogoutService",
  "AssertionConsumerService",
  "NameIDFormat",
  "RequestedAttribute",
  "AttributeConsumingService"
]);
function getText2(val) {
  if (val === null || val === void 0)
    return null;
  if (typeof val === "string")
    return val.trim() || null;
  if (typeof val === "object") {
    const obj = val;
    if ("#text" in obj)
      return getText2(obj["#text"]);
  }
  return null;
}
function extractCerts(keyDescriptors, useFilter) {
  const certs = [];
  for (const kd of keyDescriptors) {
    if (typeof kd !== "object" || kd === null)
      continue;
    const descriptor = kd;
    const use = descriptor["@_use"];
    if (useFilter && use && use !== useFilter)
      continue;
    const keyInfo = descriptor["KeyInfo"];
    const x509Data = keyInfo?.["X509Data"];
    const cert = getText2(x509Data?.["X509Certificate"]);
    if (cert)
      certs.push(cert.replace(/\s/g, ""));
  }
  return certs;
}
function parseService(node2) {
  const svc = {
    binding: node2["@_Binding"] ?? "",
    location: node2["@_Location"] ?? ""
  };
  if (node2["@_index"] !== void 0)
    svc.index = Number(node2["@_index"]);
  if (node2["@_isDefault"] === "true")
    svc.isDefault = true;
  return svc;
}
function parseIdpMetadata(xml) {
  const errors = [];
  let parsed;
  try {
    parsed = parseXml2(xml);
  } catch (err) {
    return {
      entityId: null,
      ssoServices: [],
      sloServices: [],
      certificates: [],
      signingCertificates: [],
      encryptionCertificates: [],
      nameIdFormats: [],
      wantAuthnRequestsSigned: false,
      parseErrors: [`XML parse failed: ${String(err)}`]
    };
  }
  const entityDescriptor = parsed["EntityDescriptor"] ?? parsed["EntitiesDescriptor"];
  if (!entityDescriptor) {
    errors.push("No <EntityDescriptor> root element found");
    return {
      entityId: null,
      ssoServices: [],
      sloServices: [],
      certificates: [],
      signingCertificates: [],
      encryptionCertificates: [],
      nameIdFormats: [],
      wantAuthnRequestsSigned: false,
      parseErrors: errors
    };
  }
  const entityId = entityDescriptor["@_entityID"] ?? null;
  const idpDescriptor = entityDescriptor["IDPSSODescriptor"];
  if (!idpDescriptor) {
    errors.push("No <IDPSSODescriptor> found \u2014 this may be SP metadata, not IdP metadata");
  }
  const keyDescriptors = idpDescriptor?.["KeyDescriptor"] ?? [];
  const ssoRaw = idpDescriptor?.["SingleSignOnService"] ?? [];
  const sloRaw = idpDescriptor?.["SingleLogoutService"] ?? [];
  const nameIdRaw = idpDescriptor?.["NameIDFormat"] ?? [];
  return {
    entityId,
    ssoServices: ssoRaw.map((n) => parseService(n)),
    sloServices: sloRaw.map((n) => parseService(n)),
    certificates: extractCerts(keyDescriptors),
    signingCertificates: extractCerts(keyDescriptors, "signing"),
    encryptionCertificates: extractCerts(keyDescriptors, "encryption"),
    nameIdFormats: nameIdRaw.map((f) => getText2(f) ?? "").filter(Boolean),
    wantAuthnRequestsSigned: idpDescriptor?.["@_WantAuthnRequestsSigned"] === "true",
    parseErrors: errors
  };
}
function parseSpMetadata(xml) {
  const errors = [];
  let parsed;
  try {
    parsed = parseXml2(xml);
  } catch (err) {
    return {
      entityId: null,
      acsServices: [],
      sloServices: [],
      certificates: [],
      signingCertificates: [],
      encryptionCertificates: [],
      nameIdFormats: [],
      requiredAttributes: [],
      wantAssertionsSigned: false,
      authnRequestsSigned: false,
      parseErrors: [`XML parse failed: ${String(err)}`]
    };
  }
  const entityDescriptor = parsed["EntityDescriptor"];
  if (!entityDescriptor) {
    errors.push("No <EntityDescriptor> root element found");
    return {
      entityId: null,
      acsServices: [],
      sloServices: [],
      certificates: [],
      signingCertificates: [],
      encryptionCertificates: [],
      nameIdFormats: [],
      requiredAttributes: [],
      wantAssertionsSigned: false,
      authnRequestsSigned: false,
      parseErrors: errors
    };
  }
  const entityId = entityDescriptor["@_entityID"] ?? null;
  const spDescriptor = entityDescriptor["SPSSODescriptor"];
  if (!spDescriptor) {
    errors.push("No <SPSSODescriptor> found \u2014 this may be IdP metadata, not SP metadata");
  }
  const keyDescriptors = spDescriptor?.["KeyDescriptor"] ?? [];
  const acsRaw = spDescriptor?.["AssertionConsumerService"] ?? [];
  const sloRaw = spDescriptor?.["SingleLogoutService"] ?? [];
  const nameIdRaw = spDescriptor?.["NameIDFormat"] ?? [];
  const attrServices = spDescriptor?.["AttributeConsumingService"] ?? [];
  const requiredAttributes = [];
  for (const svc of attrServices) {
    if (typeof svc !== "object" || svc === null)
      continue;
    const s = svc;
    const reqAttrs = s["RequestedAttribute"] ?? [];
    for (const ra of reqAttrs) {
      if (typeof ra !== "object" || ra === null)
        continue;
      const r = ra;
      requiredAttributes.push({
        name: r["@_Name"] ?? "(unnamed)",
        friendlyName: r["@_FriendlyName"] ?? null,
        isRequired: r["@_isRequired"] === "true"
      });
    }
  }
  return {
    entityId,
    acsServices: acsRaw.map((n) => parseService(n)),
    sloServices: sloRaw.map((n) => parseService(n)),
    certificates: extractCerts(keyDescriptors),
    signingCertificates: extractCerts(keyDescriptors, "signing"),
    encryptionCertificates: extractCerts(keyDescriptors, "encryption"),
    nameIdFormats: nameIdRaw.map((f) => getText2(f) ?? "").filter(Boolean),
    requiredAttributes,
    wantAssertionsSigned: spDescriptor?.["@_WantAssertionsSigned"] === "true",
    authnRequestsSigned: spDescriptor?.["@_AuthnRequestsSigned"] === "true",
    parseErrors: errors
  };
}

// packages/core/dist/tools/metadata-tools.js
async function handleParseIdpMetadata(input, ctx) {
  const r = await resolveArtifactInput(input, ctx, "xml");
  if ("error" in r)
    return { success: false, error: r.error };
  return { success: true, data: withArtifact(parseIdpMetadata(r.content), r) };
}
async function handleParseSpMetadata(input, ctx) {
  const r = await resolveArtifactInput(input, ctx, "xml");
  if ("error" in r)
    return { success: false, error: r.error };
  return { success: true, data: withArtifact(parseSpMetadata(r.content), r) };
}
function handleCompareMetadata(input) {
  const { idpEntityId, spEntityId, assertionIssuer, assertionAudience, assertionDestination, idpNameIdFormats, spNameIdFormats, assertionNameIdFormat, spAcsUrl, spWantsSignedAssertions, assertionIsSigned } = input;
  const checks = [];
  if (assertionIssuer && idpEntityId) {
    const passed = assertionIssuer.trim() === idpEntityId.trim();
    checks.push({
      check: "Assertion issuer matches IdP entity ID",
      passed,
      severity: passed ? "LOW" : "CRITICAL",
      detail: passed ? `Issuer "${assertionIssuer}" matches IdP entity ID \u2713` : `MISMATCH: assertion issuer "${assertionIssuer}" \u2260 IdP entity ID "${idpEntityId}"`
    });
  }
  if (assertionAudience !== void 0 && spEntityId) {
    const audiences = Array.isArray(assertionAudience) ? assertionAudience : [assertionAudience];
    const passed = audiences.some((a) => a.trim() === spEntityId.trim());
    checks.push({
      check: "Assertion audience matches SP entity ID",
      passed,
      severity: passed ? "LOW" : "CRITICAL",
      detail: passed ? `Audience "${spEntityId}" found in assertion \u2713` : `MISMATCH: SP entity ID "${spEntityId}" not in assertion audiences: [${audiences.join(", ")}]. Check for trailing slash or case differences.`
    });
  }
  if (assertionDestination && spAcsUrl) {
    const passed = assertionDestination.trim() === spAcsUrl.trim();
    checks.push({
      check: "Assertion destination matches SP ACS URL",
      passed,
      severity: passed ? "LOW" : "HIGH",
      detail: passed ? `Destination "${assertionDestination}" matches SP ACS URL \u2713` : `MISMATCH: assertion destination "${assertionDestination}" \u2260 SP ACS URL "${spAcsUrl}"`
    });
  }
  if (assertionNameIdFormat && spNameIdFormats?.length) {
    const passed = spNameIdFormats.some((f) => f.trim() === assertionNameIdFormat.trim());
    checks.push({
      check: "NameID format compatible with SP requirements",
      passed,
      severity: passed ? "LOW" : "HIGH",
      detail: passed ? `NameID format "${assertionNameIdFormat}" is accepted by SP \u2713` : `MISMATCH: SP accepts [${spNameIdFormats.join(", ")}] but assertion uses "${assertionNameIdFormat}"`
    });
  }
  if (spNameIdFormats?.length && idpNameIdFormats?.length) {
    const supported = spNameIdFormats.filter((f) => idpNameIdFormats.includes(f));
    const passed = supported.length > 0;
    checks.push({
      check: "IdP supports at least one SP NameID format",
      passed,
      severity: passed ? "LOW" : "HIGH",
      detail: passed ? `IdP supports: [${supported.join(", ")}] \u2713` : `IdP supports [${idpNameIdFormats.join(", ")}] but SP requires [${spNameIdFormats.join(", ")}] \u2014 no overlap`
    });
  }
  if (spWantsSignedAssertions !== void 0 && assertionIsSigned !== void 0) {
    const passed = !spWantsSignedAssertions || assertionIsSigned;
    checks.push({
      check: "Assertion signature satisfies SP requirement",
      passed,
      severity: passed ? "LOW" : "CRITICAL",
      detail: passed ? spWantsSignedAssertions ? "SP requires signed assertions \u2014 assertion is signed \u2713" : "SP does not require assertion signing \u2713" : "SP has WantAssertionsSigned=true but the assertion is unsigned"
    });
  }
  return {
    success: true,
    data: {
      checks,
      passedCount: checks.filter((c) => c.passed).length,
      failedCount: checks.filter((c) => !c.passed).length,
      failedChecks: checks.filter((c) => !c.passed)
    }
  };
}

// packages/core/dist/parsers/jwt.js
function parseBase64urlJson(segment) {
  const json = Buffer.from(segment, "base64url").toString("utf-8");
  return JSON.parse(json);
}
function unixToDate(ts) {
  if (typeof ts !== "number")
    return null;
  return new Date(ts * 1e3);
}
function decodeJwt(token) {
  const now = Date.now();
  const rawToken = token.trim();
  const parts = rawToken.split(".");
  if (parts.length !== 3) {
    return {
      header: { alg: null, typ: null, kid: null },
      payload: { iss: null, sub: null, aud: null, exp: null, iat: null, nbf: null, email: null, name: null },
      isExpired: false,
      isNotYetValid: false,
      expiresAt: null,
      issuedAt: null,
      notValidBefore: null,
      rawToken,
      decodeError: `Expected 3 JWT segments (header.payload.signature), got ${parts.length}`
    };
  }
  let rawHeader;
  let rawPayload;
  try {
    rawHeader = parseBase64urlJson(parts[0]);
  } catch (err) {
    return {
      header: { alg: null, typ: null, kid: null },
      payload: { iss: null, sub: null, aud: null, exp: null, iat: null, nbf: null, email: null, name: null },
      isExpired: false,
      isNotYetValid: false,
      expiresAt: null,
      issuedAt: null,
      notValidBefore: null,
      rawToken,
      decodeError: `JWT header decode failed: ${String(err)}`
    };
  }
  try {
    rawPayload = parseBase64urlJson(parts[1]);
  } catch (err) {
    return {
      header: {
        alg: rawHeader["alg"] ?? null,
        typ: rawHeader["typ"] ?? null,
        kid: rawHeader["kid"] ?? null,
        ...rawHeader
      },
      payload: { iss: null, sub: null, aud: null, exp: null, iat: null, nbf: null, email: null, name: null },
      isExpired: false,
      isNotYetValid: false,
      expiresAt: null,
      issuedAt: null,
      notValidBefore: null,
      rawToken,
      decodeError: `JWT payload decode failed: ${String(err)}`
    };
  }
  const exp = typeof rawPayload["exp"] === "number" ? rawPayload["exp"] : null;
  const iat = typeof rawPayload["iat"] === "number" ? rawPayload["iat"] : null;
  const nbf = typeof rawPayload["nbf"] === "number" ? rawPayload["nbf"] : null;
  const expiresAt = unixToDate(exp);
  const issuedAt = unixToDate(iat);
  const notValidBefore = unixToDate(nbf);
  const isExpired = exp !== null && now > exp * 1e3;
  const isNotYetValid = nbf !== null && now < nbf * 1e3;
  const header = {
    alg: rawHeader["alg"] ?? null,
    typ: rawHeader["typ"] ?? null,
    kid: rawHeader["kid"] ?? null,
    ...rawHeader
  };
  const payload = {
    iss: rawPayload["iss"] ?? null,
    sub: rawPayload["sub"] ?? null,
    aud: rawPayload["aud"] ?? null,
    exp,
    iat,
    nbf,
    email: rawPayload["email"] ?? rawPayload["preferred_username"] ?? rawPayload["upn"] ?? null,
    name: rawPayload["name"] ?? null,
    ...rawPayload
  };
  return {
    header,
    payload,
    isExpired,
    isNotYetValid,
    expiresAt,
    issuedAt,
    notValidBefore,
    rawToken,
    decodeError: null
  };
}

// packages/core/dist/tools/oidc-tools.js
async function handleDecodeJwt(input, ctx) {
  const r = await resolveArtifactInput(input, ctx, "token");
  if ("error" in r)
    return { success: false, error: r.error };
  const decoded = maskDecodedJwt(decodeJwt(r.content.trim()), ctx.session.masker);
  return { success: true, data: withArtifact(decoded, r) };
}
async function handleValidateOidcClaims(input, ctx) {
  const m = ctx.session.masker;
  const given = input["payload"];
  let resolved;
  let payload;
  if (given !== null && typeof given === "object" && !Array.isArray(given)) {
    if (input["artifact_id"] !== void 0 || input["path"] !== void 0) {
      return { success: false, error: 'Provide exactly one of "artifact_id", "path" or "payload".' };
    }
    const artifact = ctx.session.addArtifact(JSON.stringify(given), { origin: "pasted" });
    resolved = { content: artifact.content, artifact, pasted: true };
    payload = given;
  } else {
    const r = await resolveArtifactInput(input, ctx, "payload");
    if ("error" in r)
      return { success: false, error: r.error };
    resolved = r;
    const decoded = decodeJwt(r.content.trim());
    if (decoded.decodeError !== null) {
      return { success: false, error: `Artifact is not a decodable JWT: ${decoded.decodeError.split(": ")[0]}` };
    }
    payload = decoded.payload;
  }
  if (!payload || typeof payload !== "object") {
    return { success: false, error: "'payload' must be a JWT payload object" };
  }
  const claims = payload;
  const expectedIssuer = input["expectedIssuer"];
  const expectedAudience = input["expectedAudience"];
  const now = Math.floor(Date.now() / 1e3);
  const issues = [];
  if (claims["exp"] === void 0) {
    issues.push({ claim: "exp", expected: "unix timestamp", actual: "missing", severity: "MEDIUM" });
  } else if (typeof claims["exp"] === "number" && now > claims["exp"]) {
    const minutesAgo = Math.ceil((now - claims["exp"]) / 60);
    issues.push({
      claim: "exp",
      expected: `> ${now} (current time)`,
      actual: `${claims["exp"]} (expired ${minutesAgo} min ago)`,
      severity: "HIGH"
    });
  }
  if (typeof claims["nbf"] === "number" && now < claims["nbf"]) {
    const secondsAhead = claims["nbf"] - now;
    issues.push({
      claim: "nbf",
      expected: `<= ${now}`,
      actual: `${claims["nbf"]} (not valid for another ${secondsAhead}s)`,
      severity: "MEDIUM"
    });
  }
  if (!claims["iss"]) {
    issues.push({ claim: "iss", expected: "issuer URL", actual: "missing", severity: "HIGH" });
  } else if (expectedIssuer && claims["iss"] !== expectedIssuer) {
    issues.push({
      claim: "iss",
      expected: expectedIssuer,
      actual: String(claims["iss"]),
      severity: "CRITICAL"
    });
  }
  if (!claims["aud"]) {
    issues.push({ claim: "aud", expected: "audience value", actual: "missing", severity: "HIGH" });
  } else if (expectedAudience) {
    const audList = Array.isArray(claims["aud"]) ? claims["aud"] : [String(claims["aud"])];
    if (!audList.includes(expectedAudience)) {
      issues.push({
        claim: "aud",
        expected: expectedAudience,
        actual: audList.join(", "),
        severity: "CRITICAL"
      });
    }
  }
  if (!claims["sub"]) {
    issues.push({ claim: "sub", expected: "user identifier", actual: "missing", severity: "MEDIUM" });
  }
  return {
    success: true,
    data: {
      valid: issues.length === 0,
      issueCount: issues.length,
      issues: issues.map((i) => ({ ...i, expected: m.text(i.expected), actual: m.text(i.actual) })),
      checkedClaims: maskClaims({
        iss: claims["iss"] ?? null,
        sub: claims["sub"] ?? null,
        aud: claims["aud"] ?? null,
        exp: claims["exp"] ?? null,
        nbf: claims["nbf"] ?? null,
        iat: claims["iat"] ?? null
      }, m),
      artifact_id: resolved.artifact.id,
      ...resolved.pasted ? { privacyNote: PASTED_NOTE } : {}
    }
  };
}

// packages/core/dist/catalog/idps.js
var IDP_INFO = {
  entra: {
    idp: "entra",
    name: "Microsoft Entra ID",
    protocols: ["saml", "oidc"],
    hostSuffixes: ["login.microsoftonline.com", "login.microsoft.com", "login.windows.net", "sts.windows.net"],
    pathHints: [],
    codePattern: /\bAADSTS\d{5,9}\b/i,
    errorReferenceUrl: "https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes",
    logEvidence: "entra-sign-in-logs",
    fixtures: ["fixtures/entra/saml-response.xml", "fixtures/entra/saml-response-audience-mismatch.xml", "fixtures/entra/idp-metadata.xml", "fixtures/entra/sp-metadata.xml", "fixtures/entra/id-token.jwt"]
  },
  okta: {
    idp: "okta",
    name: "Okta",
    protocols: ["saml", "oidc"],
    hostSuffixes: [".okta.com", ".oktapreview.com", ".okta-emea.com"],
    pathHints: [],
    codePattern: /\bE0000\d{3}\b/,
    // every Okta API error code is E0000xxx; wider E+7-digit values look like employee IDs
    errorReferenceUrl: "https://developer.okta.com/docs/reference/error-codes/",
    logEvidence: "okta-system-log",
    fixtures: ["fixtures/okta/saml-response.xml", "fixtures/okta/saml-response-audience-mismatch.xml", "fixtures/okta/idp-metadata.xml", "fixtures/okta/sp-metadata.xml", "fixtures/okta/id-token.jwt"]
  },
  google: {
    idp: "google",
    name: "Google Workspace",
    protocols: ["saml", "oidc"],
    hostSuffixes: ["accounts.google.com"],
    pathHints: [],
    errorReferenceUrl: "https://support.google.com/a/answer/6301076",
    logEvidence: "google-audit-log",
    fixtures: ["fixtures/google/saml-response.xml", "fixtures/google/idp-metadata.xml", "fixtures/google/sp-metadata.xml", "fixtures/google/id-token.jwt"]
  },
  adfs: {
    idp: "adfs",
    name: "Active Directory Federation Services (AD FS)",
    protocols: ["saml", "oidc"],
    hostSuffixes: [],
    pathHints: ["/adfs/"],
    codePattern: /\bMSIS\d{4}\b/i,
    errorReferenceUrl: "https://learn.microsoft.com/en-us/windows-server/identity/ad-fs/troubleshooting/ad-fs-tshoot-overview",
    logEvidence: "adfs-event-log",
    fixtures: ["fixtures/adfs/saml-response.xml", "fixtures/adfs/idp-metadata.xml", "fixtures/adfs/sp-metadata.xml", "fixtures/adfs/id-token.jwt"]
  },
  ping: {
    idp: "ping",
    name: "Ping Identity (PingFederate / PingOne)",
    protocols: ["saml", "oidc"],
    hostSuffixes: [".pingone.com", ".pingone.eu", ".pingone.asia", ".pingone.ca"],
    pathHints: ["/idp/sso.saml2", "/as/authorization.oauth2"],
    errorReferenceUrl: "https://docs.pingidentity.com/pingfederate/12.3/administrators_reference_guide/pf_resolv_service_rel_errors.html",
    logEvidence: "ping-logs",
    fixtures: ["fixtures/ping/saml-response.xml", "fixtures/ping/idp-metadata.xml", "fixtures/ping/sp-metadata.xml", "fixtures/ping/id-token.jwt"]
  },
  saml: {
    idp: "saml",
    name: "SAML 2.0 (standard)",
    protocols: ["saml"],
    hostSuffixes: [],
    pathHints: [],
    errorReferenceUrl: "https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf",
    fixtures: []
  }
};

// packages/core/dist/catalog/evidence.js
var PRIVACY = "HAR files and SAML traces contain cookies, session tokens, SAML assertions and personal data. Give the file path to the tool rather than pasting the contents into chat, and never post it publicly.";
var FAILED_LOGIN_ID = "If the failed-login screen showed a correlation/request ID and timestamp, write them down and send them with the file; they let the log entry be matched to this attempt.";
var HAR_WHAT_TO_SEND = "The path to the saved .har file, plus the correlation/request ID and timestamp shown on the error screen (if any).";
var EVIDENCE = [
  {
    kind: "saml-tracer",
    title: "Capture a SAML trace with SAML-tracer",
    appliesTo: "SAML sign-in failures with any IdP, in Firefox or Chrome",
    whenToUse: "A SAML login fails and the error screen alone does not show what the IdP sent or what the app received (SAML request, SAML response, status, audience, signature).",
    steps: [
      "Install the SAML-tracer browser extension (Firefox add-on or Chrome extension) from the browser's official store listing.",
      "Open SAML-tracer BEFORE you start the login, so it records the whole flow.",
      "In the same browser window, reproduce the failed sign-in from the start (for example, click the app tile or the app's sign-in link).",
      "Stop at the error page. Leave the SAML-tracer window open.",
      "In SAML-tracer, find the SAML request and SAML response entries for the attempt.",
      "Use the add-on's export/save option to save the trace to a file.",
      FAILED_LOGIN_ID
    ],
    whatToSend: "The path to the exported SAML-tracer file, plus the correlation/request ID and timestamp from the error screen (if any).",
    privacyWarning: PRIVACY,
    sourceUrl: "https://addons.mozilla.org/en-US/firefox/addon/saml-tracer/",
    extraSourceUrls: [
      "https://support.okta.com/help/s/article/okta-saml?language=en_US",
      "https://support.okta.com/help/s/question/0D54z000080oYmPCAU/is-there-a-way-to-see-the-saml-response-payload-in-the-logs?language=en_US"
    ],
    verification: "vendor-docs",
    unconfirmed: "The official listing only describes SAML-tracer ('viewing SAML and WS-Federation messages sent through the browser during single sign-on and single logout'). The add-on's UI (how entries are shown, the export/save control and its label) is not documented on the pages read, so those steps are generic; 'open it before the action' comes only from an Okta support community answer."
  },
  {
    kind: "har-chrome",
    title: "Export a HAR file from Chrome",
    appliesTo: "Any SSO failure, using Google Chrome (also the default for other Chromium browsers)",
    whenToUse: "The failure happens in the browser and you need the full redirect chain, requests and responses (also the fallback when SAML-tracer cannot be installed).",
    steps: [
      "Open Chrome DevTools in the tab you will use for the login and select the Network panel.",
      "Tick the Preserve log checkbox so requests are kept across the redirects.",
      "Reproduce the failed sign-in from the start, in that same tab.",
      "Stay on the error page. In the action bar at the top of the Network panel, click Export HAR (sanitized)... and save the file.",
      "The sanitized export leaves out Cookie, Set-Cookie and Authorization headers. If the file does not contain the SAML request/response, capture a SAML-tracer trace instead.",
      FAILED_LOGIN_ID
    ],
    whatToSend: HAR_WHAT_TO_SEND,
    privacyWarning: PRIVACY,
    sourceUrl: "https://developer.chrome.com/docs/devtools/network/reference",
    verification: "vendor-docs",
    unconfirmed: "The page was not read for how to open DevTools, so that step carries no shortcut. Whether the sanitized export keeps form-post bodies (SAMLResponse) was not stated in the page."
  },
  {
    kind: "har-firefox",
    title: "Export a HAR file from Firefox",
    appliesTo: "Any SSO failure, using Mozilla Firefox",
    whenToUse: "The failure happens in Firefox and you need the full redirect chain, requests and responses.",
    steps: [
      "Open the Network Monitor in the tab you will use for the login: press Ctrl+Shift+E (Cmd+Opt+E on a Mac), or open Network from the Browser Tools submenu of Web Developer Tools.",
      "In the toolbar's menu of other actions, select Persist Logs so the log is not cleared on page load.",
      "Reproduce the failed sign-in from the start, in that same tab.",
      "Stay on the error page. Right-click any row in the request list and select Save All As HAR, then save the file.",
      FAILED_LOGIN_ID
    ],
    whatToSend: HAR_WHAT_TO_SEND,
    privacyWarning: PRIVACY,
    sourceUrl: "https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/index.html",
    extraSourceUrls: [
      "https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/toolbar/index.html",
      "https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/request_list/index.html"
    ],
    verification: "vendor-docs"
  },
  {
    kind: "har-edge",
    title: "Export a HAR file from Microsoft Edge",
    appliesTo: "Any SSO failure, using Microsoft Edge",
    whenToUse: "The failure happens in Edge and you need the full redirect chain, requests and responses.",
    steps: [
      "Open Microsoft Edge DevTools in the tab you will use for the login and select the Network tool.",
      "Select the Preserve log checkbox so requests are kept across the redirects.",
      "Reproduce the failed sign-in from the start, in that same tab.",
      "Stay on the error page. In the action bar at the top of the Network tool, click Export HAR (sanitized) and save the file.",
      "The sanitized export excludes Cookie, Set-Cookie and Authorization headers. If the file does not contain the SAML request/response, capture a SAML-tracer trace instead.",
      FAILED_LOGIN_ID
    ],
    whatToSend: HAR_WHAT_TO_SEND,
    privacyWarning: PRIVACY,
    sourceUrl: "https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/reference",
    verification: "vendor-docs",
    unconfirmed: "The page was not read for how to open DevTools, so that step carries no shortcut. Whether the sanitized export keeps form-post bodies (SAMLResponse) was not stated in the page."
  },
  {
    kind: "har-safari",
    title: "Export a HAR file from Safari",
    appliesTo: "Any SSO failure, using Safari on macOS",
    whenToUse: "The failure happens in Safari and you need the full redirect chain, requests and responses.",
    steps: [
      "Show the Develop menu: choose Safari > Preferences, click Advanced, and turn on Show Develop menu in menu bar (newer macOS versions label this Settings).",
      "Open Web Inspector from the Develop menu and select the Network tab.",
      "In the Network tab settings, uncheck Clear when page navigates so the log persists across redirects.",
      "Reproduce the failed sign-in from the start, in that same tab.",
      "In the Network tab, use the export option if your Safari version has one (Apple's Network tab page does not document HAR export); if you cannot find it, capture with SAML-tracer in Firefox or Chrome instead.",
      FAILED_LOGIN_ID
    ],
    whatToSend: HAR_WHAT_TO_SEND,
    privacyWarning: PRIVACY,
    sourceUrl: "https://support.apple.com/guide/safari-developer/network-tab-dev1f3525e58/mac",
    extraSourceUrls: ["https://support.apple.com/guide/safari-developer/develop-menu-dev39df999c1/mac"],
    verification: "vendor-docs",
    unconfirmed: "Apple's Network tab page confirms the 'Clear when page navigates' setting but does not document HAR export, so the export control and its label are not confirmed. The exact opening step for Web Inspector was not read."
  },
  {
    kind: "entra-sign-in-logs",
    title: "Find the failed sign-in in Microsoft Entra sign-in logs",
    appliesTo: "Microsoft Entra ID (SAML and OIDC sign-ins)",
    whenToUse: "The failed login shows an AADSTS code or a correlation ID, or the Entra side of the failure needs checking.",
    steps: [
      "Sign in to the Microsoft Entra admin center (https://entra.microsoft.com) as at least a Reports Reader.",
      "Go to Entra ID > Monitoring & health > Sign-in logs.",
      "Select the Add filters button, choose Request ID or Correlation ID, and paste the ID from the error screen; select Apply. If you have no ID, filter by User, Application and the date range around the failed attempt.",
      "Select the matching row to open the Activity Details panel and review its tabs (for example Basic info).",
      "Record the Request ID, Correlation ID, Date/Time, Status and the failure reason / error code shown in Activity Details.",
      "Use the timestamp and correlation ID from the failed-login screen to confirm you picked the right row (a single attempt can produce several rows with the same Correlation ID)."
    ],
    whatToSend: "The Request ID, Correlation ID, timestamp, status and error code from Activity Details (copy the values as text), or the path to an exported log file if you made one.",
    privacyWarning: "Sign-in logs contain user names, IP addresses and device details. Give a file path or copy only the fields requested; never post log exports publicly.",
    sourceUrl: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-customize-filter-logs",
    extraSourceUrls: ["https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/debug-saml-sso-issues"],
    verification: "vendor-docs",
    unconfirmed: "The page does not describe a download/export control for sign-in logs, so no export step is given."
  },
  {
    kind: "okta-system-log",
    title: "Find the failed sign-in in the Okta System Log",
    appliesTo: "Okta (SAML and OIDC sign-ins)",
    whenToUse: "The failed login involves Okta and you need the Okta-side event, outcome and reason for the attempt.",
    steps: [
      "Sign in to the Okta Admin Console and open the System Log (Reports > System Log; Okta's help breadcrumb shows Monitoring and reports > System Log).",
      "Set the time range with the From, To and Time Zone fields to cover the failed attempt (use the timestamp from the failed-login screen).",
      "Type the affected user's username or email into the search box and press Enter or select the search icon.",
      "To narrow further, select Advanced Filters, enter criteria (for example an event type), and select Apply Filter.",
      "Open the failing event row and review its details (outcome, reason, and the app involved).",
      "Match the event time to the timestamp from the failed-login screen; copy the event details as text."
    ],
    whatToSend: "The event type, outcome, reason, timestamp and app name from the matching System Log event (copy as text), or the path to an exported log file if you made one.",
    privacyWarning: "System Log events contain user names, IP addresses and device details. Give a file path or copy only the fields requested; never post log exports publicly.",
    sourceUrl: "https://help.okta.com/en-us/content/topics/reports/syslog-filters.htm",
    extraSourceUrls: ["https://help.okta.com/en-us/content/topics/reports/reports_syslog.htm"],
    verification: "vendor-docs",
    unconfirmed: "The System Log menu label differs between help pages (Reports > System Log vs. Monitoring and reports > System Log); the CSV download link was not present on the filters page that was read."
  },
  {
    kind: "adfs-event-log",
    title: "Collect AD FS event logs",
    appliesTo: "Active Directory Federation Services (AD FS) servers",
    whenToUse: "The failure involves AD FS: the user saw an AD FS error page or an Activity ID, or the token request failed.",
    steps: [
      "On the AD FS server, open Event Viewer, expand Applications and Services Log, expand AD FS, and select Admin (the Admin log is enabled by default).",
      "Find the events for the failed attempt. Failure events include 1201 (Application Token Failure) and 1203 (Fresh Credential Validation Error); filter or search using the Activity ID from the failed-login screen.",
      "Open each related event and note the Activity ID on the Details tab; the same Activity ID is logged on every event for that request, across servers including the proxy.",
      "If the Admin log is not detailed enough, enable the Tracelog: in Event Viewer right-click Applications and Services Log, select View > Show Analytic and Debug Logs, expand AD FS Tracing, right-click Debug and select Enable Log. Reproduce the failure, then disable the log (it can affect performance).",
      "To see more events per request, check the current level with Get-AdfsProperties and raise it with Set-AdfsProperties -AuditLevel Verbose; set it back to Basic afterwards.",
      "Save the relevant events (for example from Event Viewer) and note the timestamp and Activity ID from the failed-login screen."
    ],
    whatToSend: "The Activity ID, timestamps, event IDs and event text for the failing request (copy as text), or the path to an exported event log file.",
    privacyWarning: "AD FS events can include user names, claims and IP addresses; Tracelog and Verbose auditing log more. Give a file path rather than pasting, and never post logs publicly.",
    sourceUrl: "https://learn.microsoft.com/en-us/windows-server/identity/ad-fs/troubleshooting/ad-fs-tshoot-logging",
    verification: "vendor-docs",
    unconfirmed: "The page does not state how to export events from Event Viewer, so the final save step is generic."
  },
  {
    kind: "google-audit-log",
    title: "Find the failed sign-in in Google Workspace SAML log events",
    appliesTo: "Google Workspace as the IdP (SAML apps); OAuth log events for OAuth apps",
    whenToUse: "The failed login uses Google Workspace as the IdP and you need Google's recorded result and failure type.",
    steps: [
      "In the Google Admin console, go to Menu > Reporting > Audit and investigation > SAML log events (requires the Audit & Investigation administrator privilege).",
      "For Date, choose Before or After to set the date range (the last 7 days show by default).",
      "Select Add a filter, choose an attribute such as Actor or Application name, pick an operator and a value, and select Apply. Combine filters with AND or OR.",
      "Select Search. Open the matching event and note Event, Failure type, Response status, Initiated by and Application name.",
      "Entries usually appear within an hour of the attempt, so retry the search later if the event is missing.",
      "For OAuth-based apps, use Menu > Reporting > Audit and investigation > OAuth log events instead."
    ],
    whatToSend: "The event time, Application name, Failure type and Response status from the matching event (copy as text), or the path to an exported file.",
    privacyWarning: "Log events contain user email addresses and IP addresses. Give a file path or copy only the fields requested; never post log exports publicly.",
    sourceUrl: "https://support.google.com/a/answer/7007375?hl=en",
    extraSourceUrls: ["https://support.google.com/a/answer/6124308?hl=en"],
    verification: "vendor-docs",
    unconfirmed: "The support.google.com pages redirect to knowledge.workspace.google.com; the steps were read from the redirected copy of the same article."
  },
  {
    kind: "ping-logs",
    title: "Collect PingFederate and PingOne logs",
    appliesTo: "PingFederate (self-hosted) and PingOne (cloud)",
    whenToUse: "The failed login involves a Ping IdP and you need the Ping-side record of the attempt.",
    steps: [
      "PingFederate: find the log directory, by default <pf_install>/pingfederate/log (changed with the pf.log.dir property in <pf_install>/pingfederate/bin/run.properties).",
      "In that directory, open server.log (runtime and administrative server activity) and audit.log (security audit entries).",
      "Locate entries around the failed attempt's timestamp and copy those lines, or copy the log files for that time window.",
      "PingOne: in the admin console go to Monitoring > Audit.",
      "Enter the report parameters (Time Range, Filter Type, Selected Fields, Time Zone, and optionally a Secondary Filter Type) and click Run Report; one run covers up to 14 days.",
      "Click View in the Details column for the matching event, or click Export to download a CSV file."
    ],
    whatToSend: "The relevant server.log and audit.log lines (or file paths) for PingFederate, or the PingOne audit event details or exported CSV path, plus the timestamp from the failed-login screen.",
    privacyWarning: "Ping logs can contain user names, IP addresses and token details. Give a file path rather than pasting, and never post logs publicly.",
    sourceUrl: "https://docs.pingidentity.com/pingfederate/latest/administrators_reference_guide/pf_log_files.html",
    extraSourceUrls: ["https://docs.pingidentity.com/pingone/monitoring/p1_running_audit_report.html"],
    verification: "vendor-docs"
  }
];

// packages/core/dist/catalog/saml.js
var SOURCE = "https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf";
var NS2 = "urn:oasis:names:tc:SAML:2.0:status:";
var LOOKUP = "Open the IdP's sign-in or audit log for this attempt and read the vendor-specific error that accompanies this status URN; the URN alone does not identify the setting to change.";
var ROWS = [
  { name: "Success", title: "Success: the request succeeded", description: "The request succeeded. Additional information MAY be returned in the <StatusMessage> and/or <StatusDetail> elements.", cause: "The IdP reports the request succeeded, so the failure is not on the IdP side of this exchange.", fixSide: "sp", severity: "LOW", action: "Treat the IdP side as successful and investigate the service provider: check the SP's logs for why it rejected or could not use the response (for example signature, audience, or time checks)." },
  { name: "Requester", title: "Requester error", description: "The request could not be performed due to an error on the part of the requester.", cause: "The request sent by the service provider was wrong or not acceptable to the responder.", fixSide: "sp", severity: "HIGH", action: LOOKUP },
  { name: "Responder", title: "Responder error", description: "The request could not be performed due to an error on the part of the SAML responder or SAML authority.", cause: "The IdP (SAML responder) failed while processing the request.", fixSide: "idp", severity: "HIGH", action: LOOKUP },
  { name: "VersionMismatch", title: "Request version incorrect", description: "The SAML responder could not process the request because the version of the request message was incorrect.", cause: "The version of the request message was incorrect.", fixSide: "sp", severity: "HIGH", action: "Check the SAML version in the request the SP sent (it must be a version the IdP supports). " + LOOKUP },
  { name: "AuthnFailed", title: "Authentication failed", description: "The responding provider was unable to successfully authenticate the principal.", cause: "The responding provider could not authenticate the user.", fixSide: "idp", severity: "HIGH", action: LOOKUP },
  { name: "InvalidAttrNameOrValue", title: "Invalid attribute name or value", description: "Unexpected or invalid content was encountered within a <saml:Attribute> or <saml:AttributeValue> element.", cause: "A <saml:Attribute> or <saml:AttributeValue> element contained unexpected or invalid content.", fixSide: "idp-or-sp", severity: "MEDIUM", action: LOOKUP },
  { name: "InvalidNameIDPolicy", title: "Name identifier policy not supported", description: "The responding provider cannot or will not support the requested name identifier policy.", cause: "The SP requested a NameID policy the IdP cannot or will not support.", fixSide: "idp-or-sp", severity: "HIGH", action: "Compare the NameIDPolicy in the SP's AuthnRequest with the NameID format the IdP is configured to send. " + LOOKUP },
  { name: "NoAuthnContext", title: "Authentication context requirements cannot be met", description: "The specified authentication context requirements cannot be met by the responder.", cause: "The SP requested an authentication context the IdP cannot satisfy.", fixSide: "idp-or-sp", severity: "HIGH", action: "Compare the RequestedAuthnContext in the SP's AuthnRequest with the authentication methods the IdP offers. " + LOOKUP },
  { name: "NoAvailableIDP", title: "No available identity provider", description: "Used by an intermediary to indicate that none of the supported identity provider <Loc> elements in an <IDPList> can be resolved or that none of the supported identity providers are available.", cause: "An intermediary could not resolve or reach any identity provider in the <IDPList>.", fixSide: "idp-or-sp", severity: "HIGH", action: LOOKUP },
  { name: "NoPassive", title: "Passive authentication not possible", description: "Indicates the responding provider cannot authenticate the principal passively, as has been requested.", cause: "The SP asked for passive authentication (no user interaction) and the IdP cannot authenticate the user that way.", fixSide: "sp", severity: "MEDIUM", action: LOOKUP },
  { name: "NoSupportedIDP", title: "No supported identity provider", description: "Used by an intermediary to indicate that none of the identity providers in an <IDPList> are supported by the intermediary.", cause: "None of the identity providers in the <IDPList> are supported by the intermediary.", fixSide: "idp-or-sp", severity: "HIGH", action: LOOKUP },
  { name: "PartialLogout", title: "Partial logout", description: "Used by a session authority to indicate to a session participant that it was not able to propagate logout to all other session participants.", cause: "The session authority could not propagate logout to all other session participants.", fixSide: "idp-or-sp", severity: "LOW", action: LOOKUP },
  { name: "ProxyCountExceeded", title: "Proxy count exceeded", description: "Indicates that a responding provider cannot authenticate the principal directly and is not permitted to proxy the request further.", cause: "The responder cannot authenticate the user directly and is not permitted to proxy the request further.", fixSide: "idp-or-sp", severity: "HIGH", action: LOOKUP },
  { name: "RequestDenied", title: "Request denied", description: "The SAML responder or SAML authority is able to process the request but has chosen not to respond. This status code MAY be used when there is concern about the security context of the request message or the sequence of request messages received from a particular requester.", cause: "The responder could process the request but chose not to respond, for example over concern about the request's security context or message sequence.", fixSide: "idp", severity: "HIGH", action: LOOKUP },
  { name: "RequestUnsupported", title: "Request not supported", description: "The SAML responder or SAML authority does not support the request.", cause: "The responder does not support this kind of request.", fixSide: "idp-or-sp", severity: "HIGH", action: LOOKUP },
  { name: "RequestVersionDeprecated", title: "Request version deprecated", description: "The SAML responder cannot process any requests with the protocol version specified in the request.", cause: "The responder no longer processes any requests with the protocol version given in the request.", fixSide: "sp", severity: "HIGH", action: LOOKUP },
  { name: "RequestVersionTooHigh", title: "Request version too high", description: "The SAML responder cannot process the request because the protocol version specified in the request message is a major upgrade from the highest protocol version supported by the responder.", cause: "The request's protocol version is a major upgrade from the highest version the responder supports.", fixSide: "sp", severity: "HIGH", action: LOOKUP },
  { name: "RequestVersionTooLow", title: "Request version too low", description: "The SAML responder cannot process the request because the protocol version specified in the request message is too low.", cause: "The request's protocol version is too low for the responder.", fixSide: "sp", severity: "HIGH", action: LOOKUP },
  { name: "ResourceNotRecognized", title: "Resource not recognized", description: "The resource value provided in the request message is invalid or unrecognized.", cause: "The resource value in the request message is invalid or unrecognized.", fixSide: "sp", severity: "MEDIUM", action: LOOKUP },
  { name: "TooManyResponses", title: "Too many responses", description: "The response message would contain more elements than the SAML responder is able to return.", cause: "The response would contain more elements than the responder can return.", fixSide: "sp", severity: "MEDIUM", action: LOOKUP },
  { name: "UnknownAttrProfile", title: "Unknown attribute profile", description: "An entity that has no knowledge of a particular attribute profile has been presented with an attribute drawn from that profile.", cause: "An entity was presented with an attribute from an attribute profile it does not know.", fixSide: "idp-or-sp", severity: "MEDIUM", action: LOOKUP },
  { name: "UnknownPrincipal", title: "Unknown principal", description: "The responding provider does not recognize the principal specified or implied by the request.", cause: "The IdP does not recognize the user specified or implied by the request.", fixSide: "idp", severity: "HIGH", action: LOOKUP },
  { name: "UnsupportedBinding", title: "Unsupported binding", description: "The SAML responder cannot properly fulfill the request using the protocol binding specified in the request.", cause: "The protocol binding specified in the request cannot be used by the responder to fulfil it.", fixSide: "sp", severity: "HIGH", action: LOOKUP }
];
function stepSide(f) {
  return f === "idp-or-sp" ? "idp" : f;
}
var SAML_ENTRIES = ROWS.map((r) => ({
  code: NS2 + r.name,
  codeKind: "status-urn",
  idp: "saml",
  protocol: "saml",
  title: r.title,
  description: r.description,
  messagePatterns: [],
  causes: [r.cause],
  fixSide: r.fixSide,
  severity: r.severity,
  fixSteps: [{ side: stepSide(r.fixSide), action: r.action, pathConfirmed: true }],
  solvableFromScreenshot: false,
  // Empty on purpose: triage then falls back to IdP-aware evidenceFor (the IdP's own log first
  // when the IdP is known), which beats a fixed list for an IdP-neutral status URN.
  evidenceIfUnsolved: [],
  sourceUrl: SOURCE,
  verification: "vendor-docs"
}));

// packages/core/dist/catalog/entra.js
var REF = "https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes";
var TS = "https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/app-integration/";
var LOGS = ["entra-sign-in-logs", "saml-tracer"];
var LOGS_ONLY = ["entra-sign-in-logs"];
function entry(s) {
  return {
    ...s,
    idp: "entra",
    codeKind: "vendor-code",
    verification: "vendor-docs",
    evidenceIfUnsolved: s.evidenceIfUnsolved ?? []
  };
}
var step = (side, action, extra = {}) => ({
  side,
  action,
  pathConfirmed: true,
  ...extra
});
var ENTRA_ENTRIES = [
  entry({
    code: "AADSTS50105",
    protocol: "both",
    title: "User is not assigned to a role for the application",
    description: "The enterprise application has Assignment required? set to Yes and the signing-in user has no assignment (direct, or through a group they are a direct member of).",
    messagePatterns: ["is not assigned to a role for the application"],
    causes: [
      "Assignment required? is Yes on the enterprise application and the user has no app role assignment.",
      "The user is only a nested member of the assigned group (the article advises not relying on nested group membership)."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      step("idp", "Open the enterprise application and review whether Assignment required? is Yes (Properties).", {
        menuPath: "Microsoft Entra ID > Enterprise apps > All applications > (the app) > Properties",
        pathConfirmed: true
      }),
      step("idp", "To keep assignment required, assign the user (or a group they are a direct member of); pick an app role, or Default Access if the app exposes no named role.", {
        menuPath: "Microsoft Entra ID > Enterprise apps > All applications > (the app) > Users and groups > Add user/group",
        pathConfirmed: true
      }),
      step("idp", "Alternative, only if policy allows every otherwise-authorized tenant user: set Assignment required? to No and Save.", {
        menuPath: "Microsoft Entra ID > Enterprise apps > All applications > (the app) > Properties",
        pathConfirmed: true
      })
    ],
    solvableFromScreenshot: true,
    sourceUrl: TS + "error-code-aadsts50105-user-not-assigned-role",
    unconfirmed: "The article says the assignment requirement does not apply to Global Administrators, so verify with the affected user, not an admin."
  }),
  entry({
    code: "AADSTS700016",
    protocol: "both",
    title: "Application not found in the directory/tenant",
    description: "UnauthorizedClient_DoesNotMatchRequest: the application identifier sent in the request was not found in the tenant being signed in to.",
    messagePatterns: ["wasn't found in the directory/tenant"],
    causes: [
      "The application has not been installed by an administrator of the tenant or consented to by any user in the tenant.",
      "The application identifier value is misconfigured.",
      "The authentication request was sent to the wrong tenant."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      step("sp", "Check that the application (client) ID or identifier the app sends is the one registered, and that the request targets the intended tenant."),
      step("idp", "If the app should be present, have an administrator of the target tenant install it or consent to it.")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS,
    sourceUrl: REF,
    unconfirmed: "The reference page gives no admin-console path for this code, so none is stated in the fix steps."
  }),
  entry({
    code: "AADSTS50011",
    protocol: "both",
    title: "Reply URL does not match the reply URLs configured for the application",
    description: "InvalidReplyTo: for SAML, the AssertionConsumerServiceURL in the SAML request does not match the Reply URL value or pattern configured in Entra ID.",
    messagePatterns: ["reply url does not match the reply urls configured", "reply address is missing, misconfigured"],
    causes: [
      "The AssertionConsumerServiceURL in the SAML request (the URL shown in the error) differs from the configured Reply URL.",
      "The reply address is missing from the Entra application."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      step("idp", "Update the Reply URL in Entra ID so it matches the AssertionConsumerServiceURL sent by the app (the reply URL is also called Redirect URI; take the value from the application vendor).", {
        menuPath: "Entra ID > Enterprise apps > (the app) > Single sign-on > Basic SAML Configuration",
        pathConfirmed: false,
        note: "The 50011 article says to update the 'Reply URL textbox' without naming the page. Basic SAML Configuration is named on the AADSTS70001 article, not confirmed for Reply URL."
      })
    ],
    solvableFromScreenshot: true,
    sourceUrl: TS + "error-code-aadsts50011-reply-url-mismatch",
    unconfirmed: "The article covers SAML SSO only. For OIDC, the redirect URI location in the app registration is not confirmed from the cited page."
  }),
  entry({
    code: "AADSTS75011",
    protocol: "saml",
    title: "Authentication method does not match requested AuthnContextClassRef",
    description: "The SAML request contains RequestedAuthnContext, but the user had already authenticated by a different method (for example Windows integrated auth, or MFA passed through from a federated IdP).",
    messagePatterns: ["doesn't match requested authentication method", "does not match requested authentication method"],
    causes: [
      "The app requests a specific AuthnContext and the earlier authentication used a different method; Entra does not perform a fresh authentication."
    ],
    fixSide: "sp",
    severity: "MEDIUM",
    fixSteps: [
      step("sp", "Ask the application to remove RequestedAuthnContext (it is an optional value) if possible."),
      step("sp", 'Or have the app send forceAuthn="true" in the SAML request so a fresh authentication is performed and the AuthnContext is honoured.')
    ],
    solvableFromScreenshot: true,
    sourceUrl: TS + "error-code-aadsts75011-auth-method-mismatch"
  }),
  entry({
    code: "AADSTS50020",
    protocol: "both",
    title: "User account from identity provider does not exist in tenant",
    description: "The signed-in account is not a member or guest of the tenant that owns the application. The troubleshooting article lists eight possible causes.",
    messagePatterns: ["does not exist in tenant", "cannot access the application"],
    causes: [
      "A personal Microsoft account was used to sign in to the Microsoft Entra admin center (it connects to the Microsoft Services tenant, which has no linked directory; expected behaviour).",
      "Guest user was not invited to the tenant.",
      "Signed in to the wrong tenant or with the wrong account (existing session).",
      "App registration is single-tenant, or the app uses the wrong endpoint (tenant-specific vs organizations/common/consumers).",
      "The app requires user assignment and the user is not assigned.",
      "ROPC flow used for personal accounts.",
      "A deleted guest name was re-created by the home tenant administrator."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      step("user", "Sign out, then sign in again in a private browser session or different browser with the intended account."),
      step("idp", "If the person should have access, invite them as a guest (B2B); if the app requires assignment, check Assignment required in the enterprise application's Properties and assign the user.", {
        menuPath: "Enterprise applications > (the app) > Properties",
        note: "The article gives this path in Azure portal wording ('search for and select Enterprise applications'); the newer Entra admin center wording is not stated there.",
        pathConfirmed: false
      }),
      step("sp", "For a multitenant app, make the sign-in authority match the app's supported account type (organizations, common or consumers) instead of a single tenant."),
      step("idp", "If a deleted guest name was re-created in the home tenant, reset the redemption status of the guest user account in the resource tenant instead of deleting and re-creating it."),
      step("user", "If you meant to administer a directory with a personal Microsoft account, create an Azure account, which generates a new tenant (the article's solution for that cause).")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS_ONLY,
    sourceUrl: TS + "error-code-aadsts50020-user-account-identity-provider-does-not-exist",
    unconfirmed: "Eight causes; the code alone does not pick one. The user, identity provider and tenant values in the error message decide which applies."
  }),
  entry({
    code: "AADSTS53003",
    protocol: "both",
    title: "Blocked by Conditional Access",
    description: "BlockedByConditionalAccess: access has been blocked by Conditional Access policies; the access policy does not allow token issuance.",
    messagePatterns: ["blocked by conditional access", "access policy does not allow token issuance"],
    causes: ["A Conditional Access policy that applied to the sign-in denied token issuance."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      step("idp", "Identify the Conditional Access policy that applied to the request and, if the block is unexpected, review it or contact the administrator who owns it (the page points to the Entra 'troubleshoot sign-in with Conditional Access' article).")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS_ONLY,
    sourceUrl: REF,
    unconfirmed: "The reference page names no console path for finding the policy; none is given in the fix step."
  }),
  entry({
    code: "AADSTS50076",
    protocol: "both",
    title: "Multifactor authentication required",
    description: "UserStrongAuthClientAuthNRequired: due to an admin configuration change such as a Conditional Access policy, per-user enforcement, or a new location, the user must use MFA.",
    messagePatterns: ["must use multi-factor authentication", "must use multifactor authentication"],
    causes: [
      "A Conditional Access policy or per-user enforcement requires MFA.",
      "The user signed in from a new location."
    ],
    fixSide: "user",
    severity: "MEDIUM",
    fixSteps: [
      step("user", "Complete the MFA prompt. The application must retry with a new authorize request for the resource.")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS_ONLY,
    sourceUrl: REF
  }),
  entry({
    code: "AADSTS50126",
    protocol: "both",
    title: "Invalid username or password",
    description: "InvalidUserNameOrPassword: error validating credentials. Microsoft notes some of these appear in logs from users making mistakes.",
    messagePatterns: ["invalid username or password"],
    causes: ["The user did not enter the right credentials."],
    fixSide: "user",
    severity: "LOW",
    fixSteps: [step("user", "Re-enter the correct username and password; if forgotten, reset the password.")],
    solvableFromScreenshot: true,
    sourceUrl: REF,
    unconfirmed: "Federated (for example ADFS) sign-in cases that may also surface this code are not covered on the cited page."
  }),
  entry({
    code: "AADSTS65001",
    protocol: "oidc",
    title: "User or administrator has not consented to the application",
    description: "DelegationDoesNotExist: the user or administrator hasn't consented to use the application. An interactive authorization request is needed.",
    messagePatterns: ["hasn't consented to use the application", "has not consented to use the application"],
    causes: ["No user or admin consent exists for the requested permissions."],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [
      step("sp", "Send an interactive authorization request for this user and resource so a consent prompt is shown."),
      step("idp", "If users cannot consent themselves, an administrator grants consent for the application.")
    ],
    solvableFromScreenshot: true,
    sourceUrl: REF,
    unconfirmed: "The reference page gives no admin-console path for granting consent for this code; none is given."
  }),
  entry({
    code: "AADSTS7000215",
    protocol: "oidc",
    title: "Invalid client secret provided",
    description: "Developer error: the app is attempting to sign in without the necessary or correct authentication parameters.",
    messagePatterns: ["invalid client secret"],
    causes: ["The client secret sent by the app is wrong or missing."],
    fixSide: "sp",
    severity: "HIGH",
    fixSteps: [step("sp", "Update the application to send the correct client secret value for the app registration.")],
    solvableFromScreenshot: true,
    sourceUrl: REF,
    unconfirmed: "The page does not say why the secret is wrong (wrong value, expired, ID instead of value); see AADSTS7000222 for an expired secret."
  }),
  entry({
    code: "AADSTS50034",
    protocol: "both",
    title: "User account not found in the directory",
    description: "UserAccountNotFound: the account must be added to the directory. The user mistyped their username, isn't in the tenant, or the app chose the wrong tenant.",
    messagePatterns: ["account must be added to the directory"],
    causes: [
      "The user mistyped their username.",
      "The user is not in the tenant.",
      "The application chose the wrong tenant to sign in to."
    ],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [
      step("user", "Check the username for typos."),
      step("idp", "If the user should be able to sign in, add them to the tenant as a guest (B2B).")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS_ONLY,
    sourceUrl: REF
  }),
  entry({
    code: "AADSTS50057",
    protocol: "both",
    title: "User account is disabled",
    description: "UserDisabled: the user object in Active Directory backing this account has been disabled. An admin can re-enable it.",
    messagePatterns: ["user account is disabled"],
    causes: ["The account is disabled."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [step("idp", "Re-enable the account (the page cites the Enable-ADAccount PowerShell command for the AD-backed object).")],
    solvableFromScreenshot: true,
    sourceUrl: REF,
    unconfirmed: "The page gives no Entra admin center path for re-enabling a cloud-only user."
  }),
  entry({
    code: "AADSTS90072",
    protocol: "both",
    title: "External account does not exist in tenant (pass-through MFA error)",
    description: "PassThroughUserMfaError: the external account the user signs in with doesn't exist in the tenant they signed into, so they cannot satisfy its MFA. It can also occur when synced users have an ImmutableID (sourceAnchor) mismatch between Active Directory and Entra ID.",
    messagePatterns: ["does not exist on the tenant", "doesn't exist on the tenant"],
    causes: [
      "The external account does not exist in the tenant they signed into.",
      "Synced users have an ImmutableID (sourceAnchor) mismatch between Active Directory and Entra ID."
    ],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [
      step("idp", "Add the account to the tenant as an external user first."),
      step("user", "Sign out and sign in with a different Microsoft Entra user account.")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS_ONLY,
    sourceUrl: REF
  }),
  entry({
    code: "AADSTS750054",
    protocol: "saml",
    title: "SAMLRequest or SAMLResponse not present in the query string",
    description: "SAMLRequest or SAMLResponse must be present as query string parameters in the HTTP request for SAML Redirect binding.",
    messagePatterns: ["samlrequest or samlresponse must be present"],
    causes: [
      "The application is not using HTTP Redirect binding when sending the SAML request.",
      "SSO is not enabled on the app side, or the app supports only IdP-initiated SSO and the configured sign-on URL bounces back.",
      "The sign-on URL is configured incorrectly."
    ],
    fixSide: "sp",
    severity: "MEDIUM",
    fixSteps: [
      step("sp", "Make the application send the SAML request in the query string using HTTP Redirect binding."),
      step("sp", "Ensure single sign-on is enabled in the application and that it supports SP-initiated SSO; verify the sign-on URL."),
      step("idp", "Use Test this application to get resolution guidance for the error.", {
        menuPath: "Enterprise Applications > (the app) > Single sign-on > Test this application",
        pathConfirmed: true
      })
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS,
    sourceUrl: TS + "error-code-aadsts750054-saml-request-not-present"
  }),
  entry({
    code: "AADSTS50107",
    protocol: "both",
    title: "Requested federation realm object does not exist",
    description: "The login request was malformed and couldn't be matched with an existing authentication endpoint or instance (application error).",
    messagePatterns: ["requested federation realm object"],
    causes: ["The login request was malformed and could not be matched to an existing authentication endpoint or instance."],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [step("sp", "Inspect the login request the application sends and check the endpoint or realm it targets.")],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS,
    sourceUrl: REF,
    unconfirmed: "The reference page gives only the description; no fix or menu path is stated. The fix step is diagnostic only."
  }),
  entry({
    code: "AADSTS50008",
    protocol: "saml",
    title: "SAML assertion missing or misconfigured in the token",
    description: "InvalidSamlToken: SAML assertion is missing or misconfigured in the token. Contact your federation provider.",
    messagePatterns: ["saml assertion is missing or misconfigured"],
    causes: ["The SAML assertion in the token is missing or misconfigured."],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [step("idp", "Contact the federation provider that issued the assertion and have it check the assertion contents.")],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS,
    sourceUrl: REF,
    unconfirmed: "The reference page gives no detail on what is misconfigured."
  }),
  entry({
    code: "AADSTS90094",
    protocol: "oidc",
    title: "Administrator consent required",
    description: "AdminConsentRequired: administrator consent is required.",
    messagePatterns: ["administrator consent is required", "admin consent is required"],
    causes: ["The requested permissions need an administrator to consent."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [step("idp", "Have an administrator of the tenant grant consent for the application.")],
    solvableFromScreenshot: true,
    sourceUrl: REF,
    unconfirmed: "The reference page gives no console path for granting admin consent; none is given."
  }),
  entry({
    code: "AADSTS50053",
    protocol: "both",
    title: "Account locked or sign-in from a malicious IP address",
    description: "Either IdsLocked (too many incorrect sign-in attempts) or the sign-in was blocked because it came from an IP address with malicious activity.",
    messagePatterns: ["account is locked because the user tried to sign in too many times"],
    causes: [
      "The account is locked after repeated sign-in attempts with an incorrect user ID or password.",
      "The sign-in came from an IP address with malicious activity."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      step("idp", "Determine which reason applies: as at least a Cloud Application Administrator, find the failed sign-in with Sign-in error code 50053 and read Failure reason.", {
        menuPath: "Monitoring & health > Sign-in logs",
        pathConfirmed: true
      }),
      step("idp", "If the account is locked, remediate risk and unblock the user (the page points to the Entra 'Remediate risks and unblock users' article).")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS_ONLY,
    sourceUrl: REF
  }),
  entry({
    code: "AADSTS50055",
    protocol: "both",
    title: "Password is expired",
    description: "InvalidPasswordExpiredPassword: the password is expired and the login or session was ended. The user is offered a reset or can ask an admin to reset it.",
    messagePatterns: ["password is expired"],
    causes: ["The user's password has expired."],
    fixSide: "user",
    severity: "LOW",
    fixSteps: [step("user", "Reset the password when offered, or ask an admin to reset it.")],
    solvableFromScreenshot: true,
    sourceUrl: REF
  }),
  entry({
    code: "AADSTS70001",
    protocol: "saml",
    title: "Application identifier not found in the directory (SAML Issuer mismatch)",
    description: "For SAML SSO, the Issuer sent in the SAML request does not match the Identifier configured for the application in Entra ID. The reference page lists the code more generally as UnauthorizedClient (application is disabled).",
    messagePatterns: [],
    causes: [
      "The Issuer attribute in the SAML request differs from the configured Identifier (a trailing slash must match too).",
      "Per the reference page, the application is disabled."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      step("idp", "Make the Identifier in the Basic SAML configuration section match the Issuer shown in the error, including any trailing slash."),
      step("idp", "Use Test this application, paste the error under Resolving Errors, and Get resolution guidance to see the Issuer versus Identifier difference.", {
        menuPath: "Enterprise Applications > (the app) > Single sign-on > Test this application",
        pathConfirmed: true
      })
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS,
    sourceUrl: TS + "error-code-aadsts70001-app-not-found-in-directory",
    unconfirmed: "The reference page describes 70001 as 'application is disabled'; the troubleshooting article treats it as an Issuer/Identifier mismatch. Verify which applies. No messagePatterns on purpose: the article's title wording ('was not found in the directory') also appears for other codes such as AADSTS700016, so code-less text must not rank this entry."
  }),
  entry({
    code: "AADSTS50003",
    protocol: "saml",
    title: "No signing key or certificate configured",
    description: "MissingSigningKey: sign-in failed because of a missing signing key or certificate.",
    messagePatterns: ["no signing key configured", "missing signing key"],
    causes: ["The application object is corrupted and Entra ID does not recognise the certificate configured for the application."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      step("idp", "On the SAML-based SSO configuration screen, select Create new certificate under SAML signing Certificate, set the expiration date and Save."),
      step("idp", "Check Make new certificate active, Save, and accept to activate the rollover certificate."),
      step("idp", "Under SAML Signing Certificate, remove the Unused certificate.")
    ],
    solvableFromScreenshot: true,
    sourceUrl: TS + "error-code-aadsts50003-cert-or-key-not-configured"
  }),
  entry({
    code: "AADSTS75005",
    protocol: "saml",
    title: "Request is not a valid SAML 2.0 protocol message",
    description: "Saml2MessageInvalid: Entra ID doesn't support the SAML request sent by the app for SSO.",
    messagePatterns: ["isn't a valid saml2 protocol message", "not a valid saml2 protocol message"],
    causes: ["Required fields are missing in the SAML request.", "The SAML request encoding method is unsupported."],
    fixSide: "sp",
    severity: "MEDIUM",
    fixSteps: [
      step("sp", "Capture the SAML request and send it with the Entra SAML protocol requirements to the application vendor, who should validate it against the Entra SAML implementation.")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["saml-tracer"],
    sourceUrl: TS + "error-code-aadsts75005-not-a-valid-saml-request"
  }),
  entry({
    code: "AADSTS50173",
    protocol: "oidc",
    title: "Provided grant has expired because it was revoked",
    description: "The refresh token used was revoked: the user changed or reset their password, the token expired, or an administrator revoked it.",
    messagePatterns: ["the provided grant has expired due to it being revoked"],
    causes: ["Password change or reset.", "Refresh token expired.", "Administrator revoked the refresh token."],
    fixSide: "user",
    severity: "LOW",
    fixSteps: [
      step("user", "Sign out and sign back in to the application, or use its re-authenticate option, to obtain a fresh token."),
      step("sp", "Application developers should handle the error and make the user reauthenticate (MSAL error handling guidance).")
    ],
    solvableFromScreenshot: true,
    sourceUrl: TS + "error-code-aadsts50173-grant-expired-revoked"
  }),
  entry({
    code: "AADSTS50079",
    protocol: "both",
    title: "User must register for multifactor authentication",
    description: "UserStrongAuthEnrollmentRequired: due to a configuration change (for example Conditional Access), the user must use MFA. A managed user must register security info; a federated user needs the multifactor claim from the federated IdP.",
    messagePatterns: ["strongauthenrollmentrequired"],
    causes: [
      "A managed user has not registered security info for MFA.",
      "A federated user's IdP did not send the multifactor claim."
    ],
    fixSide: "user",
    severity: "MEDIUM",
    fixSteps: [
      step("user", "A managed user registers security info to complete MFA."),
      step("idp", "For a federated user, configure the federated identity provider so it supplies the multifactor claim.")
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: LOGS_ONLY,
    sourceUrl: REF,
    unconfirmed: "The reference page gives no console path for the federated MFA claim setting."
  }),
  entry({
    code: "AADSTS53000",
    protocol: "both",
    title: "Device not compliant",
    description: "DeviceNotCompliant: a Conditional Access policy requires a compliant device and the device isn't compliant.",
    messagePatterns: ["device isn't compliant", "device is not compliant"],
    causes: ["The device is not compliant (not enrolled with an approved MDM provider such as Intune)."],
    fixSide: "user",
    severity: "MEDIUM",
    fixSteps: [step("user", "Enroll the device with an approved MDM provider like Intune.")],
    solvableFromScreenshot: true,
    sourceUrl: REF
  }),
  entry({
    code: "AADSTS700054",
    protocol: "oidc",
    title: "response_type 'id_token' not enabled for the application",
    description: "The application requested an ID token from the authorization endpoint but ID token implicit grant is not enabled.",
    messagePatterns: ["response_type 'id_token' isn't enabled", "response_type 'id_token' is not enabled"],
    causes: ["ID tokens under Implicit grant and hybrid flows is not selected for the app registration."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [
      step("idp", "As at least a Cloud Application Administrator, select the application, open Authentication, and under Implicit grant and hybrid flows make sure ID tokens is selected.", {
        menuPath: "Entra ID > App registrations > (the app) > Authentication",
        pathConfirmed: true
      })
    ],
    solvableFromScreenshot: true,
    sourceUrl: REF
  }),
  entry({
    code: "AADSTS7000222",
    protocol: "oidc",
    title: "Client secret keys are expired",
    description: "InvalidClientSecretExpiredKeysProvided: the provided client secret keys are expired.",
    messagePatterns: ["provided client secret keys are expired"],
    causes: ["The client secret in use has expired."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [step("idp", "Create new keys for the app (or consider certificate credentials), then update the application with the new secret.")],
    solvableFromScreenshot: true,
    sourceUrl: REF,
    unconfirmed: "The reference page gives no console path for creating a new secret."
  }),
  entry({
    code: "AADSTS501241",
    protocol: "saml",
    title: "Mandatory input missing from claims transformation (NameID source)",
    description: "Entra ID failed to get the source attribute for the NameID claim while building the SAML response; NameID is mandatory in a SAML response.",
    messagePatterns: ["mandatory input", "missing from transformation id"],
    causes: ["The NameID (Unique User Identifier) claim has no source attribute available for this user."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      step("idp", "Add claim rules: as at least a Cloud Application Administrator, select the application, open Single Sign-On, and in User Attributes & Claims set the Unique User Identifier (Name ID).", {
        menuPath: "Entra ID > Enterprise apps > (the app) > Single Sign-On > User Attributes & Claims",
        pathConfirmed: true
      })
    ],
    solvableFromScreenshot: true,
    sourceUrl: REF
  })
];

// packages/core/dist/catalog/okta.js
var ERR = "https://developer.okta.com/docs/reference/error-codes/";
var S = "https://support.okta.com/help/s/article/";
var REDIRECT_URI = `${S}400-Bad-Request-The-redirect-uri-parameter-must-be-a-Login-redirect-URI-in-the-client-app-settings?language=en_US`;
var LOGOUT_URI = `${S}okta-400-bad-request-error-occurs-due-to-unregistered-logout-redirect-uri?language=en_US`;
var UNABLE = `${S}unable-to-sign-in-error-displays-when-signing-in-to-okta?language=en_US`;
var APP_403 = `${S}App-Sign-on-Error-403-User-attempted-unauthorized-access-to-app`;
var REDIRECTED = `${S}Why-am-I-redirected-back-to-my-app-instead-of-being-shown-the-OktaHosted-Error-Pages-when-my-OpenID-Connect-app-returns-an-error?language=en_US`;
var POLICY = `${S}policy-evaluation-failed-for-this-request-when-logging-into-openid-connect-app-via-a-custom-authorization-server?language=en_US`;
var DASHBOARD = `${S}Unable-to-access-Okta-Dashboard-You-are-not-allowed-to-access-this-app-To-request-access-contact-an-admin?language=en_US`;
var INVALID_CLIENT = `${S}error-invalid-client-client-authentication-failed-when-calling-the-token-endpoint?language=en_US`;
var INVALID_GRANT = `${S}invalid-grant-error-when-accessing-token-endpoint?language=en_US`;
var PKCE = `${S}Browser-requests-to-the-token-endpoint-must-use-Proof-Key-for-Code-Exchange?language=en_US`;
var CLIENT_ID = `${S}error-400-bad-request-a-client-id-must-be-provided-in-the-request?language=en_US`;
var ASSERTION = `${S}error-client-assertion-expired-token?language=en_US`;
var NONSUCCESS = `${S}400-bad-request-error-code-general-nonsuccess-received-when-attempting-login-with-saml-idp?language=en_US`;
var LOCKED = `${S}Max-sign-in-attempts-exceeded?language=en_US`;
var OKTA_ENTRIES = [
  {
    code: "E0000004",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "Authentication failed (HTTP 401)",
    description: 'Okta API error E0000004, summary "Authentication failed" (401 Unauthorized).',
    messagePatterns: ["authentication failed"],
    causes: ["The credentials or token used for the call were not accepted. The error page gives no finer cause, so the System Log is needed."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [{ side: "idp", action: "Open the failed event in the System Log, expand it and read the Reason field to find the actual cause.", menuPath: "Reports > System Log", pathConfirmed: true, sourceUrl: UNABLE }],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["okta-system-log", "har-chrome"],
    sourceUrl: ERR,
    verification: "vendor-docs",
    unconfirmed: "The error-code page states only the summary; the cause list is generic and the fix step comes from a different support article about sign-in failures."
  },
  {
    code: "E0000006",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "No permission for the requested action (HTTP 403)",
    description: 'Okta API error E0000006, "You do not have permission to perform the requested action" (403 Forbidden).',
    messagePatterns: ["you do not have permission to perform the requested action"],
    causes: ["The caller (admin, API token or service app) lacks the role or scope needed for this action."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [{ side: "idp", action: "Check the System Log event for the denied call and grant the calling admin, API token owner or service app the permission the action needs.", pathConfirmed: true }],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: ERR,
    verification: "vendor-docs",
    unconfirmed: "The docs give the summary only; which role to grant depends on the call and is not stated."
  },
  {
    code: "E0000011",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "Invalid token provided (HTTP 401)",
    description: 'Okta API error E0000011, "Invalid token provided" (401 Unauthorized).',
    messagePatterns: ["invalid token provided"],
    causes: ["The API token or access token sent with the request is not valid (for example expired, revoked, mistyped or from another org)."],
    fixSide: "sp",
    severity: "MEDIUM",
    fixSteps: [{ side: "sp", action: "Send a valid, current token for the same Okta org in the Authorization header; issue a new token if it expired or was revoked.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log", "har-chrome"],
    sourceUrl: ERR,
    verification: "vendor-docs",
    unconfirmed: "Docs state the summary only; the listed causes are the usual meanings of an invalid token, not enumerated on the page."
  },
  {
    code: "E0000047",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "API rate limit exceeded (HTTP 429)",
    description: "Okta API error E0000047: the API call exceeded the rate limit (429 Too Many Requests).",
    messagePatterns: ["api call exceeded rate limit"],
    causes: ["The client sent more requests than the org's rate limit allows."],
    fixSide: "sp",
    severity: "LOW",
    fixSteps: [{ side: "sp", action: "Slow the client down and retry after the limit window resets.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: ERR,
    verification: "vendor-docs",
    unconfirmed: "The error-code page gives the meaning only; the retry guidance is general."
  },
  {
    code: "E0000064",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "Password expired (HTTP 401)",
    description: "Okta API error E0000064: the user's password has expired and must be changed (401 Unauthorized).",
    messagePatterns: ["password is expired"],
    causes: ["The user's password reached its expiry under the org password policy."],
    fixSide: "user",
    severity: "LOW",
    fixSteps: [{ side: "user", action: "Change the password when prompted, or have an admin reset it.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: ERR,
    verification: "vendor-docs",
    unconfirmed: "The page states the meaning; the fix step is the obvious action, not text from the page."
  },
  {
    code: "E0000069",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "User locked out (HTTP 403)",
    description: 'Okta API error E0000069, "User Locked" (403 Forbidden). A sign-in lockout also appears in the System Log as LOCKED_OUT / "Max sign in attempts exceeded".',
    messagePatterns: ["user locked", "max sign in attempts exceeded"],
    causes: ["The user failed to sign in more times than the password policy or authenticator allows."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [
      { side: "idp", action: "Select the user and click Unlock.", menuPath: "Directory > People > [user] > Unlock", pathConfirmed: true, sourceUrl: UNABLE },
      { side: "idp", action: "If lockouts recur, review the Lock Out setting on the password policy or authenticator so the failed-attempt count fits your requirements.", pathConfirmed: true, sourceUrl: LOCKED }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: ERR,
    verification: "vendor-docs"
  },
  {
    code: "E0000079",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "Operation not allowed in current authentication state (HTTP 403)",
    description: 'Okta API error E0000079, "This operation is not allowed in the current authentication state." (403 Forbidden).',
    messagePatterns: ["not allowed in the current authentication state"],
    causes: ["The sign-in transaction is in a state where the attempted step is not permitted."],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [{ side: "idp", action: "Check the System Log event for the transaction state and policy that produced the denial.", menuPath: "Reports > System Log", pathConfirmed: true, sourceUrl: UNABLE }],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["okta-system-log", "har-chrome"],
    sourceUrl: ERR,
    verification: "vendor-docs",
    unconfirmed: "The page gives the summary only; the cause is inferred from the message wording."
  },
  {
    code: "E0000085",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "No permission to access account at this time (HTTP 403)",
    description: 'Okta API error E0000085, "You do not have permission to access your account at this time." (403 Forbidden).',
    messagePatterns: ["do not have permission to access your account at this time"],
    causes: ["A sign-on or authentication policy may have denied access for this user at this time."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [{ side: "idp", action: "Review the Authentication Policy rules that apply to the user and the System Log reason for the denial.", menuPath: "Security > Authentication Policies", pathConfirmed: true, sourceUrl: UNABLE }],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: ERR,
    verification: "vendor-docs",
    unconfirmed: "The page gives the summary only; the policy cause is inferred, and the menu path comes from a different article about sign-in failures."
  },
  {
    code: "E0000207",
    codeKind: "vendor-code",
    idp: "okta",
    protocol: "both",
    title: "Incorrect username or password (HTTP 401)",
    description: "Okta API error E0000207: the username and/or password entered is incorrect (401 Unauthorized).",
    messagePatterns: ["username and/or the password you entered is incorrect"],
    causes: ["Wrong username or password."],
    fixSide: "user",
    severity: "LOW",
    fixSteps: [{ side: "user", action: "Re-enter the credentials, or use Forgot password / Unlock account on the sign-in page.", pathConfirmed: true, sourceUrl: UNABLE }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: ERR,
    verification: "vendor-docs"
  },
  {
    code: "okta:msg:redirect-uri-not-login-redirect-uri",
    codeKind: "message-only",
    idp: "okta",
    protocol: "oidc",
    title: "redirect_uri is not a registered Sign-in redirect URI (HTTP 400)",
    description: "The redirect_uri sent in the /authorize request is not registered as a Sign-in redirect URI on the OIDC app in Okta. Shown on an Okta error page; no E-code.",
    messagePatterns: ["must be a login redirect uri in the client app settings"],
    causes: [
      "The redirect_uri is not listed in the app's Sign-in redirect URIs.",
      "The URI differs by case, trailing slash, scheme, port or dynamic query parameters (the match must be exact and case-sensitive)."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Copy the redirect_uri from the authorize request and add it exactly to Sign-in redirect URIs (Edit, add, Save).", menuPath: "Applications > Applications > [app] > General > Edit > Sign-in redirect URIs", pathConfirmed: true },
      { side: "idp", action: 'To see the URI Okta received, search the System Log for outcome.reason sw "illegal_redirect_uri" and expand DebugContext.', menuPath: "Reports > System Log", pathConfirmed: false, note: 'The cited article says "System Log" without a parent menu; "Reports > System Log" comes from a different Okta article about sign-in failures.' }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log", "har-chrome"],
    sourceUrl: REDIRECT_URI,
    verification: "vendor-docs"
  },
  {
    code: "okta:msg:post-logout-redirect-uri-not-registered",
    codeKind: "message-only",
    idp: "okta",
    protocol: "oidc",
    title: "post_logout_redirect_uri is not a registered Logout redirect URI (HTTP 400)",
    description: "The post_logout_redirect_uri in the /v1/logout request is not in the app's Logout redirect URIs.",
    messagePatterns: ["must be a logout redirect uri in the client app settings"],
    causes: ["The logout redirect URI is missing from the app, or differs by case or trailing slash."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [{ side: "idp", action: "Add the exact URI to Logout redirect URIs (Edit, add, Save).", menuPath: "Applications > [app] > General > Edit > Logout redirect URIs", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log", "har-chrome"],
    sourceUrl: LOGOUT_URI,
    verification: "vendor-docs"
  },
  {
    code: "okta:msg:app-not-assigned-403",
    codeKind: "message-only",
    idp: "okta",
    protocol: "saml",
    title: "403 App Not Assigned: user is not assigned this app",
    description: 'Okta shows "403 App Not Assigned" (System Log: "User attempted unauthorized access to app") when the user has no assignment to the app. SAML apps may instead show "User is not assigned to this application."',
    messagePatterns: ["you are not assigned this app", "user is not assigned to this application", "403 app not assigned"],
    causes: ["The user (directly or through a group) is not assigned to the app, or the assignment has errors or provisioning task errors."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [{ side: "idp", action: "Open the Assignments tab, check for errors against the user, and assign the user or a group they belong to; then have the user retry.", menuPath: "Applications > Applications > [app] > Assignments", pathConfirmed: true, sourceUrl: UNABLE }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log", "saml-tracer"],
    sourceUrl: APP_403,
    verification: "vendor-docs",
    unconfirmed: '"User is not assigned to this application." appears only in a support-community answer, not in an official article; the assignments menu path comes from the sign-in troubleshooting article, not the cited 403 article.'
  },
  {
    code: "okta:msg:user-not-assigned-to-client-application",
    codeKind: "message-only",
    idp: "okta",
    protocol: "oidc",
    title: "OIDC: user is not assigned to the client application (access_denied)",
    description: `Okta returns access_denied to the redirect URI with the description "User is not assigned to the client application." (Okta's article names the matching condition user_not_assigned).`,
    messagePatterns: ["user is not assigned to the client application"],
    causes: [
      "The signed-in user is not assigned to the OIDC app, directly or through a group."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Assign the user or one of their groups to the OIDC app.", menuPath: "Applications > Applications > [app] > Assignments", pathConfirmed: true, sourceUrl: UNABLE }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log", "har-chrome"],
    sourceUrl: REDIRECTED,
    verification: "vendor-docs",
    unconfirmed: 'The exact wording "User is not assigned to the client application." is quoted from a support-community thread; the official article names only user_not_assigned. A community-reported cause (stale Okta sid session cookie when the user is already assigned) was deliberately left out as unofficial.'
  },
  {
    code: "okta:msg:policy-evaluation-failed",
    codeKind: "message-only",
    idp: "okta",
    protocol: "oidc",
    title: "Policy evaluation failed for this request (no matching access policy)",
    description: 'Custom authorization server returned an error to the callback with "Policy evaluation failed for this request, please check the policy configurations." System Log: FAILURE: no_matching_policy.',
    messagePatterns: ["policy evaluation failed for this request"],
    causes: [
      "The custom authorization server has no access policy or rule.",
      "The policy or rule is Inactive.",
      "The client app is not assigned to the access policy.",
      "The app's grant type is not covered by any policy rule."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "On the custom authorization server, create an Access Policy and a Rule, make sure both are Active, assign the client app to the policy, and confirm the rule covers the app's grant types.", pathConfirmed: true },
      { side: "idp", action: "To find the flow the app uses, open the failure event in the System Log, Expand all, and read ResponseType under System > DebugContext > DebugData.", pathConfirmed: true }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: POLICY,
    verification: "vendor-docs",
    unconfirmed: "The article gives no Admin Console menu path for the authorization-server policy screens, so none is given here."
  },
  {
    code: "okta:msg:not-allowed-to-access-this-app",
    codeKind: "message-only",
    idp: "okta",
    protocol: "both",
    title: "You are not allowed to access this app. To request access, contact an admin.",
    description: "The Authentication Policy assigned to the app (documented for the Okta Dashboard app) denies the user.",
    messagePatterns: ["you are not allowed to access this app"],
    causes: ["The app's Authentication Policy has no rule that allows this user (for example the Catch-all rule denies access)."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Edit the Catch-all rule to allow access after successful authentication, add a rule that permits the user, or assign a different policy. The menu path shown is confirmed only for assigning a different authentication policy (the documented option).", menuPath: "Applications > Applications > [app] > Sign On > User authentication > Edit", pathConfirmed: true }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: DASHBOARD,
    verification: "vendor-docs",
    unconfirmed: "The cited article covers the Okta Dashboard app; the same message on other apps is assumed to have the same cause."
  },
  {
    code: "invalid_client",
    codeKind: "oauth-error",
    idp: "okta",
    protocol: "oidc",
    title: "invalid_client: client authentication failed",
    description: 'The /token endpoint returned invalid_client with "Client authentication failed. Either the client or the client credentials are invalid".',
    messagePatterns: ["client authentication failed"],
    causes: [
      "Client ID or secret wrong, or not encoded correctly in the Authorization header.",
      "The authentication method in the request does not match the app's Client authentication setting."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Read the app's Client authentication value, then format the /token request to match it (Basic header with client_id:client_secret, or a client assertion for Public key / Private key).", menuPath: "Applications > Applications > [app] > General > Client Credentials", pathConfirmed: true }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["okta-system-log", "har-chrome"],
    sourceUrl: INVALID_CLIENT,
    verification: "vendor-docs"
  },
  {
    code: "okta:msg:browser-token-request-requires-pkce",
    codeKind: "message-only",
    idp: "okta",
    protocol: "oidc",
    title: "invalid_client: browser requests to the token endpoint must use PKCE",
    description: "A /token request that carries an Origin header is treated as client-side and must use PKCE; otherwise Okta returns invalid_client.",
    messagePatterns: ["browser requests to the token endpoint must use proof key for code exchange"],
    causes: ["The token request came from a browser (Origin header present) without PKCE."],
    fixSide: "sp",
    severity: "HIGH",
    fixSteps: [{ side: "sp", action: "Client-side apps: use Authorization Code flow with PKCE. Server or native apps: send the request from server/native code and omit the Origin header.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["har-chrome", "okta-system-log"],
    sourceUrl: PKCE,
    verification: "vendor-docs"
  },
  {
    code: "okta:msg:client-id-must-be-provided",
    codeKind: "message-only",
    idp: "okta",
    protocol: "oidc",
    title: "400: A client_id must be provided in the request",
    description: '/token returned errorCode invalid_client, errorSummary "A client_id must be provided in the request." for a public client (auth method none).',
    messagePatterns: ["a client_id must be provided in the request"],
    causes: ["A single-page or other public client omitted client_id from the /token request body."],
    fixSide: "sp",
    severity: "MEDIUM",
    fixSteps: [{ side: "sp", action: "Include client_id (plus grant_type, redirect_uri, code, code_verifier) in the form-encoded /token POST body.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["har-chrome"],
    sourceUrl: CLIENT_ID,
    verification: "vendor-docs"
  },
  {
    code: "invalid_grant",
    codeKind: "oauth-error",
    idp: "okta",
    protocol: "oidc",
    title: "invalid_grant at the token endpoint",
    description: "/token returned invalid_grant: grant issued to another client, authorization code invalid/expired, or refresh token invalid/expired.",
    messagePatterns: [
      "the grant was issued to another client",
      "the authorization code is invalid or has expired",
      "the refresh token is invalid or expired"
    ],
    causes: [
      "client_id at /token differs from the one used at /authorize.",
      "The authorization code expired, was malformed or was already used.",
      "The refresh token is invalid, expired, revoked or already consumed (refresh token rotation)."
    ],
    fixSide: "sp",
    severity: "HIGH",
    fixSteps: [
      { side: "sp", action: "Use the same client_id at /authorize and /token; exchange a fresh authorization code immediately; after rotation, store the newly issued refresh token and discard the old one.", pathConfirmed: true }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["har-chrome", "okta-system-log"],
    sourceUrl: INVALID_GRANT,
    verification: "vendor-docs"
  },
  {
    code: "okta:msg:client-assertion-expired",
    codeKind: "message-only",
    idp: "okta",
    protocol: "oidc",
    title: "invalid_client: the client_assertion token is expired",
    description: "With Client Secret JWT or Private Key JWT authentication, the exp claim of the client assertion is in the past. System Log shows client_assertion_expired_token.",
    messagePatterns: ["the client_assertion token is expired"],
    causes: ["The exp value in the client assertion JWT is earlier than the current time."],
    fixSide: "sp",
    severity: "MEDIUM",
    fixSteps: [{ side: "sp", action: "Generate a new client assertion with a future exp and send it in the /token POST.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: ASSERTION,
    verification: "vendor-docs",
    unconfirmed: "Clock skew between the client and Okta is a plausible cause but is not stated in the article."
  },
  {
    code: "okta:msg:general-nonsuccess-idp-issuer-mismatch",
    codeKind: "message-only",
    idp: "okta",
    protocol: "saml",
    title: "400 Bad Request, Error Code: GENERAL_NONSUCCESS (SAML IdP login)",
    description: 'Okta acting as SP for an external SAML IdP rejects the response: System Log "Authenticate user via IDP FAILURE: Unable to validate incoming SAML Assertion"; ErrorMessage: the Issuer in the SAML response did not match the Issuer configured for the Identity Provider.',
    messagePatterns: ["general_nonsuccess", "issuer in the saml response did not match"],
    causes: ["The IdP Issuer URI configured in Okta does not match the Issuer in the SAML response."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [{ side: "idp", action: "Make the IdP Issuer URI match the Issuer value in the SAML response (Actions > Configure Identity Provider).", menuPath: "Security > Identity Providers > Actions > Configure Identity Provider", pathConfirmed: true }],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["okta-system-log", "saml-tracer"],
    sourceUrl: NONSUCCESS,
    verification: "vendor-docs"
  },
  {
    code: "okta:msg:unable-to-sign-in",
    codeKind: "message-only",
    idp: "okta",
    protocol: "both",
    title: "Unable to sign in (generic Sign-In Widget message)",
    description: "The widget shows a deliberately generic message; the real cause is only in the System Log.",
    messagePatterns: ["unable to sign in"],
    causes: [
      "Incorrect password.",
      "Account locked after repeated failed attempts.",
      "App not assigned to the user.",
      "A Global Session Policy or Authentication Policy blocked the attempt."
    ],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [
      { side: "idp", action: 'Filter the System Log (eventType eq "user.session.start", outcome.result eq "FAILURE", actor.alternateId) and read the Reason field.', menuPath: "Reports > System Log", pathConfirmed: true },
      { side: "idp", action: "If the account is locked, unlock the user.", menuPath: "Directory > People > [user] > Unlock", pathConfirmed: true },
      { side: "idp", action: "If the app is not assigned, assign the user.", menuPath: "Applications > Applications > [app] > Assignments", pathConfirmed: true },
      { side: "idp", action: "If a policy blocked the attempt, review the rules for the app.", menuPath: "Security > Authentication Policies", pathConfirmed: true }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["okta-system-log"],
    sourceUrl: UNABLE,
    verification: "vendor-docs"
  }
];

// packages/core/dist/catalog/google.js
var SAML_DOC = "https://support.google.com/a/answer/6301076";
var OAUTH_DOC = "https://developers.google.com/identity/protocols/oauth2/web-server";
var GOOGLE_ENTRIES = [
  {
    code: "app_not_configured",
    codeKind: "vendor-code",
    idp: "google",
    protocol: "saml",
    title: "SAML app not configured (403 app_not_configured)",
    description: "Google could not find a SAML app matching the request's entity ID.",
    messagePatterns: ["app_not_configured"],
    causes: [
      "SP-initiated flow: the app for the entity ID in the request has not been created in Google Admin.",
      "The entity ID in the request does not match any installed app.",
      "IdP-initiated flow: the SP ID in the URL was altered or is wrong."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Confirm the SAML app is installed in the Google Admin console before starting the request.", pathConfirmed: true },
      { side: "sp", action: "Confirm the entity ID in the SAMLRequest matches the entity ID set when the app was created.", pathConfirmed: true },
      { side: "idp", action: "For IdP-initiated links, confirm the SP ID in the request URL matches the app's app-id.", pathConfirmed: true }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["google-audit-log", "saml-tracer"],
    sourceUrl: SAML_DOC,
    verification: "vendor-docs",
    unconfirmed: "The source page gives no menu path for these checks."
  },
  {
    code: "app_not_configured_for_user",
    codeKind: "vendor-code",
    idp: "google",
    protocol: "saml",
    title: "SAML Issuer does not match Entity ID (403 app_not_configured_for_user)",
    description: "The saml:Issuer in the SAMLRequest does not match the Entity ID in the app's Service Provider Details.",
    messagePatterns: ["app_not_configured_for_user"],
    causes: ["The saml:Issuer value in the SAMLRequest differs from the Entity ID in Service Provider Details (the comparison is case-sensitive)."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Make the Entity ID in the app's Service Provider Details exactly match the saml:Issuer sent in the SAMLRequest (case-sensitive), or change the SP to send the configured value.",
        menuPath: "Service Provider Details (Google Admin console SAML app)",
        pathConfirmed: false,
        note: "The source page names the Service Provider Details section but gives no full Admin console menu path."
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["saml-tracer", "google-audit-log"],
    sourceUrl: SAML_DOC,
    verification: "vendor-docs"
  },
  {
    code: "app_not_enabled_for_user",
    codeKind: "vendor-code",
    idp: "google",
    protocol: "saml",
    title: "SAML app turned off for the user (403 app_not_enabled_for_user)",
    description: "The SAML app is switched off for this user or the user's organization.",
    messagePatterns: ["app_not_enabled_for_user"],
    causes: ["The SAML app's User access setting is off for everyone or for the user's organization."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Find the SAML app in the list, open it, click User access, and turn the app on for everyone or for the user's organization. Requires the Mobile Device Management admin privilege.",
        menuPath: "Menu > Apps > Web and mobile apps",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["google-audit-log"],
    sourceUrl: SAML_DOC,
    verification: "vendor-docs"
  },
  {
    code: "saml_invalid_user_id_mapping",
    codeKind: "vendor-code",
    idp: "google",
    protocol: "saml",
    title: "NameID mismatch (400 saml_invalid_user_id_mapping)",
    description: "The NAMEID parameter in the SAMLRequest differs from the one configured on the Google side.",
    messagePatterns: ["saml_invalid_user_id_mapping"],
    causes: ["The NAMEID in the SAMLRequest does not match the NAMEID configured for the app in Google."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Open Basic Details for the SAML app and check the NAMEID setting.",
        menuPath: "Basic Details (Google Admin console SAML app)",
        pathConfirmed: false,
        note: "The source page says Basic Details but gives no full Admin console menu path."
      },
      { side: "sp", action: "Make the NAMEID in the SAMLRequest match the configured NAMEID.", pathConfirmed: true }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["saml-tracer", "google-audit-log"],
    sourceUrl: SAML_DOC,
    verification: "vendor-docs"
  },
  {
    code: "saml_invalid_sp_id",
    codeKind: "vendor-code",
    idp: "google",
    protocol: "saml",
    title: "Invalid service provider ID (400 saml_invalid_sp_id)",
    description: "The service provider ID in the IdP flow URL is wrong.",
    messagePatterns: ["saml_invalid_sp_id"],
    causes: ["Misconfiguration or tampering with the SP ID in the IdP-initiated URL."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Open Basic Details for the SAML app, read the app-id field, and make the SP ID in the request URL match it.",
        menuPath: "Basic Details (Google Admin console SAML app)",
        pathConfirmed: false,
        note: "The source page says Basic Details but gives no full Admin console menu path."
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["google-audit-log"],
    sourceUrl: SAML_DOC,
    verification: "vendor-docs"
  },
  {
    code: "google:msg:acs-url-mismatch",
    codeKind: "message-only",
    idp: "google",
    protocol: "saml",
    title: "ACS URL in request does not match configured ACS URL",
    description: "SAML DENIED response: the ACS URL in the SAMLRequest differs from the ACS URL configured for the app.",
    messagePatterns: ["doesn't match configured acs url", "does not match configured acs url", "invalid request, acs url in request"],
    causes: ["The ACS URL in the SAMLRequest does not match the ACS URL in the app's Service Provider Details."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Open Service Provider Details and make the configured ACS URL match the ACS URL in the SAMLRequest.",
        menuPath: "Service Provider Details (Google Admin console SAML app)",
        pathConfirmed: false,
        note: "The source page names Service Provider Details but gives no full Admin console menu path."
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["saml-tracer", "google-audit-log"],
    sourceUrl: SAML_DOC,
    verification: "vendor-docs"
  },
  {
    code: "google:msg:invalid-idpid",
    codeKind: "message-only",
    idp: "google",
    protocol: "saml",
    title: "Invalid idpid provided in the URL or request",
    description: "SAML DENIED response: the IdP ID in the SP-initiated URL (or IdP-initiated request) was altered or is incorrect.",
    messagePatterns: ["invalid idpid provided in the url", "invalid idpid provided in the request"],
    causes: [
      "The IdP ID in the SSO URL was changed or is wrong.",
      "IdP-initiated: the IdP ID was changed to another customer's ID."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Sign in as a super administrator, copy the idpid string at the end of the Entity ID URL, and make the IdP ID in the request URL match it.",
        menuPath: "Menu > Security > Authentication > SSO with SAML applications",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["saml-tracer"],
    sourceUrl: SAML_DOC,
    verification: "vendor-docs"
  },
  {
    code: "redirect_uri_mismatch",
    codeKind: "oauth-error",
    idp: "google",
    protocol: "oidc",
    title: "Google OAuth redirect_uri_mismatch",
    description: "The redirect_uri in the request does not exactly match an authorized redirect URI for the OAuth client ID.",
    messagePatterns: ["redirect_uri_mismatch"],
    causes: [
      "Scheme, case or trailing slash differs from the authorized URI.",
      "An out-of-band (OOB) flow is in use, which is deprecated."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Compare the redirect_uri sent in the request with the authorized redirect URIs on the OAuth client's Clients page; they must match exactly (scheme, case, trailing slash), then add or correct the URI.", pathConfirmed: true },
      { side: "sp", action: "If the app uses an OOB flow, migrate to a supported flow.", pathConfirmed: true }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["har-chrome"],
    sourceUrl: OAUTH_DOC,
    verification: "vendor-docs"
  },
  {
    code: "invalid_client",
    codeKind: "oauth-error",
    idp: "google",
    protocol: "oidc",
    title: "Google OAuth invalid_client",
    description: "The client secret (or client ID) in the token request is incorrect.",
    messagePatterns: ["invalid_client"],
    causes: ["The client secret is incorrect.", "The client ID or secret used in the request is wrong."],
    fixSide: "sp",
    severity: "HIGH",
    fixSteps: [{ side: "sp", action: "Check the client ID and client secret used in the request against the OAuth client's credentials.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["har-chrome"],
    sourceUrl: OAUTH_DOC,
    verification: "vendor-docs"
  },
  {
    code: "org_internal",
    codeKind: "oauth-error",
    idp: "google",
    protocol: "oidc",
    title: "Google OAuth org_internal",
    description: "The OAuth client belongs to a project limited to accounts in one Google Cloud Organization.",
    messagePatterns: ["org_internal"],
    causes: ["The signed-in account is outside the Google Cloud Organization the project is restricted to."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      { side: "user", action: "Sign in with an account from the organization that owns the OAuth client.", pathConfirmed: true },
      { side: "sp", action: "Or review the User type setting on the OAuth consent screen.", pathConfirmed: true }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["har-chrome"],
    sourceUrl: OAUTH_DOC,
    verification: "vendor-docs",
    unconfirmed: "The user-side step (sign in with an account from the owning organization) is inferred from the error description; the cited page does not state it as a fix."
  },
  {
    code: "admin_policy_enforced",
    codeKind: "oauth-error",
    idp: "google",
    protocol: "oidc",
    title: "Google OAuth admin_policy_enforced",
    description: "A Google Workspace administrator's policy blocks one or more of the requested scopes.",
    messagePatterns: ["admin_policy_enforced"],
    causes: ["Workspace admin policy disallows the OAuth client or the restricted/sensitive scopes it requests."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Ask the Workspace administrator to grant access to the app's OAuth client ID.", pathConfirmed: true },
      { side: "sp", action: "Or request fewer restricted or sensitive scopes.", pathConfirmed: true }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["google-audit-log"],
    sourceUrl: OAUTH_DOC,
    verification: "vendor-docs",
    unconfirmed: "The cited page gives no Admin console menu path for granting access to the client ID."
  },
  {
    code: "invalid_grant",
    codeKind: "oauth-error",
    idp: "google",
    protocol: "oidc",
    title: "Google OAuth invalid_grant",
    description: "The refresh token or authorization code has expired, been invalidated, or is malformed.",
    messagePatterns: ["invalid_grant"],
    causes: [
      "Token or code expired or was invalidated.",
      "Token or code is malformed.",
      "The account may have been deleted or disabled."
    ],
    fixSide: "sp",
    severity: "HIGH",
    fixSteps: [{ side: "sp", action: "Re-run the consent flow to obtain new tokens; if it persists, verify configuration and request parameters and that the account is still active.", pathConfirmed: true }],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["har-chrome", "google-audit-log"],
    sourceUrl: OAUTH_DOC,
    verification: "vendor-docs"
  },
  {
    code: "disallowed_useragent",
    codeKind: "oauth-error",
    idp: "google",
    protocol: "oidc",
    title: "Google OAuth disallowed_useragent",
    description: "The authorization page was opened in an embedded browser that Google's policies disallow (for example WKWebView).",
    messagePatterns: ["disallowed_useragent"],
    causes: ["The app opens the Google sign-in page in an embedded webview."],
    fixSide: "sp",
    severity: "HIGH",
    fixSteps: [{ side: "sp", action: "Use a native library (such as Google Sign-In for iOS or AppAuth); for web links opened from mobile apps use the default browser or SFSafariViewController.", pathConfirmed: true }],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["har-chrome"],
    sourceUrl: OAUTH_DOC,
    verification: "vendor-docs"
  }
];

// packages/core/dist/catalog/adfs.js
var L = "https://learn.microsoft.com/en-us/windows-server/identity/ad-fs";
var SSO = "https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/troubleshoot-ad-fs-sso-issue";
var FAQ = `${L}/overview/ad-fs-faq`;
var CERTS = `${L}/troubleshooting/ad-fs-tshoot-certs`;
var LOOP = `${L}/troubleshooting/ad-fs-tshoot-loop`;
var AZURE = `${L}/troubleshooting/ad-fs-tshoot-azure`;
var LOGGING = `${L}/troubleshooting/ad-fs-tshoot-logging`;
var ACS = "https://learn.microsoft.com/en-us/archive/technet-wiki/4039.ad-fs-2-0-troubleshooting-the-request-specified-an-assertion-consumer-service-url-that-is-not-configured-on-the-relying-party";
var RPT_CMDLET = "https://learn.microsoft.com/en-us/powershell/module/adfs/set-adfsrelyingpartytrust?view=windowsserver2025-ps";
var CERT_CHAIN_CAUSES = [
  "The certificate was revoked.",
  "The certificate chain can't be verified.",
  "The certificate is expired or isn't yet valid."
];
var ADFS_ENTRIES = [
  {
    code: "MSIS7012",
    codeKind: "vendor-code",
    idp: "adfs",
    protocol: "saml",
    title: "Generic request error; with SAML, often an Assertion Consumer Service URL not configured on the relying party",
    description: 'MSIS7012 ("An error occurred while processing the request. Contact your administrator for details.") is the wrapper logged with an Event 364. The cited article documents one cause: the SAML AuthnRequest names an AssertionConsumerService URL that does not match any endpoint on the relying party trust (paired Event 261).',
    messagePatterns: [
      "msis7012: an error occurred while processing the request",
      "specified an assertion consumer service url",
      "that is not configured on the relying party"
    ],
    causes: [
      "The application (relying party) sends an AuthnRequest with an AssertionConsumerService URL that does not match the value configured on the relying party trust in AD FS (Event 261 in the AD FS Admin log)."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "sp",
        action: "Option 1: configure the application so it does not specify AssertionConsumerService in the AuthnRequest.",
        pathConfirmed: true
      },
      {
        side: "sp",
        action: "Option 2: configure the application to send an AssertionConsumerService value that matches the value on the Endpoints tab of the relying party trust in AD FS.",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "If the application's URL is correct, add it as an endpoint on the relying party trust (the Endpoints tab, as named by the cited article).",
        menuPath: "Relying party trust > Endpoints tab",
        pathConfirmed: false,
        note: "The cited article is for AD FS 2.0 and says only 'the Endpoints tab of the RP Trust' and 'AD FS 2.0 Management snap-in'; the current AD FS Management console path (Relying Party Trusts > [trust] > Properties > Endpoints) is not stated there."
      },
      {
        side: "idp",
        action: "In PowerShell the SAML endpoints of a trust are set with the -SamlEndpoint parameter of Set-AdfsRelyingPartyTrust.",
        pathConfirmed: true,
        sourceUrl: RPT_CMDLET
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["adfs-event-log", "saml-tracer"],
    sourceUrl: ACS,
    verification: "vendor-docs",
    unconfirmed: "Source is an archived AD FS 2.0 TechNet wiki article hosted on learn.microsoft.com; current-version console wording not verified."
  },
  {
    code: "MSIS7042",
    codeKind: "vendor-code",
    idp: "adfs",
    protocol: "both",
    title: "Same client browser session made too many requests (loop detection)",
    description: "AD FS stops a sign-in loop: if a passive client visits the federation service for a token five times within 20 seconds (defaults), it throws MSIS7042.",
    messagePatterns: ["the same client browser session has made", "requests in the last", "msis7042"],
    causes: [
      "A misbehaving relying party application is not successfully consuming the token AD FS issued and keeps sending the browser back to AD FS for a new one."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "sp",
        action: "Fix the application so it accepts the token AD FS issued (the loop is typically caused by the application not consuming the token).",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "Only if the default limit is too low for a legitimate flow, adjust it in PowerShell: Set-AdfsProperties -LoopDetectionMaximumTokensIssuedInterval 5 -LoopDetectionTimeIntervalInSeconds 20 (these are the defaults; minimum values are 1 and 5). Do not disable loop detection permanently (Set-AdfsProperties -EnableLoopDetection $false is for performance testing only).",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["adfs-event-log", "saml-tracer"],
    sourceUrl: LOOP,
    verification: "vendor-docs"
  },
  {
    code: "MSIS5015",
    codeKind: "vendor-code",
    idp: "adfs",
    protocol: "both",
    title: "Authentication of the presented token failed: token binding claim must match the channel binding",
    description: 'Logged with Event 364: "MSIS5015: Authentication of the presented token failed. Token Binding claim in token must match the binding provided by the channel." The FAQ says AD FS 2016 enables token binding automatically and that this causes known problems with proxy and federation scenarios.',
    messagePatterns: [
      "authentication of the presented token failed",
      "token binding claim in token must match the binding provided by the channel",
      "msis5015"
    ],
    causes: ["Token binding is enabled by default in AD FS 2016 and breaks some proxy and federation scenarios."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Remove token binding support by running: Set-AdfsProperties -IgnoreTokenBinding $true",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: FAQ,
    verification: "vendor-docs"
  },
  {
    code: "MSIS9224",
    codeKind: "vendor-code",
    idp: "adfs",
    protocol: "oidc",
    title: "OAuth redirect_uri rejected (exact match required after the October 2026 update)",
    description: "The FAQ states the October 2026 update makes AD FS require an exact URI match for the OAuth redirect_uri parameter (previously prefix matching); sub-paths, case variations and wildcard-derived URIs are now rejected, logged as Event ID 364 / MSIS9224. The event message includes the rejected redirect_uri and the client ID.",
    messagePatterns: ["msis9224"],
    causes: [
      "The client registration's redirect URI does not exactly match the redirect_uri the application sends (scheme and host are case-insensitive; path is case-sensitive; trailing slashes are significant)."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "In the AD FS Admin log find Event ID 364 and read the rejected redirect_uri and the client ID. Update that client registration so its redirect URI exactly matches what the application sends, using Set-AdfsClient or Set-AdfsNativeClientApplication (the FAQ says no server patch or configuration change is needed).",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "To view the configured value run Get-AdfsClient ClientName (or Get-AdfsNativeClientApplication / Get-AdfsServerApplication for Application Group clients) and compare $client.RedirectUri.",
        pathConfirmed: true,
        sourceUrl: SSO
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: FAQ,
    verification: "vendor-docs",
    unconfirmed: "Based on a single FAQ entry about a recent update; the exact text of the MSIS9224 message is not quoted in the docs."
  },
  {
    code: "Event 364",
    aliases: ["Event ID 364"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 364: error during federation passive request (generic; read the exception)",
    description: 'Event 364 ("Encountered error during federation passive request.") in the AD FS Admin log is a wrapper; the MSIS code in the exception details identifies the real cause (for example MSIS7012, MSIS5015, MSIS9224).',
    messagePatterns: ["encountered error during federation passive request"],
    causes: [
      "Depends on the exception text: the sources show an ACS URL mismatch (MSIS7012), token binding (MSIS5015) and an OAuth redirect_uri mismatch (MSIS9224)."
    ],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [
      {
        side: "idp",
        action: "Open the Admin log, open the Event 364 entry and read the MSIS code and message in the exception details; then use that code's entry.",
        menuPath: "Event Viewer > Applications and Services Log > AD FS > Admin",
        pathConfirmed: true,
        sourceUrl: LOGGING
      },
      {
        side: "idp",
        action: "Check the settings the application owner provided against AD FS: relying party ID vs $rp.Identifier; WS-Fed wreply vs $rp.WSFedEndpoint (prefix or wildcard match) or SAML endpoints vs $rp.SamlEndpoints; client ID vs $client.ClientId; OAuth redirect_uri vs $client.RedirectUri (exact match).",
        pathConfirmed: true,
        sourceUrl: SSO
      },
      {
        side: "idp",
        action: "If the exception contains MSIS5015 (token binding) or MSIS9224 (OAuth redirect_uri), use that code's entry; the FAQ lists both as causes of Event 364.",
        pathConfirmed: true,
        sourceUrl: FAQ
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["adfs-event-log", "saml-tracer"],
    sourceUrl: ACS,
    verification: "vendor-docs",
    unconfirmed: "Generic event text is from an archived AD FS 2.0 article; the FAQ documents only the MSIS5015 and MSIS9224 causes for Event 364."
  },
  {
    code: "Event 441",
    aliases: ["Event ID 441"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 441: a token with a bad token binding key was found",
    description: 'Event 441 ("A token with a bad token binding key was found."). Token binding, enabled automatically in AD FS 2016, causes known proxy and federation problems that raise this event.',
    messagePatterns: ["a token with a bad token binding key was found"],
    causes: ["Token binding is enabled by default in AD FS 2016 and breaks some proxy and federation scenarios."],
    fixSide: "idp",
    severity: "MEDIUM",
    fixSteps: [
      {
        side: "idp",
        action: "Remove token binding support by running: Set-AdfsProperties -IgnoreTokenBinding $true",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: FAQ,
    verification: "vendor-docs"
  },
  {
    code: "Event 249",
    aliases: ["Event ID 249"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 249: certificate couldn't be found in the certificate store",
    description: "A certificate couldn't be found in the certificate store. In certificate rollover scenarios this can cause failures when the Federation Service signs or decrypts with it.",
    messagePatterns: ["a certificate couldn't be found in the certificate store"],
    causes: [
      "The certificate isn't present in the local certificate store.",
      "The AD FS service account doesn't have permission to the certificate's private key."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Ensure the certificate is installed in the LocalMachine\\My store on the AD FS server.",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "Ensure the AD FS service account has read access to the certificate's private key.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: CERTS,
    verification: "vendor-docs"
  },
  {
    code: "Event 315",
    aliases: ["Event ID 315"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 315: certificate chain error for the claims provider trust signing certificate",
    description: "An error occurred while building the certificate chain for the claims provider trust signing certificate (relying party equivalent: Event 316).",
    messagePatterns: ["build the certificate chain for the claims provider trust signing certificate"],
    causes: CERT_CHAIN_CAUSES,
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Ensure the certificate is valid and wasn't revoked, and that the CRL is accessible.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: CERTS,
    verification: "vendor-docs"
  },
  {
    code: "Event 316",
    aliases: ["Event ID 316"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 316: certificate chain error for the relying party trust signing certificate",
    description: "An error occurred while building the certificate chain for the relying party trust signing certificate.",
    messagePatterns: ["build the certificate chain for the relying party trust signing certificate"],
    causes: CERT_CHAIN_CAUSES,
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Ensure the certificate is valid and wasn't revoked, and that the CRL is accessible.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: CERTS,
    verification: "vendor-docs"
  },
  {
    code: "Event 387",
    aliases: ["Event ID 387"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 387: configured certificates not accessible to the AD FS service account",
    description: "AD FS detected that one or more certificates specified in the Federation Service weren't accessible to the service account used by the AD FS Windows service.",
    messagePatterns: ["weren't accessible to the service account"],
    causes: ["The AD FS service account lacks read permission on the private key of one or more configured certificates."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Ensure the AD FS service account has read permission to the private key of all configured certificates.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: CERTS,
    verification: "vendor-docs"
  },
  {
    code: "Event 385",
    aliases: ["Event ID 385"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 385: certificates in the AD FS configuration need a manual update",
    description: "AD FS detected that one or more certificates in its configuration database need to be updated manually (Event 389 is the partner-trust equivalent).",
    messagePatterns: ["certificates in the ad fs configuration database needs to be updated manually"],
    causes: ["A configured certificate is expired or nearing its expiration date."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Replace the expired or soon-to-expire certificate. If you use self-signed certificates with automatic certificate rollover enabled, the error self-resolves and can be ignored.",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "Check Get-AdfsCertificate -CertificateType token-signing (note the certificate with IsPrimary = TRUE) and Get-AdfsProperties | FL AutoCertificateRollover. After a token-signing or token-decrypting certificate changes, confirm federation partners use the new certificate (compare thumbprints).",
        pathConfirmed: true,
        sourceUrl: SSO
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: CERTS,
    verification: "vendor-docs"
  },
  {
    code: "Event 389",
    aliases: ["Event ID 389"],
    codeKind: "event-id",
    idp: "adfs",
    protocol: "both",
    title: "Event 389: partner trust certificate expired or about to expire",
    description: "AD FS detected that one or more of your trusts require their certificates to be updated manually because they're expired or will expire soon. Applies to claims provider trusts and relying party trusts.",
    messagePatterns: ["one or more of your trusts require their certificates to be updated manually"],
    causes: ["A configured partner's certificate is expired or about to expire."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "If the trust was created manually, update the certificate configuration manually. If it was created from federation metadata, the certificate updates automatically as soon as the partner updates it.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["adfs-event-log"],
    sourceUrl: CERTS,
    verification: "vendor-docs"
  },
  {
    code: "adfs:msg:unknown-auth-method",
    codeKind: "message-only",
    idp: "adfs",
    protocol: "both",
    title: '"Unknown Auth method": requested authentication method not supported by AD FS',
    description: "Seen when Microsoft Entra ID redirects to AD FS with a parameter that enforces an authentication method (WS-Fed wauth, or SAML AuthnContextClassRef) that is incorrect or not supported in AD FS. The error appears before authentication.",
    messagePatterns: ["unknown auth method"],
    causes: [
      "The enforced authentication method (wauth URI or SAML AuthnContextClassRef) is sent with an incorrect value.",
      "The requested authentication method isn't supported or enabled in AD FS."
    ],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [
      {
        side: "idp",
        action: "AD FS 2016: make sure the required authentication method is enabled (Primary tab > Primary Authentication > Edit).",
        menuPath: "AD FS Management > Service > Authentication Methods",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "AD FS 2012 R2: make sure the checkbox for the required authentication method is selected under Extranet and Intranet in the global primary authentication settings.",
        menuPath: "AD FS Management > Authentication Policies > Edit Global Primary Authentication",
        pathConfirmed: true
      },
      {
        side: "sp",
        action: "Make sure the wauth or SAML AuthnContextClassRef value sent is one of the supported values listed in the cited article (for example urn:oasis:names:tc:SAML:2.0:ac:classes:PasswordProtectedTransport).",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["saml-tracer", "adfs-event-log"],
    sourceUrl: AZURE,
    verification: "vendor-docs"
  }
];

// packages/core/dist/catalog/ping.js
var PF = "https://docs.pingidentity.com/pingfederate";
var PF_SERVICE_ERRORS = `${PF}/12.3/administrators_reference_guide/pf_resolv_service_rel_errors.html`;
var PF_OAUTH_REVIEW = `${PF}/12.2/administrators_reference_guide/pf_review_oauth_request_various_oauth_settings.html`;
var PF_SIGNATURE_POLICY = `${PF}/12.2/administrators_reference_guide/help_spprotocolsettingstasklet_spsignaturepolicystate.html`;
var PF_SIGNATURE_VERIFY = `${PF}/13.1/administrators_reference_guide/pf_managing_signature_verification_settings.html`;
var P1_REDIRECT_URIS = "https://docs.pingidentity.com/pingone/applications/p1_wildcard_redirect_uri.html";
var P1_NODE_TUTORIAL = "https://docs.pingidentity.com/pingone/pingone_tutorials/p1_tutorial_integrate_nodejs_express_app.html";
var P1_ACCESS_CONTROL = "https://docs.pingidentity.com/pingone/applications/p1_application_access_control.html";
var P14E_ERRORS = "https://docs.pingidentity.com/pingoneforenterprise/pingone_for_enterprise/p14e_error_codes.html";
var P14E_NOTE = "The cited page documents PingOne for Enterprise and is not versioned; it gives no console menu path, so none is stated here.";
var PING_ENTRIES = [
  {
    code: "ping:msg:pf-incoming-binding-not-enabled",
    codeKind: "message-only",
    idp: "ping",
    protocol: "saml",
    title: "PingFederate: Unexpected System Error (incoming SAML binding not enabled on the SP connection)",
    description: 'PingFederate shows an "Unexpected System Error" page with a reference code. In the documented example the server log says the incoming HTTP-Redirect binding is not enabled for the SP connection.',
    messagePatterns: ["unexpected system error", "is not enabled for (sp)"],
    causes: [
      "The IdP (PingFederate) received a SAML AuthnRequest through the HTTP-Redirect binding, but that SAML profile is not selected in the applicable SP connection."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Ask the user for the reference code shown on the error page and search for it in the PingFederate server log; the log message should point to the configuration to change.",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "If both parties agree to use the Redirect binding, update the SP connection to allow it for inbound messages.",
        pathConfirmed: true
      },
      {
        side: "sp",
        action: "Otherwise, have the SP send AuthnRequest messages through a binding the SP connection allows.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["ping-logs", "saml-tracer"],
    sourceUrl: PF_SERVICE_ERRORS,
    verification: "vendor-docs",
    unconfirmed: '"Unexpected System Error" is a generic page; the binding cause applies only if the server log line matches. The page gives no console menu path for the SP connection.'
  },
  {
    code: "ping:msg:pf-partner-not-active",
    codeKind: "message-only",
    idp: "ping",
    protocol: "saml",
    title: 'PingFederate: connection status "partner not active"',
    description: "The partner connection in PingFederate is not set to Active, so it does not process requests.",
    messagePatterns: ["partner not active"],
    causes: ["The connection's status is not Active (the cited page does not state why it was left inactive)."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "In the connection's Connection Status section select Active, then click Save on the Activation & Summary window.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["ping-logs"],
    sourceUrl: PF_SERVICE_ERRORS,
    verification: "vendor-docs",
    unconfirmed: "The page names the Connection Status section and Activation & Summary window but gives no full navigation path to the connection."
  },
  {
    code: "ping:msg:pf-signature-verification-failure",
    codeKind: "message-only",
    idp: "ping",
    protocol: "saml",
    title: "PingFederate: signed SAML message fails signature verification (verification certificate / trust model)",
    description: "PingFederate must verify partner signatures (signed AuthnRequests when the SP connection requires them, or signed inbound messages). Verification succeeds only when one of the configured certificates verifies the signature.",
    messagePatterns: [],
    causes: [
      "The Signature Verification Settings do not hold the certificate matching the key the partner signs with (Unanchored trust).",
      "With Anchored trust, the partner certificate is not signed by a CA in the Trusted CAs store, or the Subject DN / Restrict Issuer values do not match.",
      '"Require Authn Requests to be Signed" is selected but the SP does not sign its requests.'
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Open the connection's Signature Verification Settings, choose Manage Signature Verification Settings, and confirm the trust model and that the verification certificate matches the partner's current signing certificate. Add the new certificate before the partner rotates its key.",
        menuPath: "Signature Verification Settings tab > Manage Signature Verification Settings > Certificate Verification Method",
        pathConfirmed: true,
        sourceUrl: PF_SIGNATURE_VERIFY
      },
      {
        side: "idp",
        action: "For Anchored trust, make sure the CA certificate is in the Trusted CAs window and the Subject DN (and Issuer DN, if Restrict Issuer is selected) match.",
        menuPath: "Security > Certificate & Key Management > Trusted CAs",
        pathConfirmed: true,
        sourceUrl: PF_SIGNATURE_VERIFY
      },
      {
        side: "idp",
        action: "If AuthnRequest signing is the issue, either have the SP sign its requests or clear Require Authn Requests to be Signed on the Signature Policy tab (it applies only when the SP-initiated SSO profile is enabled on the SAML Profiles tab).",
        pathConfirmed: true,
        sourceUrl: PF_SIGNATURE_POLICY
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["ping-logs", "saml-tracer"],
    sourceUrl: PF_SIGNATURE_VERIFY,
    verification: "vendor-docs",
    unconfirmed: "The cited pages do not quote an exact error message for a failed verification, so this entry is found by its code key, not by message text. The Signature Policy page gives no full click path to the tab."
  },
  {
    code: "ping:msg:pf-invalid-redirect-uri",
    codeKind: "message-only",
    idp: "ping",
    protocol: "oidc",
    title: 'PingFederate: OAuth request denied with 400 "Invalid redirect_uri"',
    description: `PingFederate returns a 400 error and logs "Invalid redirect_uri" when the redirect_uri is missing (and the client has several Redirect URIs) or matches none of the client's Redirect URIs.`,
    messagePatterns: ["invalid redirect_uri"],
    causes: [
      "The request has no redirect_uri parameter and the client has more than one entry in Redirect URIs.",
      "The redirect_uri value matches none of the client's Redirect URIs entries."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Open the client and compare the request's redirect_uri against the Redirect URIs field; add the missing URI or correct it.",
        menuPath: "Applications > OAuth > Clients",
        pathConfirmed: true
      },
      {
        side: "sp",
        action: "Make the application send a redirect_uri that exactly matches a registered entry (and always send one when several are registered).",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["ping-logs", "har-chrome"],
    sourceUrl: PF_OAUTH_REVIEW,
    verification: "vendor-docs"
  },
  {
    code: "ping:msg:pf-unknown-client-id",
    codeKind: "message-only",
    idp: "ping",
    protocol: "oidc",
    title: 'PingFederate: OAuth request denied with 400 "Unknown or invalid client_id"',
    description: "PingFederate cannot find a client with the client_id in the request and returns a 400 error.",
    messagePatterns: ["unknown or invalid client_id"],
    causes: ["No OAuth client exists in PingFederate with the Client ID sent in the request."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Look up the client by its Client ID in the Clients window; create it if it does not exist.",
        menuPath: "Applications > OAuth > Clients",
        pathConfirmed: true
      },
      {
        side: "sp",
        action: "Correct the client_id configured in the application to the Client ID shown in PingFederate.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["ping-logs"],
    sourceUrl: PF_OAUTH_REVIEW,
    verification: "vendor-docs"
  },
  {
    code: "unauthorized_client",
    codeKind: "oauth-error",
    idp: "ping",
    protocol: "oidc",
    title: "PingFederate: unauthorized_client (grant type not allowed for the client)",
    description: `PingFederate returns 403 with error=unauthorized_client (documented example text: "implicit grant not allowed for this client") when the request's response_type is not an allowed grant type for the client.`,
    messagePatterns: ["implicit grant not allowed for this client"],
    causes: ["The response_type in the request is not selected in the client's Allowed Grant Types."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "On the client, confirm the grant type matching the request's response_type is selected in Allowed Grant Types.",
        menuPath: "Applications > OAuth > Clients",
        pathConfirmed: true
      },
      {
        side: "sp",
        action: "Or change the application to request a response_type the client allows.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["ping-logs"],
    sourceUrl: PF_OAUTH_REVIEW,
    verification: "vendor-docs"
  },
  {
    code: "invalid_scope",
    codeKind: "oauth-error",
    idp: "ping",
    protocol: "oidc",
    title: "PingFederate: invalid_scope (requested scopes not defined or not allowed for the client)",
    description: 'PingFederate returns 403 with error=invalid_scope (documented text: "The requested scope(s) must be blank or a subset of the provided scopes") when requested scopes are not defined on the authorization server, or are not permitted for a client with Restrict Scopes selected.',
    messagePatterns: ["must be blank or a subset of the provided scopes"],
    causes: [
      "A requested scope is not defined under Authorization Server Settings (Scope Value or Scope Group Value).",
      "The client has Restrict Scopes selected and the requested scope is not allowed for it."
    ],
    fixSide: "idp-or-sp",
    severity: "MEDIUM",
    fixSteps: [
      {
        side: "idp",
        action: "Compare the requested scopes with the Scope Value / Scope Group Value fields; add the missing scope.",
        menuPath: "System > OAuth Settings > Authorization Server Settings",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: "If Restrict Scopes is selected on the client, verify the requested scopes are permitted for it.",
        menuPath: "Applications > OAuth > Clients",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["ping-logs"],
    sourceUrl: PF_OAUTH_REVIEW,
    verification: "vendor-docs"
  },
  {
    code: "ping:msg:p1-redirect-uri-mismatch",
    codeKind: "message-only",
    idp: "ping",
    protocol: "oidc",
    title: 'PingOne: "Redirect URI mismatch" / "One or more validation errors were in the request"',
    description: 'PingOne returns "Redirect URI mismatch" to the application when the redirect_uri does not match a configured Redirect URI (including wildcard and loopback rules). In the PingOne Node.js tutorial the same cause shows as "The request could not be completed. One or more validation errors were in the request."',
    messagePatterns: ["redirect uri mismatch", "one or more validation errors were in the request"],
    causes: [
      "The redirect_uri sent by the app is not one of the application's Redirect URIs.",
      "A wildcard pattern does not match (only one * is allowed per URI, in the path/query portion; fragments are not allowed).",
      "The app's own setting (for example an env file value) differs from PingOne by even a character."
    ],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Open the application and make sure its Redirect URIs property contains the exact redirect_uri the app sends.",
        menuPath: "Applications > Applications > (select the application) > Configuration tab > Redirect URIs",
        pathConfirmed: true,
        sourceUrl: P1_NODE_TUTORIAL
      },
      {
        side: "sp",
        action: "Make the app's configured redirect URI match the PingOne value exactly.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["ping-logs", "har-chrome"],
    sourceUrl: P1_REDIRECT_URIS,
    verification: "vendor-docs",
    unconfirmed: 'The "validation errors" text is documented only in the Node.js tutorial and is generic, so it can have other causes. The Redirect URIs page itself gives no menu path; the path comes from the tutorial.'
  },
  {
    code: "ping:msg:p1-user-denied-application-access",
    codeKind: "message-only",
    idp: "ping",
    protocol: "both",
    title: "PingOne: user denied access to an application (group membership policy)",
    description: 'When groups are applied to a PingOne application, users who do not satisfy its Group Membership Policy are denied; the denial is recorded in the audit log as the event type "User Access Denied".',
    messagePatterns: ["user access denied"],
    causes: [
      "The application has applied groups and the user is not in any (or not in all, depending on the policy) of them.",
      "A group applied to the application was removed from the environment, so its members lost access."
    ],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Edit the application's Group Membership Policy: add the user's group to Applied Groups, and check whether the policy requires any applied group or all of them.",
        menuPath: "Applications > Applications > (select the application) > Access tab > Pencil icon > Group Membership Policy",
        pathConfirmed: true
      },
      {
        side: "idp",
        action: 'Confirm the denial by filtering the audit log for the event type "User Access Denied".',
        menuPath: "Monitoring > Audit",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: false,
    evidenceIfUnsolved: ["ping-logs"],
    sourceUrl: P1_ACCESS_CONTROL,
    verification: "vendor-docs",
    unconfirmed: "The cited page does not say what message or page the denied user sees; the pattern is the audit event name, not user-facing text."
  },
  {
    code: "AUTHZ_001",
    codeKind: "vendor-code",
    idp: "ping",
    protocol: "saml",
    title: "PingOne for Enterprise: AUTHZ_001 user is not in an authorized group",
    description: "Access denied because the user is not in a group authorized for the application.",
    messagePatterns: [],
    causes: ["The user does not belong to an authorized group."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      { side: "idp", action: "Confirm the user belongs to an authorized group for the application.", pathConfirmed: true }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["ping-logs"],
    sourceUrl: P14E_ERRORS,
    verification: "vendor-docs",
    unconfirmed: P14E_NOTE
  },
  {
    code: "REQ_001",
    aliases: ["REQ_009"],
    codeKind: "vendor-code",
    idp: "ping",
    protocol: "saml",
    title: "PingOne for Enterprise: REQ_001 / REQ_009 connection is disabled or missing",
    description: "REQ_001: the connection for the idpid/saasid is disabled or missing. REQ_009: the connection for the SP entityid/idpid is disabled or missing.",
    messagePatterns: [],
    causes: ["Registration is incomplete, or the connection configured in PingOne is disabled."],
    fixSide: "idp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Confirm registration is complete and the connection configured in PingOne is enabled.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["ping-logs", "saml-tracer"],
    sourceUrl: P14E_ERRORS,
    verification: "vendor-docs",
    unconfirmed: P14E_NOTE
  },
  {
    code: "SAML_005",
    codeKind: "vendor-code",
    idp: "ping",
    protocol: "saml",
    title: "PingOne for Enterprise: SAML_005 no application (saasid) in the SAML response",
    description: "PingOne cannot find the application (saasid) for the SAML response it received.",
    messagePatterns: [],
    causes: ["The saasid was sent neither as a RelayState value nor as an ACS URL parameter."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Have the upstream IdP send the saasid as a RelayState value or as an ACS URL parameter.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["saml-tracer", "ping-logs"],
    sourceUrl: P14E_ERRORS,
    verification: "vendor-docs",
    unconfirmed: P14E_NOTE
  },
  {
    code: "SAML_200",
    aliases: ["SAML_214"],
    codeKind: "vendor-code",
    idp: "ping",
    protocol: "saml",
    title: "PingOne for Enterprise: SAML_200 / SAML_214 signature or signing certificate mismatch",
    description: "SAML_200: invalid signature. SAML_214: the certificate in the assertion does not match the configuration.",
    messagePatterns: [],
    causes: ["The signing certificate used by the IdP differs from the one uploaded to PingOne."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Make the IdP's signing certificate match the certificate uploaded to PingOne.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["saml-tracer", "ping-logs"],
    sourceUrl: P14E_ERRORS,
    verification: "vendor-docs",
    unconfirmed: P14E_NOTE
  },
  {
    code: "SAML_202",
    codeKind: "vendor-code",
    idp: "ping",
    protocol: "saml",
    title: "PingOne for Enterprise: SAML_202 invalid issuer",
    description: "The issuer in the assertion does not match the IdP entityid configured in PingOne.",
    messagePatterns: [],
    causes: ["The IdP entityid configured in PingOne differs from the issuer the IdP sends."],
    fixSide: "idp-or-sp",
    severity: "HIGH",
    fixSteps: [
      {
        side: "idp",
        action: "Make the IdP entityid configured in PingOne match the issuer in the assertion.",
        pathConfirmed: true
      }
    ],
    solvableFromScreenshot: true,
    evidenceIfUnsolved: ["saml-tracer", "ping-logs"],
    sourceUrl: P14E_ERRORS,
    verification: "vendor-docs",
    unconfirmed: P14E_NOTE
  }
];

// packages/core/dist/catalog/index.js
var CATALOG = [
  ...ENTRA_ENTRIES,
  ...OKTA_ENTRIES,
  ...GOOGLE_ENTRIES,
  ...ADFS_ENTRIES,
  ...PING_ENTRIES,
  ...SAML_ENTRIES
];
var VENDOR_IDPS = ["entra", "okta", "google", "adfs", "ping"];
var keysOf = (e) => [e.code, ...e.aliases ?? []].map((k) => k.toLowerCase());
var INDEX = CATALOG.map((entry2) => ({ entry: entry2, keys: keysOf(entry2) }));
var URN_RE = /urn:oasis:names:tc:SAML:2\.0:status:[A-Za-z]+/gi;
var EVENT_RE = /\bEvent(?:\s+ID)?:?\s*(\d{3,4})\b/gi;
function rank(entry2, idp) {
  if (idp && entry2.idp === idp)
    return 0;
  if (entry2.idp === "saml")
    return 1;
  return 2;
}
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function findEntries(code, idp) {
  const input = code.trim().toLowerCase();
  if (!input)
    return [];
  const hits = [];
  for (const { entry: entry2, keys } of INDEX) {
    if (keys.some((k) => input.startsWith(k) && (input.length === k.length || /\W/.test(input.charAt(k.length)))))
      hits.push(entry2);
  }
  return hits.map((e, i) => ({ e, i })).sort((a, b) => rank(a.e, idp) - rank(b.e, idp) || a.i - b.i).map((x) => x.e);
}
function normaliseCode(c) {
  if (/^(AADSTS|MSIS)\d+$/i.test(c) || /^E0000\d{3}$/i.test(c))
    return c.toUpperCase();
  return c;
}
var VENDOR_CODES = VENDOR_IDPS.flatMap((idp) => {
  const re = IDP_INFO[idp].codePattern;
  if (!re)
    return [];
  const flags = re.flags.replace("g", "");
  return [{ idp, all: new RegExp(re.source, `${flags}g`), any: new RegExp(re.source, flags), whole: new RegExp(`^(?:${re.source})$`, flags) }];
});
var TEXT_CODES = /* @__PURE__ */ new Map();
for (const { entry: entry2, keys } of INDEX) {
  if (entry2.codeKind !== "oauth-error" && entry2.codeKind !== "vendor-code")
    continue;
  for (const key of keys) {
    if (TEXT_CODES.has(key))
      continue;
    TEXT_CODES.set(key, { code: normaliseCode(entry2.code), word: /^\w*/.exec(key)[0], re: new RegExp(`(?<![\\w])${escapeRe(key)}(?![\\w])`, "gi") });
  }
}
var WORDS_RE = new RegExp(`\\w{${Math.min(...[...TEXT_CODES.values()].map((c) => c.word.length))},}`, "g");
function extractErrorCodes(text) {
  const found = [];
  for (const { all } of VENDOR_CODES) {
    for (const m of text.matchAll(all))
      found.push({ index: m.index, code: normaliseCode(m[0]) });
  }
  for (const m of text.matchAll(URN_RE)) {
    const canonical = CATALOG.find((e) => e.code.toLowerCase() === m[0].toLowerCase());
    found.push({ index: m.index ?? 0, code: canonical ? canonical.code : m[0] });
  }
  for (const m of text.matchAll(EVENT_RE)) {
    const code = `Event ${m[1]}`;
    if (CATALOG.some((e) => e.code === code))
      found.push({ index: m.index ?? 0, code });
  }
  const words = new Set(text.match(WORDS_RE)?.map((w) => w.toLowerCase()));
  for (const { code, word, re } of TEXT_CODES.values()) {
    if (!words.has(word))
      continue;
    for (const m of text.matchAll(re))
      found.push({ index: m.index, code });
  }
  found.sort((a, b) => a.index - b.index);
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const f of found) {
    const key = f.code.toLowerCase();
    if (seen.has(key))
      continue;
    seen.add(key);
    out.push(f.code);
  }
  return out;
}
function matchMessage(text, idp) {
  const lower = text.toLowerCase();
  const scored = [];
  CATALOG.forEach((e, i) => {
    if (idp && e.idp !== idp && e.idp !== "saml")
      return;
    let len = 0;
    for (const p of e.messagePatterns) {
      if (p && lower.includes(p) && p.length > len)
        len = p.length;
    }
    if (len > 0)
      scored.push({ e, len, i });
  });
  return scored.sort((a, b) => b.len - a.len || a.i - b.i).map((x) => x.e);
}
function hostMatches(host, suffix) {
  const s = suffix.toLowerCase();
  if (s.startsWith("."))
    return host.endsWith(s) || host === s.slice(1);
  return host === s || host.endsWith("." + s);
}
function detectByCode(code) {
  if (!code)
    return null;
  return VENDOR_CODES.find((v) => v.any.test(code))?.idp ?? null;
}
function vendorOfCode(code) {
  const c = code.trim();
  return VENDOR_CODES.find((v) => v.whole.test(c))?.idp ?? null;
}
function detectIdp(facts) {
  const raw = facts.url?.trim();
  if (raw) {
    let parsed = null;
    try {
      parsed = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
    } catch {
      parsed = null;
    }
    if (parsed) {
      const host = parsed.hostname.toLowerCase();
      for (const id of VENDOR_IDPS) {
        if (IDP_INFO[id].hostSuffixes.some((s) => hostMatches(host, s)))
          return { idp: id, source: "url" };
      }
      const path2 = parsed.pathname.toLowerCase();
      for (const id of VENDOR_IDPS) {
        if (IDP_INFO[id].pathHints.some((h) => path2.includes(h.toLowerCase())))
          return { idp: id, source: "url" };
      }
    }
  }
  const byCode = detectByCode(facts.code);
  return byCode ? { idp: byCode, source: "code" } : null;
}
function getEvidence(kind) {
  return EVIDENCE.find((e) => e.kind === kind);
}

// packages/core/dist/validators/error-codes.js
var AFFECTED = {
  idp: "idp",
  sp: "sp",
  network: "network",
  "idp-or-sp": "config",
  user: "unknown"
};
function toErrorCodeInfo(entry2) {
  const info = {
    protocol: entry2.protocol,
    description: entry2.description,
    commonCauses: [...entry2.causes],
    remediation: entry2.fixSteps.map((s) => {
      let line = s.action;
      if (s.menuPath)
        line += ` (${s.menuPath})`;
      if (!s.pathConfirmed)
        line += ` [menu path not confirmed in vendor docs: ${s.note ?? "no detail recorded"}]`;
      return line;
    }),
    affectedSystem: AFFECTED[entry2.fixSide],
    severity: entry2.severity,
    code: entry2.code,
    idp: entry2.idp,
    title: entry2.title,
    fixSide: entry2.fixSide,
    sourceUrl: entry2.sourceUrl,
    verification: entry2.verification
  };
  if (entry2.unconfirmed !== void 0)
    info.unconfirmed = entry2.unconfirmed;
  return info;
}
function lookupErrorCode(code, idp) {
  let hits = findEntries(code, idp);
  if (idp)
    hits = hits.filter((e) => e.codeKind !== "oauth-error" && e.codeKind !== "message-only" || e.idp === idp || e.idp === "saml");
  const entry2 = hits[0];
  return entry2 ? toErrorCodeInfo(entry2) : null;
}
function idpsWithCode(code) {
  return [...new Set(findEntries(code).map((e) => e.idp))];
}

// packages/core/dist/tools/report-tool.js
function handleLookupErrorCode(input) {
  const code = input["code"];
  if (typeof code !== "string" || !code.trim()) {
    return { success: false, error: "'code' must be a non-empty string" };
  }
  const idpRaw = input["idp"];
  const IDPS2 = ["entra", "okta", "google", "adfs", "ping"];
  if (idpRaw !== void 0 && !(typeof idpRaw === "string" && IDPS2.includes(idpRaw))) {
    return { success: false, error: "'idp' must be one of entra, okta, google, adfs, ping" };
  }
  const info = lookupErrorCode(code.trim(), idpRaw);
  const owners = !info && idpRaw !== void 0 ? idpsWithCode(code.trim()) : [];
  if (!info && owners.length > 0) {
    return {
      success: true,
      data: {
        found: false,
        code: code.trim(),
        message: `The catalog has no ${idpRaw} entry for "${code.trim()}". Entries exist for ${owners.join(", ")}, but they are not returned because their steps apply to those IdPs.`,
        hint: "Check this IdP's own error reference documentation."
      }
    };
  }
  if (!info) {
    return {
      success: true,
      data: {
        found: false,
        code: code.trim(),
        message: `No entry found for "${code.trim()}". This may be an uncommon or IdP-specific code.`,
        hint: "Try searching the vendor's error reference documentation directly."
      }
    };
  }
  return { success: true, data: { found: true, ...info } };
}
function handleGenerateDiagnosisReport(input) {
  const rawIssues = input["issues"];
  const summary = input["summary"];
  const protocol = input["protocol"];
  if (!Array.isArray(rawIssues)) {
    return { success: false, error: "'issues' must be an array" };
  }
  if (typeof summary !== "string") {
    return { success: false, error: "'summary' must be a string" };
  }
  const VALID_SEVERITIES = /* @__PURE__ */ new Set(["CRITICAL", "HIGH", "MEDIUM", "LOW"]);
  const VALID_SYSTEMS = /* @__PURE__ */ new Set(["idp", "sp", "network", "config", "unknown"]);
  const issues = rawIssues.map((raw, i) => {
    if (typeof raw !== "object" || raw === null) {
      throw new Error(`Issue at index ${i} must be an object`);
    }
    const r = raw;
    const severity = VALID_SEVERITIES.has(String(r["severity"])) ? String(r["severity"]) : "MEDIUM";
    const affectedSystem = VALID_SYSTEMS.has(String(r["affectedSystem"])) ? String(r["affectedSystem"]) : "unknown";
    return {
      severity,
      title: String(r["title"] ?? "Untitled issue"),
      detail: String(r["detail"] ?? ""),
      affectedSystem,
      remediation: Array.isArray(r["remediation"]) ? r["remediation"].map(String) : []
    };
  });
  const ORDER = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
  issues.sort((a, b) => ORDER[a.severity] - ORDER[b.severity]);
  const report = {
    summary,
    protocol: protocol === "saml" || protocol === "oidc" ? protocol : "unknown",
    issues,
    toolCallsUsed: [],
    // filled in by the agent loop
    rawFindings: {}
    // filled in by the agent loop
  };
  return { success: true, data: report };
}

// packages/core/dist/tools/summaries.js
var OAUTH_ERROR_CODES = /* @__PURE__ */ new Set([
  "invalid_request",
  "unauthorized_client",
  "access_denied",
  "unsupported_response_type",
  "invalid_scope",
  "server_error",
  "temporarily_unavailable",
  "invalid_client",
  "invalid_grant",
  "unsupported_grant_type",
  "invalid_token",
  "insufficient_scope",
  "interaction_required",
  "login_required",
  "account_selection_required",
  "consent_required",
  "invalid_request_uri",
  "invalid_request_object",
  "request_not_supported",
  "request_uri_not_supported",
  "registration_not_supported",
  "authorization_pending",
  "slow_down",
  "expired_token"
]);
var STATUS_URN = /^urn:oasis:names:tc:SAML:2\.0:status:[A-Za-z]+$/i;
var CATALOG_KEYS = new Set(CATALOG.flatMap((e) => [e.code, ...e.aliases ?? []]).map((k) => k.toLowerCase()));
function isKnownCodeShape(text) {
  const t = text.trim();
  if (!t)
    return false;
  return CATALOG_KEYS.has(t.toLowerCase()) || vendorOfCode(t) !== null || STATUS_URN.test(t) || OAUTH_ERROR_CODES.has(t);
}
function summarizeArtifact(a, m) {
  switch (a.type) {
    case "saml_assertion_b64":
    case "saml_response_xml": {
      const xml = a.type === "saml_assertion_b64" ? decodeBase64Saml(a.content) : a.content;
      const p = maskSamlParsed(parseSamlXml(xml), m);
      return {
        kind: p.type,
        issuer: p.issuer,
        statusCode: p.statusCode,
        destination: p.destination,
        isSigned: p.isSigned,
        assertions: p.assertions.map((s) => ({
          issuer: s.issuer,
          nameId: s.subject.nameId,
          nameIdFormat: s.subject.nameIdFormat,
          audiences: s.conditions.audiences,
          notBefore: s.conditions.notBefore,
          notOnOrAfter: s.conditions.notOnOrAfter,
          attributeNames: Object.keys(s.attributes),
          isSigned: s.isSigned
        })),
        parseErrors: p.parseErrors
      };
    }
    case "idp_metadata_xml": {
      const p = parseIdpMetadata(a.content);
      return {
        entityId: p.entityId,
        ssoServices: p.ssoServices.map((s) => ({ binding: s.binding, location: s.location })),
        nameIdFormats: p.nameIdFormats,
        certificateCount: p.certificates.length,
        wantAuthnRequestsSigned: p.wantAuthnRequestsSigned
      };
    }
    case "sp_metadata_xml": {
      const p = parseSpMetadata(a.content);
      return {
        entityId: p.entityId,
        acsServices: p.acsServices.map((s) => ({ binding: s.binding, location: s.location })),
        nameIdFormats: p.nameIdFormats,
        certificateCount: p.certificates.length,
        wantAssertionsSigned: p.wantAssertionsSigned
      };
    }
    case "jwt_token": {
      const d = decodeJwt(a.content);
      const sub = d.payload.sub;
      return {
        header: { alg: d.header.alg, typ: d.header.typ, kid: d.header.kid },
        iss: d.payload.iss,
        aud: d.payload.aud,
        exp: d.payload.exp,
        iat: d.payload.iat,
        nbf: d.payload.nbf,
        isExpired: d.isExpired,
        sub: typeof sub === "string" ? m.token("user", sub) : sub,
        claimNames: Object.entries(d.payload).filter(([, v]) => v !== null && v !== void 0).map(([k]) => k)
      };
    }
    case "error_code": {
      const t = a.content.trim();
      if (isKnownCodeShape(t))
        return { code: m.text(t) };
      const codes = extractErrorCodes(t);
      for (const word of t.match(/[a-z]+(?:_[a-z]+)+/g) ?? []) {
        if (OAUTH_ERROR_CODES.has(word) && !codes.includes(word))
          codes.push(word);
      }
      return {
        length: t.length,
        note: "Short text; not shown. If it is an error code, pass it to lookup_error_code.",
        ...codes.length > 0 ? { errorCodes: codes } : {}
      };
    }
    default:
      if (looksLikeHar(a.content)) {
        return { kind: "har", note: "HAR capture; content not shown. Call extract_from_har with this artifact_id." };
      }
      return {
        lines: a.content.split(/\r?\n/).length,
        note: "Type not recognised; content not shown."
      };
  }
}

// packages/core/dist/tools/load-artifact.js
var loadArtifactTool = {
  definition: {
    name: "load_artifact",
    description: "Load a local SSO artifact file (SAML response, metadata XML, JWT, base64 assertion) by absolute path. The raw content stays on this machine. Returns an artifact_id to pass to the other tools, the detected type and a masked summary.",
    input_schema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Absolute path to a local file (max 10 MB). Relative paths and ~ are refused."
        }
      },
      required: ["path"]
    }
  },
  handler: async (input, ctx) => {
    const filePath = input["path"];
    if (typeof filePath !== "string" || !filePath.trim()) {
      return { success: false, error: "'path' must be a non-empty string" };
    }
    try {
      const a = await ctx.session.loadFile(filePath);
      let summary;
      try {
        summary = summarizeArtifact(a, ctx.session.masker);
      } catch {
        summary = { note: "Could not summarize this file; pass artifact_id to a parse tool." };
      }
      return {
        success: true,
        data: {
          artifact_id: a.id,
          type: a.type,
          path: a.path,
          sizeBytes: a.sizeBytes,
          summary,
          hint: "Pass artifact_id to the other tools instead of pasting content."
        }
      };
    } catch (err) {
      if (err instanceof ArtifactLoadError)
        return { success: false, error: err.message };
      throw err;
    }
  }
};

// packages/core/dist/validators/value-compare.js
var strip = (s) => s.replace(/\s+/g, "");
function compareValues(expected, actual) {
  if (expected === actual)
    return "exact";
  if (expected.toLowerCase() === actual.toLowerCase())
    return "case_only";
  const e = strip(expected);
  const a = strip(actual);
  if (e === a)
    return "whitespace_only";
  if (e.toLowerCase() === a.toLowerCase())
    return "case_and_whitespace";
  return "different";
}
var EMAIL = /^([^@\s]+)@([^@\s]+)$/;
function compareIdentity(expected, actual) {
  const base = compareValues(expected, actual);
  if (base !== "different")
    return base;
  const e = EMAIL.exec(strip(expected).toLowerCase());
  const a = EMAIL.exec(strip(actual).toLowerCase());
  if (!e || !a)
    return "different";
  if (e[1] === a[1])
    return "same_local_part_different_domain";
  if (e[2] === a[2])
    return "different_user_same_domain";
  return "different";
}

// packages/core/dist/tools/check-identity-values.js
var AMBIGUOUS = "ambiguous_masked_input";
var UNKNOWN = "unknown_masked_input";
var UNKNOWN_VERDICT = "A masked value was not recognised in this session; reload the artifact or pass the raw value.";
var MASK_TOKEN_RE = /^(user|person|group|role|ip|phone|value)_[0-9a-f]{8}$/;
var MASKED_EMAIL_RE = /^.\*\*\*@/;
function isUnknownMasked(input, m, r) {
  return m.enabled && !r.ambiguous && r.value === input && (MASK_TOKEN_RE.test(input) || MASKED_EMAIL_RE.test(input));
}
function attrLabel(name) {
  return /^\d+(\.\d+)+$/.test(name) ? `urn:oid:${name}` : name;
}
var RANK = ["exact", "case_only", "whitespace_only", "case_and_whitespace", "different"];
var MATCH_WORDS = {
  case_only: "only by letter case",
  whitespace_only: "only by whitespace",
  case_and_whitespace: "only by letter case and whitespace"
};
function best(expected, present) {
  let result = "different";
  for (const p of present) {
    const m = compareValues(expected, p);
    if (RANK.indexOf(m) < RANK.indexOf(result))
      result = m;
  }
  return result;
}
function userVerdict(label, m) {
  switch (m) {
    case "exact":
      return `Expected user matches ${label} exactly.`;
    case "case_only":
    case "whitespace_only":
    case "case_and_whitespace":
      return `Expected user differs from ${label} ${MATCH_WORDS[m]}.`;
    case "same_local_part_different_domain":
      return `Expected user has the same local part as ${label} but a different domain.`;
    case "different_user_same_domain":
      return `Expected user has the same domain as ${label} but a different local part.`;
    case "different":
      return `Expected user does not match ${label}.`;
    case AMBIGUOUS:
      return `Expected user is a masked value that matches more than one real value; pass the raw value instead (compared to ${label}).`;
    case UNKNOWN:
      return null;
  }
}
function groupVerdict(token, source, m) {
  switch (m) {
    case "exact":
      return null;
    case "missing":
      return `Group ${token} is missing from the '${source}' attribute.`;
    case "case_only":
    case "whitespace_only":
    case "case_and_whitespace":
      return `Group ${token} matches the '${source}' attribute ${MATCH_WORDS[m]}.`;
    case AMBIGUOUS:
      return `Group ${token} is a masked value that matches more than one real value; pass the raw value instead.`;
    case UNKNOWN:
      return null;
    default:
      return null;
  }
}
function groupsOf(expectedGroups, source, present, m, verdicts, unknownSeen) {
  const expected = expectedGroups.map((raw) => {
    const r = m.resolve(raw);
    const unknown2 = isUnknownMasked(raw, m, r);
    if (unknown2)
      unknownSeen.value = true;
    const token = unknown2 || r.value !== raw || r.ambiguous ? raw : m.token("group", r.value);
    const match = unknown2 ? UNKNOWN : r.ambiguous ? AMBIGUOUS : /* @__PURE__ */ ((x) => x === "different" ? "missing" : x)(best(r.value, present));
    const v = source === null ? null : groupVerdict(token, source, match);
    if (v)
      verdicts.push(v);
    return { group: token, match, raw: r.ambiguous ? null : r.value };
  });
  const unmatched = present.filter((p) => !expected.some((e) => e.raw !== null && compareValues(e.raw, p) !== "different")).length;
  if (source === null)
    verdicts.push("No group attribute or claim was found to compare against.");
  return {
    source,
    expected: expected.map(({ group, match }) => ({ group, match })),
    presentCount: present.length,
    unmatchedPresentCount: unmatched
  };
}
function strings(v) {
  if (typeof v === "string")
    return [v];
  if (Array.isArray(v))
    return v.filter((x) => typeof x === "string");
  return [];
}
var checkIdentityValuesTool = {
  definition: {
    name: "check_identity_values",
    description: "Compare the identity values in a SAML response or JWT with what the application expects (user, groups), using the raw values locally. Returns verdicts such as 'differs only by letter case' or 'group is missing', never the values themselves. Expected values may be raw or masked tokens seen in earlier results.",
    input_schema: {
      type: "object",
      properties: {
        content: {
          type: "string",
          description: "Pasted SAML XML, base64 SAML or JWT. Prefer artifact_id or path so raw data stays local."
        },
        ...ARTIFACT_INPUT_PROPERTIES,
        expectedUser: {
          type: "string",
          description: "The user identifier the application expects (raw value or masked token)."
        },
        expectedGroups: {
          type: "array",
          items: { type: "string" },
          description: "Group or role values the application's role mapping expects (raw values or masked tokens)."
        },
        groupAttribute: {
          type: "string",
          description: "Attribute (SAML) or claim (OIDC) that carries the groups. Detected when omitted."
        }
      }
    }
  },
  handler: async (input, ctx) => {
    const r = await resolveArtifactInput(input, ctx, "content");
    if ("error" in r)
      return { success: false, error: r.error };
    const m = ctx.session.masker;
    const expectedUserRaw = input["expectedUser"];
    const expectedUser = typeof expectedUserRaw === "string" && expectedUserRaw !== "" ? m.resolve(expectedUserRaw) : null;
    const expectedGroups = Array.isArray(input["expectedGroups"]) ? input["expectedGroups"].filter((g) => typeof g === "string") : [];
    const groupAttribute = typeof input["groupAttribute"] === "string" && input["groupAttribute"] !== "" ? input["groupAttribute"] : null;
    const wantGroups = expectedGroups.length > 0 || groupAttribute !== null;
    const verdicts = [];
    const unknownSeen = { value: false };
    const out = {};
    const facts = { userCandidates: [], groupSource: null, groupValues: [] };
    if (r.artifact.type === "jwt_token") {
      const d = decodeJwt(r.content.trim());
      if (d.decodeError !== null) {
        return { success: false, error: `Artifact is not a decodable JWT: ${d.decodeError.split(": ")[0]}` };
      }
      out["protocol"] = "oidc";
      const claims = d.payload;
      for (const k of ["sub", "email", "upn", "preferred_username", "unique_name"]) {
        for (const v of strings(claims[k]))
          facts.userCandidates.push({ comparedTo: k, value: v });
      }
      const names = groupAttribute !== null ? [groupAttribute] : ["groups", "roles"];
      const found = names.find((n) => strings(claims[n]).length > 0);
      facts.groupSource = found ?? (groupAttribute !== null ? groupAttribute : null);
      facts.groupValues = found ? strings(claims[found]) : [];
    } else if (r.artifact.type === "saml_response_xml" || r.artifact.type === "saml_assertion_b64") {
      let xml;
      try {
        xml = r.artifact.type === "saml_assertion_b64" ? decodeBase64Saml(r.content) : r.content;
      } catch (err) {
        return { success: false, error: `Base64 decode failed: ${String(err)}` };
      }
      const parsed = parseSamlXml(xml);
      const assertion = parsed.assertions[0];
      out["protocol"] = "saml";
      const attrs = assertion?.attributes ?? {};
      const subject = assertion?.subject;
      let actual = null;
      let hasWs = false;
      if (subject?.nameId != null) {
        const rawText = /<(?:[\w.-]+:)?NameID\b[^>]*>([\s\S]*?)<\/(?:[\w.-]+:)?NameID>/.exec(xml)?.[1] ?? "";
        const lead = /^\s*/.exec(rawText)?.[0] ?? "";
        const trail = /\s*$/.exec(rawText)?.[0] ?? "";
        actual = `${lead}${subject.nameId}${trail}`;
        hasWs = lead !== "" || trail !== "";
        facts.userCandidates.push({ comparedTo: "NameID", value: actual });
      }
      const matchesAttributes = [];
      for (const [name, values2] of Object.entries(attrs)) {
        const cls = classifyAttribute(name);
        if (cls === "email" || cls === "user") {
          for (const v of values2)
            facts.userCandidates.push({ comparedTo: name, value: v });
        }
        if (actual !== null && values2.length > 0) {
          const match = best(actual, values2);
          if (match !== "different")
            matchesAttributes.push({ attribute: name, match });
        }
      }
      out["nameId"] = {
        format: subject?.nameIdFormat ?? null,
        hasSurroundingWhitespace: hasWs,
        hasUppercase: actual !== null && /[A-Z]/.test(actual),
        matchesAttributes
      };
      if (hasWs)
        verdicts.push("NameID has leading or trailing whitespace.");
      for (const a of matchesAttributes) {
        verdicts.push(`NameID is fed by attribute '${attrLabel(a.attribute)}' (${a.match.replace(/_/g, " ")} match).`);
      }
      if (groupAttribute !== null) {
        facts.groupSource = groupAttribute;
        facts.groupValues = attrs[groupAttribute] ?? [];
      } else {
        const found = Object.keys(attrs).find((n) => classifyAttribute(n) === "group");
        facts.groupSource = found ?? null;
        facts.groupValues = found ? attrs[found] ?? [] : [];
      }
    } else {
      return {
        success: false,
        error: "Input is not a SAML response, base64 SAML assertion or JWT, so identity values cannot be compared."
      };
    }
    if (expectedUser !== null) {
      const expectedUserUnknown = isUnknownMasked(expectedUserRaw, m, expectedUser);
      if (expectedUserUnknown)
        unknownSeen.value = true;
      const entries = facts.userCandidates.map((c) => {
        const match = expectedUserUnknown ? UNKNOWN : expectedUser.ambiguous ? AMBIGUOUS : compareIdentity(expectedUser.value, c.value);
        const v = userVerdict(c.comparedTo === "NameID" ? "NameID" : `'${attrLabel(c.comparedTo)}'`, match);
        if (v)
          verdicts.push(v);
        return { comparedTo: c.comparedTo, match };
      });
      out["expectedUser"] = entries;
      if (entries.length === 0)
        verdicts.push("No NameID, email or user claim was found to compare the expected user against.");
    }
    if (wantGroups) {
      out["groups"] = groupsOf(expectedGroups, facts.groupSource, facts.groupValues, m, verdicts, unknownSeen);
    }
    if (unknownSeen.value)
      verdicts.push(UNKNOWN_VERDICT);
    return { success: true, data: withArtifact({ ...out, verdicts }, r) };
  }
};

// packages/core/dist/tools/evidence-tool.js
var HAR_KINDS = {
  chrome: "har-chrome",
  firefox: "har-firefox",
  edge: "har-edge",
  safari: "har-safari",
  other: "har-chrome"
};
function harKindFor(browser) {
  return browser ? HAR_KINDS[browser] : "har-chrome";
}
function evidenceFor(opts) {
  const kinds = [];
  if (opts.kind) {
    kinds.push(opts.kind);
  } else if (opts.idp && opts.idp !== "unknown") {
    const log = IDP_INFO[opts.idp].logEvidence;
    if (log)
      kinds.push(log);
    kinds.push("saml-tracer", harKindFor(opts.browser));
  } else if (opts.idp === "unknown" || opts.browser) {
    kinds.push("saml-tracer", harKindFor(opts.browser));
  }
  return kinds.flatMap((k) => EVIDENCE.filter((e) => e.kind === k));
}
var KINDS = EVIDENCE.map((e) => e.kind);
var COLLECT_EVIDENCE_TOOL = {
  definition: {
    name: "collect_evidence_instructions",
    description: "Return step-by-step instructions (from vendor documentation) telling an IT admin how to capture evidence after a failed SSO login: a SAML trace, a HAR file for their browser, or the IdP's own logs. Pass `kind` for one specific item, or `idp` and/or `browser` for the relevant set. With no input, lists the available instructions. Instructions warn that captures contain tokens and personal data.",
    input_schema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: KINDS, description: "A specific evidence instruction to return" },
        idp: {
          type: "string",
          enum: ["entra", "okta", "google", "adfs", "ping", "unknown"],
          description: "The identity provider; returns its log instructions plus SAML trace and HAR"
        },
        browser: {
          type: "string",
          enum: ["chrome", "firefox", "edge", "safari", "other"],
          description: "The browser the user signed in with; selects the HAR instructions"
        }
      }
    }
  },
  handler: (input) => {
    const kind = input["kind"];
    const idp = input["idp"];
    const browser = input["browser"];
    if (!kind && !idp && !browser) {
      return {
        success: true,
        data: { available: EVIDENCE.map((e) => ({ kind: e.kind, title: e.title, whenToUse: e.whenToUse })) }
      };
    }
    return { success: true, data: { instructions: evidenceFor({ kind, idp, browser }) } };
  }
};

// packages/core/dist/tools/triage-tool.js
var clean = (s) => {
  const t = s?.trim();
  return t ? t : void 0;
};
var alt = (e) => ({ code: e.code, idp: e.idp, title: e.title });
var dedupe = (xs) => {
  const seen = /* @__PURE__ */ new Set();
  return xs.filter((x) => {
    const k = x.toLowerCase();
    if (seen.has(k))
      return false;
    seen.add(k);
    return true;
  });
};
var IDP_LOG_KINDS = new Set(Object.values(IDP_INFO).flatMap((i) => i.logEvidence ? [i.logEvidence] : []));
var isGeneric = (e) => e.codeKind === "oauth-error" || e.codeKind === "message-only";
function triageError(facts) {
  const errorCode = clean(facts.error_code);
  const message = clean(facts.message_text);
  const url = clean(facts.url);
  const extracted = dedupe([...errorCode ? extractErrorCodes(errorCode) : [], ...message ? extractErrorCodes(message) : []]);
  const codes = dedupe([...errorCode ? [errorCode] : [], ...extracted]);
  const notes = [];
  let hint = null;
  let hintCode;
  if (facts.idp && facts.idp !== "unknown")
    hint = { idp: facts.idp, source: "input" };
  else {
    hint = url ? detectIdp({ url }) : null;
    if (!hint) {
      for (const c of codes) {
        const byCode = detectIdp({ code: c });
        if (byCode) {
          hint = byCode;
          hintCode = extractErrorCodes(c)[0] ?? c.trim();
          break;
        }
      }
    }
  }
  let entry2;
  let match = "none";
  let confidence = "low";
  let others = [];
  let hits = [];
  let unknownVendorCode = null;
  let otherIdpCode = null;
  for (const c of codes) {
    hits = findEntries(c, hint?.idp);
    if (hint) {
      const h = hint.idp;
      const all = hits;
      hits = hits.filter((e) => !isGeneric(e) || e.idp === h || e.idp === "saml");
      if (hits.length === 0 && all.length > 0 && !otherIdpCode) {
        const first2 = all[0];
        otherIdpCode = {
          code: first2.codeKind === "message-only" ? c.trim() : first2.code,
          idps: [...new Set(all.map((e) => e.idp))],
          oauth: all.some((e) => e.codeKind === "oauth-error")
        };
      }
    }
    if (hits.length > 0) {
      entry2 = hits[0];
      others = hits.slice(1);
      match = "exact";
      confidence = "high";
      break;
    }
    const vendor = vendorOfCode(c);
    if (vendor) {
      unknownVendorCode = { code: c.trim(), idp: vendor };
      break;
    }
  }
  if (!entry2 && !unknownVendorCode && message) {
    const msgHits = matchMessage(message, hint?.idp);
    if (msgHits.length > 0) {
      entry2 = msgHits[0];
      others = msgHits.slice(1);
      match = "message";
      confidence = msgHits.length === 1 ? "medium" : "low";
    }
  }
  let idp = hint?.idp ?? "unknown";
  let idpSource = hint?.source ?? "none";
  let guessed = false;
  if (entry2 && entry2.idp !== "saml") {
    const sharedIdps = new Set(hits.filter((e) => e.idp !== "saml").map((e) => e.idp));
    if (!hint && match === "exact" && (entry2.codeKind === "oauth-error" || sharedIdps.size > 1)) {
      guessed = true;
      confidence = "low";
      notes.push(entry2.codeKind === "oauth-error" ? `${entry2.code} is a standard OAuth error used by many IdPs; the steps shown are ${entry2.idp}-specific.` : `${entry2.code} is used by more than one IdP (${[...sharedIdps].join(", ")}); the steps shown are ${entry2.idp}-specific.`);
    } else if (!hint && match === "message") {
      guessed = true;
      confidence = "low";
      notes.push(`IdP guessed from message text only (${entry2.idp}); confirm which IdP showed this page.`);
    } else {
      if (hint && hint.idp !== entry2.idp) {
        if (match === "exact")
          confidence = "medium";
        if (hint.source === "input") {
          notes.push(`You said the IdP is ${hint.idp}, but code ${entry2.code} belongs to ${entry2.idp}; check which IdP actually showed this error.`);
        } else if (hint.source === "url") {
          notes.push(`The page host suggests ${hint.idp}; code ${entry2.code} is ${entry2.idp} (federation chain?). Check which IdP actually showed this error.`);
        } else {
          notes.push(`Code ${hintCode ?? "(unknown)"} on this page is from ${IDP_INFO[hint.idp].name}; code ${entry2.code} is from ${IDP_INFO[entry2.idp].name}. Check which IdP showed this error.`);
        }
      }
      if (!(hint && hint.idp === entry2.idp))
        idpSource = "entry";
      idp = entry2.idp;
    }
  }
  if (guessed) {
    idp = "unknown";
    idpSource = "none";
  }
  const evidenceIdp = idp === "saml" || idp === "unknown" ? "unknown" : idp;
  if (!entry2) {
    if (unknownVendorCode) {
      notes.push(`Code ${unknownVendorCode.code} is not in the catalog; check ${IDP_INFO[unknownVendorCode.idp].errorReferenceUrl}`);
    } else if (otherIdpCode && hint) {
      const info = IDP_INFO[hint.idp];
      notes.push(`${otherIdpCode.code} is ${otherIdpCode.oauth ? "a standard OAuth error code" : "another IdP's error code"}; the catalog has no ${info.name} entry for it (entries exist for ${otherIdpCode.idps.join(", ")}, not shown because they apply to other IdPs). Check ${info.errorReferenceUrl}.`);
    } else {
      const noteCode = extracted[0] ?? errorCode;
      if (noteCode) {
        const ref = evidenceIdp !== "unknown" ? IDP_INFO[evidenceIdp].errorReferenceUrl : void 0;
        notes.push(ref ? `Code ${noteCode} is not in the catalog; check ${ref}` : `Code ${noteCode} is not in the catalog and the IdP is unknown; identify the IdP, then check its error reference.`);
      }
    }
  }
  const solvableNow = !!entry2 && confidence === "high" && entry2.solvableFromScreenshot;
  let reason;
  if (!entry2)
    reason = "No catalog entry matches the facts given, so no cause or fix is stated; collect the evidence below.";
  else if (solvableNow)
    reason = `Exact match for ${entry2.code}, and the vendor documentation gives a fix that does not need more evidence.`;
  else if (guessed && match === "exact")
    reason = `${entry2.code} is used by more than one IdP and the IdP is not known, so confirm which IdP showed this page before using the steps.`;
  else if (confidence !== "high")
    reason = `The match for ${entry2.code} is ${match === "exact" ? "uncertain because of an IdP conflict" : "from the message text only"}, so confirm it with the evidence below.`;
  else
    reason = `${entry2.code} usually needs evidence from logs or a capture to find the specific cause.`;
  let kinds = [];
  if (!solvableNow) {
    const fromEntry = (entry2?.evidenceIfUnsolved ?? []).flatMap((k) => {
      const e = getEvidence(k);
      return e ? [e] : [];
    });
    let list;
    if (guessed) {
      list = [...evidenceFor({ idp: "unknown", browser: facts.browser }), ...fromEntry.filter((e) => !IDP_LOG_KINDS.has(e.kind))];
    } else {
      list = fromEntry.length > 0 ? fromEntry : evidenceFor({ idp: evidenceIdp, browser: facts.browser });
    }
    kinds = list.map((e) => facts.browser && e.kind.startsWith("har-") ? harKindFor(facts.browser) : e.kind);
  }
  const nextEvidence = [];
  for (const k of new Set(kinds)) {
    const e = getEvidence(k);
    if (e)
      nextEvidence.push(e);
  }
  const identifiers = {};
  const correlationId = clean(facts.correlation_id);
  const timestamp = clean(facts.timestamp);
  if (correlationId)
    identifiers.correlationId = correlationId;
  if (timestamp)
    identifiers.timestamp = timestamp;
  if ((correlationId || timestamp) && evidenceIdp !== "unknown") {
    const logKind = IDP_INFO[evidenceIdp].logEvidence;
    const logEv = logKind ? getEvidence(logKind) : void 0;
    if (logKind && logEv) {
      identifiers.howToUse = `Search the ${logEv.title} for this ID/time; see nextEvidence or collect_evidence_instructions kind ${logKind}.`;
    }
  }
  if (entry2?.verification === "vendor-docs")
    notes.push("Fix steps are from vendor documentation and not yet verified in a live tenant.");
  if (entry2?.fixSteps.some((s) => !s.pathConfirmed))
    notes.push("Some fix steps have a menu path that is not confirmed in the vendor documentation; say so when relaying them.");
  const result = {
    match,
    confidence,
    idp,
    idpSource,
    alternatives: others.slice(0, 3).map(alt),
    causes: entry2 ? [...entry2.causes] : [],
    fixSide: entry2 ? entry2.fixSide : "unknown",
    fixSteps: entry2 ? entry2.fixSteps.map((s) => ({ ...s })) : [],
    solvableNow,
    reason,
    nextEvidence,
    identifiers,
    notes
  };
  if (entry2) {
    result.code = entry2.code;
    result.entry = structuredClone(entry2);
    result.sourceUrl = entry2.sourceUrl;
    result.verification = entry2.verification;
    if (entry2.unconfirmed)
      result.unconfirmed = entry2.unconfirmed;
  }
  return result;
}
var TRIAGE_ERROR_TOOL = {
  definition: {
    name: "triage_error",
    description: "Call this with facts read from a screenshot of an SSO error page (error code, message text, page URL, correlation/request ID, timestamp, IdP, browser). Returns the matching catalog entry with causes, who must fix it and fix steps, or says what evidence to collect when the error cannot be solved from the screenshot. Use the result's fix steps verbatim and its verification label; never add causes or menu paths of your own.",
    input_schema: {
      type: "object",
      properties: {
        error_code: { type: "string", description: "Error code shown on the page, e.g. AADSTS50105" },
        message_text: { type: "string", description: "Error message text from the page, copied as shown" },
        url: { type: "string", description: "URL or host of the error page" },
        correlation_id: { type: "string", description: "Correlation, request or trace ID shown on the page" },
        timestamp: { type: "string", description: "Timestamp shown on the error page" },
        idp: {
          type: "string",
          enum: ["entra", "okta", "google", "adfs", "ping", "unknown"],
          description: "The identity provider, if known"
        },
        browser: {
          type: "string",
          enum: ["chrome", "firefox", "edge", "safari", "other"],
          description: "The browser the user signed in with"
        }
      }
    }
  },
  handler: (input) => {
    const s = (k) => typeof input[k] === "string" ? input[k] : void 0;
    if (!clean(s("error_code")) && !clean(s("message_text")) && !clean(s("url"))) {
      return { success: false, error: "Provide at least one of error_code, message_text or url." };
    }
    const facts = {};
    for (const k of ["error_code", "message_text", "url", "correlation_id", "timestamp"]) {
      const v = s(k);
      if (v !== void 0)
        facts[k] = v;
    }
    if (input["idp"] !== void 0)
      facts.idp = input["idp"];
    if (input["browser"] !== void 0)
      facts.browser = input["browser"];
    return { success: true, data: triageError(facts) };
  }
};

// packages/core/dist/har/extract.js
import { inflateRawSync } from "node:zlib";
var HarParseError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "HarParseError";
  }
};
var MAX_SAML_BYTES = 1024 * 1024;
var MAX_TOTAL_RAW_BYTES = 50 * 1024 * 1024;
var MAX_ITEMS = 200;
var MAX_BODY_SCAN_CHARS = 2 * 1024 * 1024;
var JWT_RE = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/;
var VENDOR_CODE_RE = /^(AADSTS\d+|MSIS\d{4}|E\d{7})$/i;
var KEEP_PARAMS = /* @__PURE__ */ new Set([
  "client_id",
  "response_type",
  "response_mode",
  "scope",
  "prompt",
  "error",
  "sigalg",
  "wa",
  "wtrealm"
]);
var URL_PARAMS = /* @__PURE__ */ new Set(["redirect_uri", "post_logout_redirect_uri"]);
var OAUTH_CONTEXT_PARAMS = ["state", "session_state", "iss", "token_type", "expires_in", "grant_type"];
var isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var str = (v) => typeof v === "string" ? v : void 0;
function toParams(entries) {
  const out = /* @__PURE__ */ new Map();
  for (const [k, v] of entries) {
    const key = k.toLowerCase();
    const list = out.get(key) ?? [];
    if (k === key || k === "SAMLResponse" || k === "SAMLRequest")
      list.unshift(v);
    else
      list.push(v);
    out.set(key, list);
  }
  return out;
}
var first = (p, k) => p.get(k)?.[0];
function safeDecode3(v) {
  try {
    return decodeURIComponent(v.replace(/\+/g, " "));
  } catch {
    return v;
  }
}
function parseUrl(raw, base) {
  try {
    return base ? new URL(raw, base) : new URL(raw);
  } catch {
    return null;
  }
}
var isWeb = (u) => u.protocol === "http:" || u.protocol === "https:";
var endpointOf = (u) => `${u.protocol}//${u.host}${u.pathname}`.replace(/\/$/, "").toLowerCase();
function urlParamSets(raw, querySource, fragSource) {
  const u = parseUrl(raw);
  if (!u || u.protocol === "ws:" || u.protocol === "wss:" || u.protocol === "data:")
    return [];
  const sets = [];
  if (u.search.length > 1)
    sets.push({ source: querySource, url: raw, params: toParams(u.searchParams) });
  if (u.hash.length > 1 && u.hash.includes("=")) {
    sets.push({ source: fragSource, url: raw, params: toParams(new URLSearchParams(u.hash.slice(1))) });
  }
  return sets;
}
function parseMultipart(text, mimeType) {
  const out = [];
  const m = /boundary=(?:"([^"]+)"|([^;\s]+))/i.exec(mimeType);
  const boundary = m?.[1] ?? m?.[2];
  if (!boundary)
    return /* @__PURE__ */ new Map();
  for (const part of text.split(`--${boundary}`)) {
    const sep2 = /\r?\n\r?\n/.exec(part);
    if (!sep2)
      continue;
    const head = part.slice(0, sep2.index);
    const name = /name="([^"]*)"/i.exec(head)?.[1];
    if (name === void 0 || /filename=/i.test(head))
      continue;
    out.push([name, part.slice(sep2.index + sep2[0].length).replace(/\r?\n$/, "")]);
  }
  return toParams(out);
}
function bodyParamSet(req, url) {
  const post = req["postData"];
  if (!isObj(post))
    return null;
  const rawMime = str(post["mimeType"]) ?? "";
  const mime = rawMime.toLowerCase();
  const text = str(post["text"]);
  const listed = Array.isArray(post["params"]) ? post["params"].filter(isObj).map((p) => [str(p["name"]) ?? "", str(p["value"]) ?? ""]).filter(([k]) => k !== "") : [];
  if (mime.includes("multipart/form-data")) {
    const params = text ? parseMultipart(text, rawMime) : toParams(listed);
    return { source: "multipart_body", url, params };
  }
  if (mime.includes("application/x-www-form-urlencoded") || mime === "") {
    if (text !== void 0 && text !== "")
      return { source: "form_body", url, params: toParams(new URLSearchParams(text)) };
    if (listed.length > 0) {
      const dec = (s) => /%[0-9A-Fa-f]{2}/.test(s) ? safeDecode3(s) : s;
      return { source: "form_body", url, params: toParams(listed.map(([k, v]) => [dec(k), dec(v)])) };
    }
  }
  return null;
}
function responseText(res, maxChars) {
  const content = res["content"];
  if (!isObj(content))
    return null;
  let text = str(content["text"]);
  if (text === void 0 || text === "")
    return null;
  if (str(content["encoding"])?.toLowerCase() === "base64") {
    if (text.length > maxChars * 4 / 3 + 4)
      return null;
    text = Buffer.from(text, "base64").toString("utf-8");
  }
  if (text.length > maxChars)
    return null;
  return { text, mime: (str(content["mimeType"]) ?? "").toLowerCase() };
}
function tokenResponseSet(res, url) {
  const body = responseText(res, MAX_BODY_SCAN_CHARS);
  if (!body)
    return null;
  let json;
  try {
    json = JSON.parse(body.text);
  } catch {
    return null;
  }
  if (!isObj(json))
    return null;
  const entries = Object.entries(json).filter((e) => typeof e[1] === "string");
  return { source: "token_response", url, params: toParams(entries) };
}
function autoPostSet(res, url) {
  const page = responseText(res, MAX_BODY_SCAN_CHARS);
  if (!page || !page.mime.includes("html") || !/SAML(Response|Request)/.test(page.text))
    return null;
  const found = [];
  for (const m of page.text.matchAll(/<input\b[^>]*>/gi)) {
    const tag = m[0];
    const name = /\bname\s*=\s*["']?(SAMLResponse|SAMLRequest)\b/i.exec(tag)?.[1];
    const value = /\bvalue\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    if (name && value)
      found.push([name, (value[1] ?? value[2] ?? "").replace(/&#x2b;|&#43;/gi, "+").replace(/&#x3d;|&#61;/gi, "=")]);
  }
  return found.length ? { source: "response", url, params: toParams(found) } : null;
}
function locationOf(res) {
  const redirect = str(res["redirectURL"]);
  if (redirect)
    return redirect;
  if (!Array.isArray(res["headers"]))
    return void 0;
  for (const h of res["headers"]) {
    if (isObj(h) && str(h["name"])?.toLowerCase() === "location")
      return str(h["value"]);
  }
  return void 0;
}
function decodeSamlParam(value) {
  const cleaned = value.replace(/ /g, "+").replace(/\s/g, "");
  if (!/^[A-Za-z0-9+/_-]+=*$/.test(cleaned) || cleaned.length > MAX_SAML_BYTES * 4 / 3 + 4)
    return null;
  const bytes = Buffer.from(cleaned, "base64");
  const plain = bytes.toString("utf-8");
  if (plain.trimStart().startsWith("<"))
    return plain;
  try {
    const inflated = inflateRawSync(bytes, { maxOutputLength: MAX_SAML_BYTES }).toString("utf-8");
    if (inflated.trimStart().startsWith("<"))
      return inflated;
  } catch {
  }
  return null;
}
var GUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function sensitiveSegment(seg) {
  if (seg === "" || GUID_RE.test(seg))
    return false;
  if (seg.includes("@"))
    return true;
  if (/^[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]*$/.test(seg))
    return true;
  if (/^00u[A-Za-z0-9]{10,}$/.test(seg))
    return true;
  return /^[A-Za-z0-9_+=~-]{24,}$/.test(seg) && /\d/.test(seg) && /[A-Za-z]/.test(seg);
}
function maskHarUrl(raw, depth = 0) {
  const u = parseUrl(raw);
  if (!u)
    return "[unparseable URL]";
  if (!isWeb(u))
    return `${u.protocol}***`;
  const path2 = u.pathname.split("/").map((seg) => sensitiveSegment(safeDecode3(seg)) ? "***" : seg).join("/");
  const maskParams = (p) => [...p].map(([k, v]) => {
    const key = k.toLowerCase();
    let shown = "***";
    if (KEEP_PARAMS.has(key))
      shown = encodeURIComponent(v);
    else if (URL_PARAMS.has(key) && depth < 2)
      shown = encodeURIComponent(maskHarUrl(v, depth + 1));
    return `${encodeURIComponent(k)}=${shown}`;
  }).join("&");
  const query = u.search.length > 1 ? `?${maskParams(u.searchParams)}` : "";
  const hash = u.hash.length > 1 ? u.hash.includes("=") ? `#${maskParams(new URLSearchParams(u.hash.slice(1)))}` : "#***" : "";
  return `${u.protocol}//${u.host}${path2}${query}${hash}`;
}
function idpOf(url) {
  const d = detectIdp({ url });
  return d && d.source === "url" ? d.idp : void 0;
}
function descriptionCodes(description) {
  const codes = extractErrorCodes(description);
  if (codes.length === 0)
    for (const e of matchMessage(description).slice(0, 3))
      codes.push(e.code);
  return [...new Set(codes)];
}
function extractFromHarText(text) {
  let doc;
  try {
    doc = JSON.parse(text.charCodeAt(0) === 65279 ? text.slice(1) : text);
  } catch {
    throw new HarParseError("The file is not valid JSON, so it is not a HAR export.");
  }
  const log = isObj(doc) ? doc["log"] : void 0;
  const entries = isObj(log) ? log["entries"] : void 0;
  if (!Array.isArray(entries)) {
    throw new HarParseError("The JSON has no log.entries array, so it is not a HAR export.");
  }
  const callbacks = /* @__PURE__ */ new Set();
  const silentCallbacks = /* @__PURE__ */ new Set();
  for (const entry2 of entries) {
    if (!isObj(entry2) || !isObj(entry2["request"]))
      continue;
    const requestUrl = str(entry2["request"]["url"]) ?? "";
    if (!/redirect_uri|[%\t\n\r]/.test(requestUrl))
      continue;
    const u = parseUrl(requestUrl);
    const redirect = u?.searchParams.get("redirect_uri");
    const target = redirect ? parseUrl(redirect) : null;
    if (!u || !target)
      continue;
    callbacks.add(endpointOf(target));
    if (u.searchParams.get("prompt") === "none")
      silentCallbacks.add(endpointOf(target));
  }
  const items = [];
  const seen = /* @__PURE__ */ new Set();
  let rawBytes = 0;
  let truncated = false;
  const push = (item, key) => {
    const k = `${item.kind}\0${key}`;
    if (seen.has(k) || truncated)
      return;
    const size = item.raw ? Buffer.byteLength(item.raw, "utf-8") : 0;
    if (items.length >= MAX_ITEMS || rawBytes + size > MAX_TOTAL_RAW_BYTES) {
      truncated = true;
      return;
    }
    seen.add(k);
    rawBytes += size;
    items.push(item);
  };
  entries.forEach((entry2, entryIndex) => {
    if (truncated || !isObj(entry2) || !isObj(entry2["request"]))
      return;
    const req = entry2["request"];
    const res = isObj(entry2["response"]) ? entry2["response"] : {};
    const url = str(req["url"]) ?? "";
    const method = str(req["method"])?.toUpperCase();
    const status = typeof res["status"] === "number" && res["status"] > 0 ? res["status"] : void 0;
    const timestamp = str(entry2["startedDateTime"]);
    const base = {
      entryIndex,
      ...timestamp !== void 0 ? { timestamp } : {},
      ...method !== void 0 ? { method } : {}
    };
    const entryIdp = idpOf(url);
    const sets = urlParamSets(url, "query", "fragment");
    const body = bodyParamSet(req, url);
    if (body)
      sets.push(body);
    const location = locationOf(res);
    if (location) {
      const abs = parseUrl(location, parseUrl(url) ? url : void 0);
      if (abs)
        sets.push(...urlParamSets(abs.toString(), "redirect_location", "redirect_location"));
    }
    if (body?.params.has("grant_type")) {
      const tok = tokenResponseSet(res, url);
      if (tok)
        sets.push(tok);
    }
    if (entryIdp) {
      const form = autoPostSet(res, url);
      if (form)
        sets.push(form);
    }
    let oauthErrorHere = false;
    for (const set of sets) {
      const p = set.params;
      const setUrl = parseUrl(set.url);
      const setIdp = set.url === url ? entryIdp : idpOf(set.url);
      const callback = setUrl !== null && callbacks.has(endpointOf(setUrl));
      const oauthContext = set.source === "token_response" || setIdp !== void 0 || set.source !== "redirect_location" && entryIdp !== void 0 || callback || OAUTH_CONTEXT_PARAMS.some((k) => p.has(k) && k !== "state");
      const at = (extra) => ({
        ...base,
        source: set.source,
        url: set.url,
        ...set.source !== "redirect_location" && status !== void 0 ? { status } : {},
        ...setIdp ? { idp: setIdp } : {},
        ...extra
      });
      const binding = set.source === "query" || set.source === "fragment" || set.source === "redirect_location" ? "redirect" : "post";
      for (const [param, kind] of [
        ["samlresponse", "saml_response"],
        ["samlrequest", "saml_request"]
      ]) {
        const values2 = p.get(param)?.filter((v) => v.trim() !== "") ?? [];
        if (values2.length === 0)
          continue;
        let xml = null;
        let used = values2[0];
        for (const v of values2) {
          xml = decodeSamlParam(v);
          if (xml) {
            used = v;
            break;
          }
        }
        push(at(xml ? { kind, binding, raw: xml } : { kind, binding, decodeFailed: true }), used);
      }
      if (!oauthContext && !p.has("state"))
        continue;
      for (const [param, kind] of [
        ["id_token", "oidc_id_token"],
        ["access_token", "oauth_access_token"]
      ]) {
        const v = first(p, param)?.trim();
        if (!v)
          continue;
        if (set.source === "query" && !oauthContext)
          continue;
        const jwt = JWT_RE.test(v);
        push(at(jwt ? { kind, jwt, raw: v } : { kind, jwt }), v);
      }
      if (!oauthContext)
        continue;
      const code = first(p, "code");
      if (code && (p.has("state") || p.has("session_state") || p.has("grant_type") || p.has("iss"))) {
        push(at({ kind: "oauth_authorization_code" }), code);
      }
      const error2 = first(p, "error")?.trim();
      if (error2 && (p.has("error_description") || p.has("state") || p.has("error_uri") || set.source === "token_response" || setIdp)) {
        const description = first(p, "error_description");
        const codes = description ? descriptionCodes(description) : [];
        const silent = setUrl !== null && silentCallbacks.has(endpointOf(setUrl));
        oauthErrorHere = true;
        push(at({
          kind: "oauth_error",
          raw: error2,
          ...description ? { errorDescription: description } : {},
          ...codes.length ? { codes } : {},
          ...silent ? { silent } : {}
        }), `${error2}\0${description ?? ""}`);
      }
    }
    if (entryIdp && !oauthErrorHere) {
      const page = responseText(res, MAX_BODY_SCAN_CHARS);
      const resourceType = str(entry2["_resourceType"])?.toLowerCase();
      const isDocument = resourceType === "document" || resourceType === void 0 && page?.mime.includes("html") === true;
      let codes = [];
      if (page && (page.mime.includes("html") || page.mime.includes("json"))) {
        codes = extractErrorCodes(page.text);
        if (status === void 0 || status < 400)
          codes = codes.filter((c) => VENDOR_CODE_RE.test(c));
      }
      if (status !== void 0 && status >= 400 && isDocument || codes.length > 0) {
        push({
          ...base,
          kind: "idp_error_page",
          source: "response",
          url,
          ...status !== void 0 ? { status } : {},
          idp: entryIdp,
          ...codes.length ? { codes: [...new Set(codes)] } : {}
        }, `${entryIndex}`);
      }
    }
  });
  return { entriesScanned: entries.length, items, truncated };
}

// packages/core/dist/tools/har-tool.js
var HAR_DROPPED_NOTE = "Cookies, Authorization and all other headers, requests unrelated to sign-in, and response bodies were dropped on this machine. Authorization codes, opaque and refresh tokens, code verifiers and client secrets are never stored or shown.";
var HAR_CAPTURE_TIPS = [
  "Open the browser's developer tools on the Network tab before starting the sign-in, and turn on the option that keeps the log across page loads (Chrome and Edge: Preserve log; Firefox: Persist Logs).",
  "Start signed out (a private window works) and reproduce the whole sign-in from the application's login page until the error appears.",
  "Make sure the export includes request bodies: the SAMLResponse and form_post tokens travel in POST bodies.",
  "Then call extract_from_har again with the new file's absolute path. For step-by-step export instructions for your browser, call collect_evidence_instructions with your browser."
];
var HINTS = {
  saml_response: "Pass artifact_id to parse_saml_response, then validate_saml_conditions; check_identity_values compares the NameID with the expected user.",
  saml_request: "SAML AuthnRequest: compare issuer and AssertionConsumerServiceURL with the SP and IdP metadata (compare_metadata).",
  oidc_id_token: "Pass artifact_id to decode_jwt and validate_oidc_claims.",
  oauth_access_token: "Pass artifact_id to decode_jwt.",
  oauth_authorization_code: "An authorization code was issued; the IdP side of the sign-in succeeded up to this point.",
  oauth_error: "Pass the codes (or the error) to triage_error or lookup_error_code. The free-text description is not shown because it can name the user.",
  idp_error_page: "Pass the codes to triage_error or lookup_error_code; the status code shows where the flow stopped."
};
var NEEDS_ARTIFACT = /* @__PURE__ */ new Set([
  "saml_response",
  "saml_request",
  "oidc_id_token",
  "oauth_access_token"
]);
var NOT_STORED_HINT = "Present in the HAR but not stored (opaque or undecodable value); no other tool can read it.";
var parseXml3 = xmlParser();
var asObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v) ? v : void 0;
var textOf = (v) => {
  if (typeof v === "string")
    return v;
  const o = asObj(v);
  return o && typeof o["#text"] === "string" ? o["#text"] : void 0;
};
function summarizeAuthnRequest(xml) {
  let doc;
  try {
    doc = asObj(parseXml3(xml));
  } catch {
    doc = void 0;
  }
  const req = asObj(doc?.["AuthnRequest"]) ?? asObj(doc?.["LogoutRequest"]);
  if (!req)
    return { note: "Decoded SAML message is not an AuthnRequest; content not shown." };
  const attr = (k) => typeof req[`@_${k}`] === "string" ? req[`@_${k}`] : void 0;
  const urlAttr = (k) => {
    const v = attr(k);
    return v === void 0 ? void 0 : maskHarUrl(v);
  };
  const policy = asObj(req["NameIDPolicy"]);
  const rac = asObj(req["RequestedAuthnContext"]);
  const refs = rac?.["AuthnContextClassRef"];
  return {
    kind: doc?.["AuthnRequest"] ? "AuthnRequest" : "LogoutRequest",
    issuer: textOf(req["Issuer"]),
    destination: urlAttr("Destination"),
    assertionConsumerServiceURL: urlAttr("AssertionConsumerServiceURL"),
    protocolBinding: attr("ProtocolBinding"),
    issueInstant: attr("IssueInstant"),
    forceAuthn: attr("ForceAuthn"),
    isPassive: attr("IsPassive"),
    nameIdPolicyFormat: typeof policy?.["@_Format"] === "string" ? policy["@_Format"] : void 0,
    requestedAuthnContext: (Array.isArray(refs) ? refs : refs !== void 0 ? [refs] : []).map(textOf).filter(Boolean),
    hasSubject: req["Subject"] !== void 0
  };
}
function itemSummary(item, stored, session) {
  const m = session.masker;
  switch (item.kind) {
    case "saml_request":
      return item.raw ? summarizeAuthnRequest(item.raw) : { note: "Present but could not be decoded." };
    case "saml_response":
      if (!stored)
        return { note: "Present but could not be decoded." };
      return summarizeArtifact(stored, m);
    case "oidc_id_token":
    case "oauth_access_token":
      if (!stored)
        return { format: "opaque", note: "Opaque token: not stored and not shown." };
      return summarizeArtifact(stored, m);
    case "oauth_authorization_code":
      return { note: "Authorization code present (a one-time credential): not stored and not shown." };
    case "oauth_error":
      return {
        ...stored ? summarizeArtifact(stored, m) : {},
        codes: item.codes ?? [],
        hasDescription: item.errorDescription !== void 0,
        ...item.silent ? { silent: true, note: "The authorize request used prompt=none (silent sign-in); this error is often expected and followed by an interactive sign-in." } : {}
      };
    case "idp_error_page":
      return { codes: item.codes ?? [], note: "Response body not shown; only catalog error codes found in it." };
  }
}
async function extractFromHar(session, input) {
  const given = (v) => typeof v === "string" && v.trim() !== "";
  const hasPath = given(input.path);
  const hasId = given(input.artifact_id);
  if (hasPath === hasId)
    return { success: false, error: 'Provide exactly one of "path" or "artifact_id".' };
  let text;
  let sourceId;
  if (hasId) {
    const a = session.getArtifact(input.artifact_id);
    if (!a) {
      return {
        success: false,
        error: `Unknown artifact_id "${String(input.artifact_id)}". Artifact ids only last while this server or CLI run is alive; pass the HAR file's absolute path instead.`
      };
    }
    if (!looksLikeHar(a.content)) {
      return { success: false, error: `Artifact "${a.id}" is not a HAR capture (no log.entries).` };
    }
    text = a.content;
    sourceId = a.id;
  } else {
    try {
      text = await session.readHarFile(input.path);
    } catch (err) {
      if (err instanceof ArtifactLoadError)
        return { success: false, error: err.message };
      throw err;
    }
  }
  let extraction;
  try {
    extraction = extractFromHarText(text);
  } catch (err) {
    if (err instanceof HarParseError)
      return { success: false, error: `Cannot read HAR: ${err.message}` };
    throw err;
  }
  const source = hasId ? { source_artifact_id: sourceId } : { path: input.path };
  if (extraction.items.length === 0) {
    return {
      success: true,
      data: {
        ...source,
        entriesScanned: extraction.entriesScanned,
        found: 0,
        message: "No SAML or OIDC/OAuth sign-in traffic was found in this HAR (no SAMLRequest/SAMLResponse, tokens, authorization codes, OAuth errors or IdP error pages). The capture probably started after the sign-in, or did not keep the log across redirects.",
        whatToCapture: HAR_CAPTURE_TIPS,
        dropped: HAR_DROPPED_NOTE
      }
    };
  }
  const extracted = extraction.items.map((item) => {
    const stored = item.raw !== void 0 ? session.addArtifact(item.raw, {
      origin: "derived",
      ...sourceId !== void 0 ? { derivedFrom: sourceId } : {},
      ...item.kind === "oauth_error" ? { type: "error_code" } : {},
      ...item.kind === "oidc_id_token" || item.kind === "oauth_access_token" ? { type: "jwt_token" } : {}
    }) : void 0;
    let summary;
    try {
      summary = itemSummary(item, stored, session);
    } catch {
      summary = { note: "Could not summarize this item; pass artifact_id to a parse tool." };
    }
    return {
      ...stored ? { artifact_id: stored.id } : {},
      type: item.kind,
      source: item.source,
      ...item.binding ? { binding: item.binding } : {},
      harEntry: item.entryIndex,
      ...item.timestamp !== void 0 ? { timestamp: item.timestamp } : {},
      ...item.method !== void 0 ? { method: item.method } : {},
      url: maskHarUrl(item.url),
      ...item.status !== void 0 ? { status: item.status } : {},
      ...item.idp ? { idp: item.idp } : {},
      summary,
      hint: stored || !NEEDS_ARTIFACT.has(item.kind) ? HINTS[item.kind] : NOT_STORED_HINT
    };
  });
  return {
    success: true,
    data: {
      ...source,
      entriesScanned: extraction.entriesScanned,
      found: extracted.length,
      ...extraction.truncated ? {
        truncated: true,
        truncatedNote: "The item or size limit was reached; later sign-in items in this HAR were skipped. Capture a shorter session."
      } : {},
      extracted,
      dropped: HAR_DROPPED_NOTE
    }
  };
}
var EXTRACT_FROM_HAR_TOOL = {
  definition: {
    name: "extract_from_har",
    description: "Extract the SSO parts of a browser HAR capture locally: SAMLRequest/SAMLResponse (POST bodies or redirect query strings, including DEFLATE), id_token/access_token/code in fragments, queries, bodies and token responses, OAuth error redirects, and IdP error pages (URL, status, error codes). Cookies, Authorization and other headers, unrelated requests and response bodies are dropped and never returned. Each extracted item comes back as an artifact_id with its type, timestamp, masked URL and a masked summary; pass the ids to the other tools.",
    input_schema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Absolute path to a local .har file (max 100 MB). Read locally; the HAR is never sent to the AI."
        },
        artifact_id: {
          type: "string",
          description: "Id of a HAR already loaded with load_artifact (files up to 10 MB)."
        }
      }
    }
  },
  handler: (input, ctx) => extractFromHar(ctx.session, input)
};

// packages/core/dist/setup/guides/entra.js
var LEARN = "https://learn.microsoft.com/en-us/entra/";
var SAML_SSO = `${LEARN}identity/enterprise-apps/add-application-portal-setup-sso`;
var ADD_APP = `${LEARN}identity/enterprise-apps/add-application-portal`;
var ASSIGN = `${LEARN}identity/enterprise-apps/add-application-portal-assign-users`;
var CLAIMS = `${LEARN}identity-platform/saml-claims-customization`;
var CLAIM_SOURCES = `${LEARN}identity-platform/reference-claims-customization`;
var NON_GALLERY = `${LEARN}external-id/customers/how-to-register-saml-app`;
var MAIL_EMPTY = `${LEARN}identity/saas-apps/atlassian-cloud-tutorial`;
var GROUPS = `${LEARN}identity/hybrid/connect/how-to-connect-fed-group-claims`;
var CERTS2 = `${LEARN}identity/enterprise-apps/tutorial-manage-certificates-for-federated-single-sign-on`;
var REGISTER = `${LEARN}identity-platform/quickstart-register-app`;
var REDIRECT = `${LEARN}identity-platform/how-to-add-redirect-uri`;
var CREDENTIALS = `${LEARN}identity-platform/how-to-add-credentials`;
var OIDC = `${LEARN}identity-platform/v2-protocols-oidc`;
var APP = "Entra ID > Enterprise apps > All applications > {{appName}}";
var REG = "Entra ID > App registrations > {{appName}}";
var ENTRA_SAML = {
  id: "entra-saml",
  idp: "entra",
  protocol: "saml",
  title: "Microsoft Entra ID: SAML single sign-on for an enterprise application",
  adminRole: "Cloud Application Administrator (or Application Administrator, or owner of the service principal)",
  sourceUrl: SAML_SSO,
  extraSourceUrls: [ADD_APP, NON_GALLERY, ASSIGN, CLAIMS, CLAIM_SOURCES, MAIL_EMPTY, GROUPS, CERTS2],
  verification: "vendor-docs",
  fieldNames: {
    spEntityId: "Identifier (Entity ID)",
    acsUrl: "Reply URL (Assertion Consumer Service URL)",
    signOnUrl: "Sign on URL",
    nameIdFormat: "Name identifier format (Attributes & Claims > Unique User Identifier)",
    attributes: "Additional claims (Attributes & Claims)"
  },
  requires: ["appName", "spEntityId", "acsUrl"],
  steps: [
    {
      phase: "create",
      side: "idp",
      action: "Select New application. If the app is in the Microsoft Entra gallery, pick it and follow its configuration guide; otherwise select Create your own application, then Integrate any other application you don't find in the gallery (Non-gallery). Name it {{appName}} and select Create.",
      menuPath: "Entra ID > Enterprise apps > All applications > New application",
      pathConfirmed: true,
      note: "The source page shows the gallery flow. The non-gallery option's name comes from Microsoft's page for external tenants (how-to-register-saml-app); the workforce portal may word it slightly differently.",
      sourceUrl: ADD_APP,
      uses: ["appName"]
    },
    {
      phase: "configure",
      side: "idp",
      action: "Open Single sign-on and select SAML.",
      menuPath: `${APP} > Single sign-on`,
      pathConfirmed: true
    },
    {
      phase: "configure",
      side: "idp",
      action: "In Basic SAML Configuration select Edit. Set Identifier (Entity ID) to exactly {{spEntityId}} and Reply URL (Assertion Consumer Service URL) to exactly {{acsUrl}}.[[ Set Sign on URL to {{signOnUrl}}.]] Select Save.",
      menuPath: `${APP} > Single sign-on > Basic SAML Configuration > Edit`,
      pathConfirmed: true,
      note: "Copy the values character for character: a trailing slash or a letter-case difference breaks the audience check.",
      uses: ["spEntityId", "acsUrl", "signOnUrl"]
    },
    {
      phase: "configure",
      side: "idp",
      action: "In Attributes & Claims select Edit. Set the name identifier (Unique User Identifier) format to {{nameIdFormat}}.[[ Add a claim for each attribute the app needs: {{attributes}}.]]",
      menuPath: `${APP} > Single sign-on > Attributes & Claims > Edit`,
      pathConfirmed: true,
      sourceUrl: CLAIMS,
      uses: ["nameIdFormat", "attributes"]
    },
    {
      phase: "assign",
      side: "idp",
      action: "Assign a test user (and later the real users or groups): Add user/group, pick the user, pick a role if the app has one, then Assign. Assign direct members: don't rely on nested group membership.",
      menuPath: `${APP} > Users and groups > Add user/group`,
      pathConfirmed: true,
      sourceUrl: ASSIGN
    },
    {
      phase: "handoff",
      side: "idp",
      action: "In SAML Certificates, download Certificate (Raw) or Certificate (Base64), or the Federation Metadata XML if the app accepts metadata. Note the certificate's expiration date: Entra creates it with a three-year lifetime.",
      menuPath: `${APP} > Single sign-on > SAML Certificates`,
      pathConfirmed: true,
      sourceUrl: CERTS2
    },
    {
      phase: "handoff",
      side: "idp",
      action: "In the Set up {{appName}} section, record Login URL, Microsoft Entra Identifier and Logout URL.",
      menuPath: `${APP} > Single sign-on > Set up {{appName}}`,
      pathConfirmed: true
    },
    {
      phase: "handoff",
      side: "sp",
      pathConfirmed: true,
      action: "In the app's SAML settings, enter the Login URL as the IdP sign-in (SSO) URL, the Microsoft Entra Identifier as the IdP entity ID / issuer, and upload the signing certificate (or the metadata XML)."
    },
    {
      phase: "test",
      side: "idp",
      action: "In Test single sign-on with {{appName}}, select Test and sign in as the assigned test user. Then also sign in from the app's own sign-in page (SP-initiated).",
      menuPath: `${APP} > Single sign-on > Test single sign-on with {{appName}}`,
      pathConfirmed: true
    }
  ],
  handoff: [
    { idpLabel: "Login URL", spMeaning: "IdP single sign-on (SSO) URL", where: "Single sign-on > Set up {{appName}}" },
    { idpLabel: "Microsoft Entra Identifier", spMeaning: "IdP entity ID / issuer", where: "Single sign-on > Set up {{appName}}" },
    { idpLabel: "Logout URL", spMeaning: "IdP single logout URL (optional)", where: "Single sign-on > Set up {{appName}}" },
    { idpLabel: "Certificate (Raw / Base64) or Federation Metadata XML", spMeaning: "IdP signing certificate (or full IdP metadata)", where: "Single sign-on > SAML Certificates" }
  ],
  rules: [],
  claimSources: {
    sourceUrl: CLAIM_SOURCES,
    nameIdClaim: "Unique User Identifier (Name ID)",
    note: "Enter each claim name exactly as the app expects it and leave Namespace empty, unless the app expects URI-style names.",
    email: {
      names: ["email", "mail", "emailAddress", "userEmail"],
      source: "user.mail",
      note: `user.mail can be empty, for example for users without a Microsoft 365 license. Check that it is filled in for every user; if it isn't, use user.userprincipalname, but only where it equals the email the app stores. See ${MAIL_EMPTY}`
    },
    others: [
      { names: ["firstName", "givenName", "fname"], source: "user.givenname" },
      { names: ["lastName", "surname", "familyName", "sn", "lname"], source: "user.surname" },
      {
        names: ["groups", "group", "memberOf"],
        source: "Add a group claim",
        note: `This is a separate option in Attributes & Claims, not a user attribute. Select Customize the name of the group claim to enter the name the app expects. By default the claim carries group object IDs, not names: check which the app expects. Above 150 groups per user (nested ones included) Entra leaves groups out of the SAML assertion; to stay under that, select Groups assigned to the application, which counts direct members only, not nested groups. See ${GROUPS}`
      }
    ]
  },
  limits: [
    "SAML SSO can only be configured on single-tenant or gallery applications; multi-tenant apps show it greyed out.",
    "Gallery apps may pre-fill or lock some fields: follow the app's own configuration guide where it differs."
  ]
};
var oidcStep = (s) => s;
var ENTRA_OIDC = {
  id: "entra-oidc",
  idp: "entra",
  protocol: "oidc",
  title: "Microsoft Entra ID: OpenID Connect sign-in with an app registration",
  adminRole: "Application Developer",
  sourceUrl: REGISTER,
  extraSourceUrls: [REDIRECT, CREDENTIALS, OIDC, ASSIGN],
  verification: "vendor-docs",
  fieldNames: {
    appName: "Name",
    redirectUris: "Redirect URI (Authentication > Add Redirect URI)",
    appType: "Platform (Web, Single-page application, Mobile and desktop)"
  },
  requires: ["appName", "redirectUris"],
  steps: [
    oidcStep({
      phase: "create",
      side: "idp",
      action: "Select New registration. Name it {{appName}}; under Supported account types choose Single tenant only unless users from other tenants must sign in. Select Register.",
      menuPath: "Entra ID > App registrations > New registration",
      pathConfirmed: true,
      uses: ["appName"]
    }),
    oidcStep({
      phase: "configure",
      side: "idp",
      action: "Under Authentication, select Add Redirect URI, choose the platform tile for this client ({{appType}}: Web for a server-side app, Single-page application for browser code), and enter {{redirectUris}}. Select Configure.",
      menuPath: `${REG} > Authentication > Add Redirect URI`,
      pathConfirmed: true,
      sourceUrl: REDIRECT,
      uses: ["redirectUris", "appType"]
    }),
    oidcStep({
      phase: "configure",
      side: "idp",
      action: "Create a client secret: Certificates & secrets > Client secrets > New client secret. Record the secret Value right away: it is never shown again. Put it straight into the app's secret store, never into chat or a ticket.",
      menuPath: `${REG} > Certificates & secrets > Client secrets > New client secret`,
      pathConfirmed: true,
      sourceUrl: CREDENTIALS,
      onlyFor: ["web"]
    }),
    oidcStep({
      phase: "assign",
      side: "idp",
      action: "Decide who may sign in. By default any user in the tenant can. To limit it, open the app's enterprise application (same name under Enterprise apps), require assignment, and assign users or groups under Users and groups.",
      menuPath: "Entra ID > Enterprise apps > All applications > {{appName}} > Users and groups > Add user/group",
      pathConfirmed: true,
      note: "The source pages name the Users and groups path; the setting that makes assignment required is not on them.",
      sourceUrl: ASSIGN
    }),
    oidcStep({
      phase: "handoff",
      side: "idp",
      action: "On the app registration's Overview page, record the Application (client) ID and the tenant ID. The issuer is https://login.microsoftonline.com/{tenant-id}/v2.0 and the discovery document is that URL plus /.well-known/openid-configuration.",
      menuPath: `${REG} > Overview`,
      pathConfirmed: true,
      note: "The registration page names the Application (client) ID on Overview; the issuer format comes from the OIDC protocol page. Use the tenant's ID (a GUID) or its verified domain for {tenant-id}.",
      sourceUrl: OIDC
    }),
    oidcStep({
      phase: "handoff",
      side: "sp",
      pathConfirmed: true,
      action: "In the app's OIDC settings, enter the issuer (or discovery URL), the client ID and, for a web app, the client secret. Request at least the openid scope; add profile and email if the app reads those claims."
    }),
    oidcStep({
      phase: "test",
      side: "sp",
      pathConfirmed: true,
      action: "Sign in through the app as a test user. Keep the ID token the app receives (from the app's debug log, or a HAR capture) to check it with verify_integration."
    })
  ],
  handoff: [
    { idpLabel: "Application (client) ID", spMeaning: "OIDC client ID", where: "App registrations > {{appName}} > Overview" },
    { idpLabel: "Client secret Value", spMeaning: "OIDC client secret", where: "App registrations > {{appName}} > Certificates & secrets", secret: true, onlyFor: ["web"] },
    { idpLabel: "Issuer: https://login.microsoftonline.com/{tenant-id}/v2.0", spMeaning: "OIDC issuer / authority", where: "Built from the tenant ID on the Overview page" }
  ],
  rules: [],
  limits: [
    "Covers workforce tenants. External (customer) tenants also need admin consent for User.Read, which this guide doesn't walk through."
  ]
};

// packages/core/dist/setup/guides/okta.js
var HELP = "https://help.okta.com/en-us/content/topics/";
var SAML_WIZARD = `${HELP}apps/apps_app_integration_wizard_saml.htm`;
var SAML_FIELDS = `${HELP}apps/aiw-saml-reference.htm`;
var OIDC_WIZARD = `${HELP}apps/apps_app_integration_wizard_oidc.htm`;
var ASSIGN2 = `${HELP}provisioning/lcm/lcm-assign-app-user.htm`;
var AUTH_SERVERS = "https://developer.okta.com/docs/concepts/auth-servers/";
var APPS = "Applications and Resources > Applications";
var APP2 = `${APPS} > {{appName}}`;
var ASSIGN_STEP = {
  phase: "assign",
  side: "idp",
  action: "Assign a test user (and later the real users or groups): Assign > Assign to People, select Assign in the user's row, Save and Go Back, then Done. Confirm in Reports > System Log: the Add user to application membership event shows success.",
  menuPath: `${APP2} > Assignments > Assign > Assign to People`,
  pathConfirmed: true,
  sourceUrl: ASSIGN2
};
var OKTA_SAML = {
  id: "okta-saml",
  idp: "okta",
  protocol: "saml",
  title: "Okta: SAML 2.0 app integration (Classic experience wizard)",
  sourceUrl: SAML_WIZARD,
  extraSourceUrls: [SAML_FIELDS, ASSIGN2],
  verification: "vendor-docs",
  fieldNames: {
    appName: "App name",
    acsUrl: "Single sign-on URL",
    spEntityId: "Audience URI (SP Entity ID)",
    nameIdFormat: "Name ID format",
    attributes: "Attribute Statements (optional)"
  },
  requires: ["appName", "spEntityId", "acsUrl"],
  steps: [
    {
      phase: "create",
      side: "idp",
      action: "Select Create App Integration, choose Classic experience, select SAML 2.0 as the Sign-in method and select Next. Enter {{appName}} as the app name and select Next.",
      menuPath: `${APPS} > Create App Integration`,
      pathConfirmed: true,
      uses: ["appName"]
    },
    {
      phase: "configure",
      side: "idp",
      action: "In SAML Settings, set Single sign-on URL to exactly {{acsUrl}} and keep Use this for Recipient URL and Destination URL selected. Set Audience URI (SP Entity ID) to exactly {{spEntityId}}.",
      pathConfirmed: true,
      sourceUrl: SAML_FIELDS,
      note: "Copy the values character for character: a trailing slash or a letter-case difference breaks the audience check.",
      uses: ["acsUrl", "spEntityId"]
    },
    {
      phase: "configure",
      side: "idp",
      action: "Set Name ID format to {{nameIdFormat}} (keep Unspecified only if the app's documentation doesn't name a format) and choose the Application username the app matches users on.[[ Under Attribute Statements, add {{attributes}}.]] Optionally select Preview the SAML Assertion to check the result, then select Next.",
      pathConfirmed: true,
      sourceUrl: SAML_FIELDS,
      uses: ["nameIdFormat", "attributes"]
    },
    {
      phase: "create",
      side: "idp",
      action: "On the feedback page select I'm an Okta customer adding an internal app, then This is an internal app that we have created, and select Finish.",
      pathConfirmed: true
    },
    ASSIGN_STEP,
    {
      phase: "handoff",
      side: "idp",
      action: "Open the Sign On tab. From the SAML Signing Certificates section, get the IdP metadata (or the sign-on URL, issuer and signing certificate) for the app.",
      menuPath: `${APP2} > Sign On > SAML Signing Certificates`,
      pathConfirmed: true,
      note: "The source page names this section; it doesn't name the button that shows the metadata."
    },
    {
      phase: "handoff",
      side: "sp",
      pathConfirmed: true,
      action: "In the app's SAML settings, enter Okta's sign-on URL as the IdP SSO URL, the issuer (default http://www.okta.com/{external key}) as the IdP entity ID, and upload the signing certificate (or the metadata XML).",
      sourceUrl: SAML_FIELDS
    },
    {
      phase: "test",
      side: "sp",
      pathConfirmed: true,
      action: "Sign in as the assigned test user from the app's own sign-in page (SP-initiated), then from the Okta End-User Dashboard tile (IdP-initiated)."
    }
  ],
  handoff: [
    { idpLabel: "Sign-on URL (from the IdP metadata)", spMeaning: "IdP single sign-on (SSO) URL", where: "{{appName}} > Sign On > SAML Signing Certificates" },
    { idpLabel: "Issuer (default http://www.okta.com/{external key})", spMeaning: "IdP entity ID / issuer", where: "{{appName}} > Sign On > SAML Signing Certificates" },
    { idpLabel: "Signing certificate", spMeaning: "IdP signing certificate", where: "{{appName}} > Sign On > SAML Signing Certificates" }
  ],
  rules: [
    { field: "acsUrl", check: "no-underscore", message: "Okta's Single sign-on URL can't contain underscores (_).", sourceUrl: SAML_FIELDS }
  ]
};
var OKTA_OIDC = {
  id: "okta-oidc",
  idp: "okta",
  protocol: "oidc",
  title: "Okta: OpenID Connect app integration (Classic experience wizard)",
  sourceUrl: OIDC_WIZARD,
  extraSourceUrls: [ASSIGN2, AUTH_SERVERS],
  verification: "vendor-docs",
  fieldNames: {
    appName: "App integration name",
    redirectUris: "Sign-in redirect URIs",
    appType: "Application type (Web Application, Single-Page Application, Native Application)"
  },
  requires: ["appName", "redirectUris"],
  steps: [
    {
      phase: "create",
      side: "idp",
      action: "Select Create App Integration, choose Classic experience, select OIDC - OpenID Connect as the Sign-in method, choose the application type for this client ({{appType}}) and select Next.",
      menuPath: `${APPS} > Create App Integration`,
      pathConfirmed: true,
      uses: ["appType"]
    },
    {
      phase: "configure",
      side: "idp",
      action: "Name it {{appName}}. Under Grant type keep Authorization Code. Under Sign-in redirect URIs enter {{redirectUris}} (absolute URIs, no wildcards). Under Assignments choose Limit access to selected groups, or Skip group assignment for now. Select Save.",
      pathConfirmed: true,
      uses: ["appName", "redirectUris"]
    },
    {
      phase: "configure",
      side: "idp",
      action: "On the General tab, note the Client ID. For a web app, generate the Client secret and put it straight into the app's secret store, never into chat or a ticket. Leave PKCE required for single-page and native apps.",
      menuPath: `${APP2} > General`,
      pathConfirmed: true
    },
    ASSIGN_STEP,
    {
      phase: "handoff",
      side: "sp",
      pathConfirmed: true,
      action: "In the app's OIDC settings, enter the issuer https://{yourOktaDomain} (Okta's org authorization server, the one meant for SSO into your own apps), the client ID and, for a web app, the client secret. The discovery document is at https://{yourOktaDomain}/.well-known/openid-configuration.",
      sourceUrl: AUTH_SERVERS,
      note: "Use https://{yourOktaDomain}/oauth2/default instead only if the app also calls your own APIs with Okta access tokens."
    },
    {
      phase: "test",
      side: "sp",
      pathConfirmed: true,
      action: "Sign in through the app as the assigned test user. Keep the ID token the app receives (from its debug log, or a HAR capture) to check it with verify_integration."
    }
  ],
  handoff: [
    { idpLabel: "Client ID", spMeaning: "OIDC client ID", where: "{{appName}} > General" },
    { idpLabel: "Client secret", spMeaning: "OIDC client secret", where: "{{appName}} > General", secret: true, onlyFor: ["web"] },
    { idpLabel: "Issuer: https://{yourOktaDomain}", spMeaning: "OIDC issuer / authority", where: "Your Okta org's base URL" }
  ],
  rules: [
    { field: "redirectUris", check: "absolute-uri", message: "Okta sign-in redirect URIs must be absolute URIs.", sourceUrl: OIDC_WIZARD },
    { field: "redirectUris", check: "no-wildcard", message: "Okta discourages wildcard redirect URIs: they can send tokens or codes to attacker-controlled pages.", sourceUrl: OIDC_WIZARD }
  ]
};

// packages/core/dist/setup/guides/google.js
var CUSTOM_SAML = "https://support.google.com/a/answer/6087519";
var APPS2 = "Menu > Apps > Web and mobile apps";
var GOOGLE_SAML = {
  id: "google-saml",
  idp: "google",
  protocol: "saml",
  title: "Google Workspace: custom SAML app",
  adminRole: "Super administrator",
  sourceUrl: CUSTOM_SAML,
  verification: "vendor-docs",
  fieldNames: {
    appName: "App name",
    acsUrl: "ACS URL",
    spEntityId: "Entity ID",
    signOnUrl: "Start URL",
    nameIdFormat: "Name ID format",
    attributes: "Attribute mapping (App attributes)"
  },
  requires: ["appName", "spEntityId", "acsUrl"],
  steps: [
    {
      phase: "create",
      side: "idp",
      action: "Select Add App > Add custom SAML app. Enter {{appName}} as the app name and select Continue.",
      menuPath: `${APPS2} > Add App > Add custom SAML app`,
      pathConfirmed: true,
      uses: ["appName"]
    },
    {
      phase: "handoff",
      side: "idp",
      action: "On the Google Identity Provider details page, download the IDP metadata, or copy the SSO URL and Entity ID and download the Certificate. Select Continue.",
      pathConfirmed: true
    },
    {
      phase: "configure",
      side: "idp",
      action: "In Service Provider Details, set ACS URL to exactly {{acsUrl}} and Entity ID to exactly {{spEntityId}}.[[ Set Start URL to {{signOnUrl}} (it becomes the RelayState).]] Check Signed response only if the app requires the whole response signed.",
      pathConfirmed: true,
      note: "Copy the values character for character: a trailing slash or a letter-case difference breaks the audience check.",
      uses: ["acsUrl", "spEntityId", "signOnUrl"]
    },
    {
      phase: "configure",
      side: "idp",
      action: "Set Name ID format to {{nameIdFormat}} and Name ID to the directory field the app matches users on (the default is the primary email). Select Continue.[[ Add a mapping for each attribute the app needs: {{attributes}}.]] Select Finish.",
      pathConfirmed: true,
      uses: ["nameIdFormat", "attributes"]
    },
    {
      phase: "assign",
      side: "idp",
      action: "Turn the app on: User access > On for everyone (or for an organizational unit or access group), then Save. Changes can take up to 24 hours, though usually less.",
      menuPath: `${APPS2} > {{appName}} > User access`,
      pathConfirmed: true
    },
    {
      phase: "handoff",
      side: "sp",
      pathConfirmed: true,
      action: "In the app's SAML settings, enter Google's SSO URL as the IdP sign-in URL, Google's Entity ID as the IdP entity ID / issuer, and upload the certificate (or the IDP metadata). Make sure users sign in to the app with the same email they use for Google."
    },
    {
      phase: "test",
      side: "idp",
      action: "Select Test SAML login (top left of the app's page) for an IdP-initiated test, then open the app's sign-in URL for an SP-initiated test.",
      menuPath: `${APPS2} > {{appName}} > Test SAML login`,
      pathConfirmed: true
    }
  ],
  handoff: [
    { idpLabel: "SSO URL", spMeaning: "IdP single sign-on (SSO) URL", where: "Google Identity Provider details" },
    { idpLabel: "Entity ID", spMeaning: "IdP entity ID / issuer", where: "Google Identity Provider details" },
    { idpLabel: "Certificate (or IDP metadata)", spMeaning: "IdP signing certificate", where: "Google Identity Provider details" }
  ],
  rules: [
    { field: "acsUrl", check: "https", message: "Google requires the ACS URL to start with https://." }
  ],
  limits: [
    "SAML only. Sign-in with Google accounts over OIDC uses a Google Cloud OAuth client, which this guide doesn't cover."
  ]
};

// packages/core/dist/setup/nameid.js
var NAME_ID_FORMATS = {
  emailaddress: "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress",
  email: "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress",
  unspecified: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified",
  persistent: "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent",
  transient: "urn:oasis:names:tc:SAML:2.0:nameid-format:transient"
};
function normalizeNameIdFormat(value) {
  return NAME_ID_FORMATS[value.trim().toLowerCase()] ?? value.trim();
}

// packages/core/dist/setup/preflight.js
function parseUrl2(v) {
  try {
    return new URL(v);
  } catch {
    return null;
  }
}
function isLoopback(u) {
  return ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
}
function values(app, field) {
  const v = app[field];
  if (Array.isArray(v))
    return v;
  return typeof v === "string" && v.trim() !== "" ? [v] : [];
}
function ruleFails(rule, value) {
  switch (rule.check) {
    case "https":
      return parseUrl2(value)?.protocol !== "https:";
    case "no-underscore":
      return value.includes("_");
    case "absolute-uri":
      return parseUrl2(value) === null;
    case "no-wildcard":
      return value.includes("*");
  }
}
function nearMiss(a, b) {
  const n = (s) => s.trim().replace(/\/+$/, "").toLowerCase();
  return a !== b && n(a) === n(b);
}
function preflight(guide, app, input, spMetadata) {
  const out = [];
  const add = (f) => out.push(f);
  if (guide.protocol === "saml") {
    for (const v of values(app, "acsUrl")) {
      const u = parseUrl2(v);
      if (!u)
        add({ severity: "error", field: "acsUrl", message: `ACS URL "${v}" is not an absolute URL.` });
      else if (u.protocol !== "https:" && !isLoopback(u))
        add({ severity: "warning", field: "acsUrl", message: `ACS URL "${v}" is not HTTPS: assertions would cross the network in clear text.` });
    }
    for (const v of values(app, "spEntityId")) {
      if (!parseUrl2(v) && !/^urn:/i.test(v))
        add({ severity: "warning", field: "spEntityId", message: `SP entity ID "${v}" is neither a URL nor a URN. Check it against the app's documentation or metadata.` });
    }
    for (const v of values(app, "signOnUrl")) {
      if (!parseUrl2(v))
        add({ severity: "error", field: "signOnUrl", message: `Sign-on URL "${v}" is not an absolute URL.` });
    }
    const fmt = app.nameIdFormat;
    if (fmt && !Object.values(NAME_ID_FORMATS).includes(normalizeNameIdFormat(fmt)) && !/^urn:oasis:names:tc:SAML:/i.test(fmt))
      add({ severity: "warning", field: "nameIdFormat", message: `NameID format "${fmt}" is not a SAML NameID format URN. Use emailAddress, persistent, transient or unspecified unless the app names another.` });
    if (!fmt)
      add({ severity: "warning", field: "nameIdFormat", message: "No NameID format given. Most apps match users on email (emailAddress); a mismatch here makes the user lookup fail after a successful sign-in. Check the app's documentation." });
    if (spMetadata) {
      if (spMetadata.parseErrors.length > 0)
        add({ severity: "warning", field: "spEntityId", message: `SP metadata had parse errors: ${spMetadata.parseErrors.join("; ")}` });
      const mdId = spMetadata.entityId;
      const given = input.spEntityId;
      if (mdId && given && given !== mdId)
        add({
          severity: "error",
          field: "spEntityId",
          message: nearMiss(given, mdId) ? `SP entity ID "${given}" differs from the SP metadata's entityID "${mdId}" only by a trailing slash or letter case. The audience check is exact: use "${mdId}".` : `SP entity ID "${given}" is not the SP metadata's entityID "${mdId}". The IdP must send the metadata's value as the audience.`
        });
      const acsList = spMetadata.acsServices.map((s) => s.location);
      if (input.acsUrl && acsList.length > 0 && !acsList.includes(input.acsUrl))
        add({
          severity: "error",
          field: "acsUrl",
          message: `ACS URL "${input.acsUrl}" is not one of the SP metadata's AssertionConsumerService URLs (${acsList.join(", ")}).`
        });
      if (spMetadata.acsServices.length > 0 && !spMetadata.acsServices.some((s) => /HTTP-POST/i.test(s.binding)))
        add({ severity: "warning", field: "acsUrl", message: "The SP metadata lists no HTTP-POST ACS. Most IdP consoles send responses by HTTP-POST only." });
      if (spMetadata.wantAssertionsSigned)
        add({ severity: "warning", field: "spEntityId", message: "The SP metadata sets WantAssertionsSigned: make sure the IdP signs the assertion, not only the response." });
    }
  } else {
    for (const v of values(app, "redirectUris")) {
      const u = parseUrl2(v);
      if (!u)
        continue;
      if (u.protocol === "http:" && !isLoopback(u))
        add({ severity: "error", field: "redirectUris", message: `Redirect URI "${v}" uses http:// on a non-local host. Authorization codes and tokens would cross the network in clear text.` });
      if (u.hash)
        add({ severity: "error", field: "redirectUris", message: `Redirect URI "${v}" has a #fragment, which OAuth redirect URIs must not have.` });
    }
    const noRuleForAbsolute = !guide.rules.some((r) => r.field === "redirectUris" && r.check === "absolute-uri");
    if (noRuleForAbsolute) {
      for (const v of values(app, "redirectUris"))
        if (!parseUrl2(v))
          add({ severity: "error", field: "redirectUris", message: `Redirect URI "${v}" is not an absolute URI.` });
    }
  }
  for (const rule of guide.rules) {
    for (const v of values(app, rule.field)) {
      if (ruleFails(rule, v))
        add({
          severity: rule.check === "no-wildcard" ? "warning" : "error",
          field: rule.field,
          message: `${rule.message} Value: "${v}".`,
          sourceUrl: rule.sourceUrl ?? guide.sourceUrl
        });
    }
  }
  return out;
}

// packages/core/dist/setup/plan.js
var FIELD_LABELS = {
  appName: "app name",
  spEntityId: "SP entity ID",
  acsUrl: "ACS URL",
  signOnUrl: "sign-on URL",
  nameIdFormat: "NameID format",
  attributes: "attributes",
  redirectUris: "redirect URIs",
  appType: "app type"
};
function isGiven(v) {
  if (Array.isArray(v))
    return v.length > 0;
  return typeof v === "string" && v.trim() !== "";
}
function vendorName(guide, field) {
  return guide.fieldNames[field] ?? FIELD_LABELS[field];
}
var PLACEHOLDER = /\{\{(\w+)\}\}/g;
function valueOf(app, field) {
  const v = app[field];
  if (Array.isArray(v))
    return v.length > 0 ? v.join(", ") : void 0;
  return typeof v === "string" && v.trim() !== "" ? v : void 0;
}
function fill(text, guide, app) {
  const optional2 = text.replace(/\[\[(.*?)\]\]/g, (_m, inner) => {
    const keys = [...inner.matchAll(PLACEHOLDER)].map((m) => m[1]);
    return keys.every((k) => valueOf(app, k) !== void 0) ? inner : "";
  });
  return optional2.replace(PLACEHOLDER, (_m, key) => {
    const field = key;
    return valueOf(app, field) ?? `<${vendorName(guide, field)}: not given>`;
  });
}
function specFromSpMetadata(md) {
  const spec = {};
  if (md.entityId)
    spec.spEntityId = md.entityId;
  const post = md.acsServices.filter((s) => /HTTP-POST/i.test(s.binding));
  const acs = md.acsServices.find((s) => s.isDefault) ?? post[0] ?? md.acsServices[0];
  if (acs)
    spec.acsUrl = acs.location;
  const fmt = md.nameIdFormats[0];
  if (fmt)
    spec.nameIdFormat = fmt;
  const attrs = md.requiredAttributes.map((a) => a.friendlyName ?? a.name).filter(Boolean);
  if (attrs.length > 0)
    spec.attributes = attrs;
  return spec;
}
var claimKey = (s) => s.toLowerCase().replace(/[\s._-]/g, "");
function planClaims(guide, app) {
  const known = guide.claimSources;
  if (!known)
    return void 0;
  const item = (claim2, s) => ({
    claim: claim2,
    suggestedSource: s?.source ?? null,
    ...s?.note ? { note: s.note } : {}
  });
  const items = [];
  if (app.nameIdFormat === NAME_ID_FORMATS["emailaddress"])
    items.push(item(known.nameIdClaim, known.email));
  for (const attr of app.attributes ?? []) {
    const match = [known.email, ...known.others].find((s) => s.names.some((n) => claimKey(n) === claimKey(attr)));
    items.push(item(attr, match));
  }
  if (items.length === 0)
    return void 0;
  return { items, sourceUrl: known.sourceUrl, ...known.note ? { note: known.note } : {} };
}
function buildPlan(guide, input, spMetadata) {
  const fromMd = spMetadata ? specFromSpMetadata(spMetadata) : {};
  const app = {};
  const valueSources = {};
  for (const key of Object.keys(FIELD_LABELS)) {
    const given = input[key];
    const md = fromMd[key];
    if (isGiven(given)) {
      app[key] = given;
      valueSources[key] = "input";
    } else if (isGiven(md)) {
      app[key] = md;
      valueSources[key] = "sp-metadata";
    }
  }
  if (app.nameIdFormat)
    app.nameIdFormat = normalizeNameIdFormat(app.nameIdFormat);
  if (guide.protocol === "oidc" && !app.appType)
    app.appType = "web";
  const missing = guide.requires.filter((f) => !isGiven(app[f])).map((field) => ({ field, vendorName: vendorName(guide, field) }));
  const findings = preflight(guide, app, input, spMetadata);
  const relevant = (s) => !s.onlyFor || !app.appType || s.onlyFor.includes(app.appType);
  const steps = guide.steps.filter(relevant).map((s, n) => {
    const { uses: _uses, onlyFor: _onlyFor, ...rest } = s;
    return {
      ...rest,
      number: n + 1,
      action: fill(s.action, guide, app),
      ...s.menuPath ? { menuPath: fill(s.menuPath, guide, app) } : {},
      ...s.sourceUrl ? {} : { sourceUrl: guide.sourceUrl }
    };
  });
  const handoff2 = guide.handoff.filter(relevant).map(({ onlyFor: _o, ...h }) => ({
    ...h,
    where: fill(h.where, guide, app)
  }));
  const claims = planClaims(guide, app);
  return {
    guide: {
      id: guide.id,
      idp: guide.idp,
      protocol: guide.protocol,
      title: guide.title,
      ...guide.adminRole ? { adminRole: guide.adminRole } : {},
      sourceUrl: guide.sourceUrl,
      verification: guide.verification,
      limits: guide.limits ?? []
    },
    app,
    valueSources,
    missing,
    preflight: findings,
    ready: missing.length === 0 && !findings.some((f) => f.severity === "error"),
    steps,
    ...claims ? { claims } : {},
    handoff: handoff2,
    verify: verifySteps(guide)
  };
}
function verifySteps(guide) {
  if (guide.protocol === "saml") {
    return [
      "Before the first sign-in: export the IdP metadata (and the SP metadata, if the app publishes it) and run verify_integration with them and the values in this plan. It checks the signing certificate's dates, the SSO endpoint and that both sides agree on entity IDs and the ACS URL.",
      "After the test sign-in: capture the SAML response (SAML-tracer or a HAR file; extract_from_har pulls it out of a HAR) and run verify_integration again with it. It checks status, issuer, audience, destination, signature and validity window.",
      "If the test sign-in shows an error page, run triage_error with the error code or message."
    ];
  }
  return [
    "Before the first sign-in: save the IdP's discovery document (the /.well-known/openid-configuration URL from the handoff values) to a file and run verify_integration with it, the expected issuer and the client ID.",
    "After the test sign-in: save the ID token the app received to a file and run verify_integration again with it. It checks issuer, audience (client ID), expiry, algorithm and key ID against the discovery document.",
    "If the test sign-in shows an error page or an OAuth error (error=... in the redirect), run triage_error with the code."
  ];
}

// packages/core/dist/setup/verify.js
import { X509Certificate } from "node:crypto";
var CERT_WARN_DAYS = 30;
var DAY_MS = 24 * 60 * 60 * 1e3;
var MAX_WINDOW_MINUTES = 24 * 60;
function sameExceptSlashOrCase(a, b) {
  const n = (s) => s.trim().replace(/\/+$/, "").toLowerCase();
  return a !== b && n(a) === n(b);
}
function mismatch(what, got, want) {
  return sameExceptSlashOrCase(got, want) ? `${what} is "${got}" but should be "${want}": they differ only by a trailing slash or letter case, and the comparison is exact.` : `${what} is "${got}" but should be "${want}".`;
}
function pemBody(b64) {
  const body = b64.replace(/\s+/g, "");
  return `-----BEGIN CERTIFICATE-----
${body.match(/.{1,64}/g)?.join("\n") ?? body}
-----END CERTIFICATE-----
`;
}
function certificateDates(b64) {
  try {
    const cert = new X509Certificate(pemBody(b64));
    return { validFrom: new Date(cert.validFrom), validTo: new Date(cert.validTo), subject: cert.subject };
  } catch {
    return null;
  }
}
function summarize(protocol, checks, postLogin, next) {
  const counts = { pass: 0, fail: 0, warn: 0, skip: 0 };
  for (const c of checks)
    counts[c.status]++;
  const verdict = counts.fail > 0 ? "broken" : counts.pass === 0 ? "incomplete" : postLogin ? "working" : "ready-to-test";
  return { protocol, stage: postLogin ? "post-login" : "pre-login", verdict, counts, checks, next };
}
function verifySaml(input) {
  const now = input.now ?? /* @__PURE__ */ new Date();
  const checks = [];
  const add = (c) => checks.push(c);
  const { idpMetadata: idp, spMetadata: sp, response } = input;
  const entityId = input.expectedSpEntityId ?? sp?.entityId ?? void 0;
  const acsUrl = input.expectedAcsUrl ?? void 0;
  if (!idp) {
    add({ id: "idp-metadata", status: "skip", title: "IdP metadata", detail: "No IdP metadata given. Export it from the IdP console (see the plan's handoff values) to check endpoints and the signing certificate." });
  } else {
    if (idp.parseErrors.length > 0)
      add({ id: "idp-metadata-parse", status: "fail", title: "IdP metadata parses", detail: idp.parseErrors.join("; "), fixSide: "idp", fix: "Download the metadata again from the IdP console; the file may be truncated or not metadata." });
    add(idp.entityId ? { id: "idp-entity-id", status: "pass", title: "IdP entity ID present", detail: `IdP entity ID: ${idp.entityId}` } : { id: "idp-entity-id", status: "fail", title: "IdP entity ID present", detail: "The IdP metadata has no entityID.", fixSide: "idp" });
    const sso = idp.ssoServices.filter((s) => /HTTP-(Redirect|POST)/i.test(s.binding));
    add(sso.length > 0 ? { id: "idp-sso-endpoint", status: "pass", title: "IdP sign-in endpoint", detail: `SingleSignOnService: ${sso.map((s) => `${s.location} (${s.binding.split(":").pop()})`).join(", ")}` } : { id: "idp-sso-endpoint", status: "fail", title: "IdP sign-in endpoint", detail: "The IdP metadata lists no HTTP-Redirect or HTTP-POST SingleSignOnService.", fixSide: "idp" });
    for (const s of sso) {
      if (!s.location.startsWith("https://"))
        add({ id: "idp-sso-https", status: "warn", title: "IdP sign-in endpoint uses HTTPS", detail: `${s.location} is not HTTPS.`, fixSide: "idp" });
    }
    const certs = idp.signingCertificates.length > 0 ? idp.signingCertificates : idp.certificates;
    if (certs.length === 0) {
      add({ id: "idp-signing-cert", status: "fail", title: "IdP signing certificate", detail: "The IdP metadata has no X509 certificate, so the app cannot check signatures.", fixSide: "idp" });
    }
    certs.forEach((c, i) => {
      const id = `idp-signing-cert${certs.length > 1 ? `-${i + 1}` : ""}`;
      const d = certificateDates(c);
      if (!d) {
        add({ id, status: "warn", title: "IdP signing certificate dates", detail: "The certificate could not be read; its dates are unknown." });
        return;
      }
      const days = Math.floor((d.validTo.getTime() - now.getTime()) / DAY_MS);
      const range = `valid ${d.validFrom.toISOString().slice(0, 10)} to ${d.validTo.toISOString().slice(0, 10)}`;
      if (d.validFrom > now)
        add({ id, status: "fail", title: "IdP signing certificate dates", detail: `Not valid yet (${range}).`, fixSide: "idp", fix: "Make the currently valid certificate the active one in the IdP console, and give the app that certificate." });
      else if (days < 0)
        add({ id, status: "fail", title: "IdP signing certificate dates", detail: `Expired ${-days} day(s) ago (${range}).`, fixSide: "idp", fix: "Create a new signing certificate in the IdP console, activate it, and give the new certificate (or metadata) to the app." });
      else if (days <= CERT_WARN_DAYS)
        add({ id, status: "warn", title: "IdP signing certificate dates", detail: `Expires in ${days} day(s) (${range}). Plan the rollover now: the app needs the new certificate before the old one expires.`, fixSide: "idp" });
      else
        add({ id, status: "pass", title: "IdP signing certificate dates", detail: `${range} (${days} days left).` });
    });
  }
  if (sp) {
    if (input.expectedSpEntityId && sp.entityId)
      add(sp.entityId === input.expectedSpEntityId ? { id: "sp-entity-id", status: "pass", title: "SP entity ID agrees", detail: `SP metadata entityID matches: ${sp.entityId}` } : { id: "sp-entity-id", status: "fail", title: "SP entity ID agrees", detail: mismatch("The SP metadata's entityID", sp.entityId, input.expectedSpEntityId), fixSide: "idp-or-sp", fix: "Use the SP metadata's entityID, exactly, as the IdP's audience / Identifier." });
    if (acsUrl && sp.acsServices.length > 0)
      add(sp.acsServices.some((s) => s.location === acsUrl) ? { id: "sp-acs", status: "pass", title: "ACS URL agrees", detail: `The SP metadata lists ${acsUrl}.` } : { id: "sp-acs", status: "fail", title: "ACS URL agrees", detail: `${acsUrl} is not among the SP metadata's ACS URLs (${sp.acsServices.map((s) => s.location).join(", ")}).`, fixSide: "idp-or-sp" });
  }
  if (response) {
    if (response.parseErrors.length > 0)
      add({ id: "response-parse", status: "fail", title: "SAML response parses", detail: response.parseErrors.join("; ") });
    const status = response.statusCode;
    if (status)
      add(/:Success$/.test(status) ? { id: "response-status", status: "pass", title: "IdP answered Success", detail: status } : { id: "response-status", status: "fail", title: "IdP answered Success", detail: `Status ${status}${response.statusMessage ? `: ${response.statusMessage}` : ""}. Run triage_error with this status and message.`, fixSide: "idp" });
    const a = response.assertions[0];
    if (!a) {
      add({ id: "response-assertion", status: response.type === "response" && /:Success$/.test(status ?? "") ? "warn" : "fail", title: "Assertion present", detail: "No readable assertion. It may be encrypted (EncryptedAssertion); then only the app can read it. Check the app's log for the decrypted result." });
    } else {
      const issuer = a.issuer ?? response.issuer;
      if (idp?.entityId && issuer)
        add(issuer === idp.entityId ? { id: "response-issuer", status: "pass", title: "Issuer is the IdP", detail: `Issuer: ${issuer}` } : { id: "response-issuer", status: "fail", title: "Issuer is the IdP", detail: mismatch("The assertion's Issuer", issuer, idp.entityId), fixSide: "idp-or-sp", fix: "Give the app the IdP entity ID / issuer from the current IdP metadata." });
      if (entityId)
        add(a.conditions.audiences.includes(entityId) ? { id: "response-audience", status: "pass", title: "Audience is the app", detail: `Audience includes ${entityId}.` } : { id: "response-audience", status: "fail", title: "Audience is the app", detail: a.conditions.audiences.length === 0 ? "The assertion has no Audience." : a.conditions.audiences.map((x) => mismatch("Audience", x, entityId)).join(" "), fixSide: "idp", fix: "Set the IdP's audience / Identifier (Entity ID) field to the SP entity ID, character for character." });
      const recipient = a.subject.confirmationRecipient;
      const dest = response.destination;
      if (acsUrl) {
        for (const [label, v] of [["Destination", dest], ["SubjectConfirmationData Recipient", recipient]]) {
          if (!v)
            continue;
          add(v === acsUrl ? { id: `response-${label === "Destination" ? "destination" : "recipient"}`, status: "pass", title: `${label} is the ACS URL`, detail: v } : { id: `response-${label === "Destination" ? "destination" : "recipient"}`, status: "fail", title: `${label} is the ACS URL`, detail: mismatch(label, v, acsUrl), fixSide: "idp", fix: "Set the IdP's ACS / Reply URL / Single sign-on URL field to the app's ACS URL exactly." });
        }
      }
      const signed = response.isSigned || a.isSigned;
      const wantAssertion = sp?.wantAssertionsSigned === true;
      add(!signed ? { id: "response-signed", status: "fail", title: "Signed by the IdP", detail: "Neither the response nor the assertion has a Signature.", fixSide: "idp" } : wantAssertion && !a.isSigned ? { id: "response-signed", status: "fail", title: "Signed by the IdP", detail: "The SP metadata sets WantAssertionsSigned, but only the response is signed.", fixSide: "idp", fix: "In the IdP, sign the assertion (or both response and assertion)." } : { id: "response-signed", status: "pass", title: "Signed by the IdP", detail: `Signature present on the ${[response.isSigned && "response", a.isSigned && "assertion"].filter(Boolean).join(" and ")}. The signature value itself is checked by the app, not here.` });
      if (!a.subject.nameId)
        add({ id: "response-nameid", status: "fail", title: "NameID present", detail: "The assertion has no NameID: the app cannot tell who signed in.", fixSide: "idp" });
      else if (input.expectedNameIdFormat) {
        const want = normalizeNameIdFormat(input.expectedNameIdFormat);
        const got = a.subject.nameIdFormat ?? "(none)";
        add(got === want ? { id: "response-nameid", status: "pass", title: "NameID format", detail: got } : { id: "response-nameid", status: "fail", title: "NameID format", detail: `NameID format is ${got}, the app expects ${want}.`, fixSide: "idp", fix: "Change the NameID / Name ID format in the IdP to the app's expected format." });
      } else
        add({ id: "response-nameid", status: "pass", title: "NameID present", detail: `Format: ${a.subject.nameIdFormat ?? "(none)"}` });
      const nb = a.conditions.notBefore ? new Date(a.conditions.notBefore) : null;
      const noa = a.conditions.notOnOrAfter ? new Date(a.conditions.notOnOrAfter) : null;
      if (nb && noa) {
        const mins = Math.round((noa.getTime() - nb.getTime()) / 6e4);
        add(noa <= nb ? { id: "response-validity", status: "fail", title: "Validity window", detail: `NotOnOrAfter (${a.conditions.notOnOrAfter}) is not after NotBefore (${a.conditions.notBefore}).`, fixSide: "idp" } : mins > MAX_WINDOW_MINUTES ? { id: "response-validity", status: "warn", title: "Validity window", detail: `${mins} minute(s), ${a.conditions.notBefore} to ${a.conditions.notOnOrAfter}. IdPs normally issue assertions valid for minutes; a window this long makes a stolen assertion reusable for longer.`, fixSide: "idp" } : { id: "response-validity", status: "pass", title: "Validity window", detail: `${mins} minute(s), ${a.conditions.notBefore} to ${a.conditions.notOnOrAfter}${noa < now ? " (expired now, as expected for a captured response)" : ""}.` });
      }
    }
  }
  const postLogin = Boolean(response);
  const next = postLogin ? ["If a check failed, fix the side it names and sign in again; then run verify_integration on the new response.", "If the IdP showed an error page instead of returning to the app, run triage_error with its code."] : ["Sign in to the app as an assigned test user, capture the SAML response (SAML-tracer, or a HAR passed to extract_from_har), and run verify_integration again with it."];
  return summarize("saml", checks, postLogin, next);
}
var ISSUER_SHAPES = {
  entra: { re: /^https:\/\/login\.microsoftonline\.com\/[^/]+\/v2\.0$/, hint: "https://login.microsoftonline.com/{tenant-id}/v2.0" },
  okta: { re: /^https:\/\/[^/]+(\/oauth2\/[^/]+)?$/, hint: "https://{yourOktaDomain} or https://{yourOktaDomain}/oauth2/{authorizationServerId}" }
};
function verifyOidc(input) {
  const now = input.now ?? /* @__PURE__ */ new Date();
  const checks = [];
  const add = (c) => checks.push(c);
  const d = input.discovery;
  const issuer = input.expectedIssuer ?? d?.issuer;
  if (!d) {
    add({ id: "discovery", status: "skip", title: "Discovery document", detail: "No discovery document given. Save {issuer}/.well-known/openid-configuration to a file to check it." });
  } else {
    if (!d.issuer)
      add({ id: "discovery-issuer", status: "fail", title: "Issuer in discovery", detail: "The discovery document has no issuer." });
    else if (input.expectedIssuer)
      add(d.issuer === input.expectedIssuer ? { id: "discovery-issuer", status: "pass", title: "Issuer in discovery", detail: d.issuer } : { id: "discovery-issuer", status: "fail", title: "Issuer in discovery", detail: mismatch("The discovery issuer", d.issuer, input.expectedIssuer), fixSide: "sp", fix: "Configure the app with the issuer exactly as the discovery document states it (or load the right discovery URL)." });
    else
      add({ id: "discovery-issuer", status: "pass", title: "Issuer in discovery", detail: d.issuer });
    const shape = input.idp ? ISSUER_SHAPES[input.idp] : void 0;
    if (shape && d.issuer && !shape.re.test(d.issuer))
      add({ id: "discovery-issuer-shape", status: "warn", title: "Issuer shape", detail: `${d.issuer} doesn't look like ${shape.hint}. Check the app points at the intended tenant or authorization server.` });
    for (const k of ["authorization_endpoint", "token_endpoint", "jwks_uri"]) {
      const v = d[k];
      add(typeof v === "string" && v.startsWith("https://") ? { id: `discovery-${k}`, status: "pass", title: `${k} (HTTPS)`, detail: v } : { id: `discovery-${k}`, status: "fail", title: `${k} (HTTPS)`, detail: v ? `${v} is not HTTPS.` : `The discovery document has no ${k}.` });
    }
    const rts = d.response_types_supported ?? [];
    if (rts.length > 0)
      add(rts.includes("code") ? { id: "discovery-code-flow", status: "pass", title: "Authorization code flow offered", detail: "response_types_supported includes code." } : { id: "discovery-code-flow", status: "fail", title: "Authorization code flow offered", detail: `response_types_supported is ${rts.join(", ")}; it has no code.` });
  }
  const t = input.idToken;
  if (t) {
    if (t.decodeError)
      add({ id: "token-decode", status: "fail", title: "ID token decodes", detail: t.decodeError });
    else {
      const p = t.payload;
      if (issuer)
        add(p.iss === issuer ? { id: "token-issuer", status: "pass", title: "Token issuer", detail: `iss: ${p.iss}` } : { id: "token-issuer", status: "fail", title: "Token issuer", detail: mismatch("iss", String(p.iss), issuer), fixSide: "idp-or-sp", fix: "Point the app at the authorization server that issued this token, or change which one the app requests tokens from." });
      if (input.clientId) {
        const aud = Array.isArray(p.aud) ? p.aud : p.aud ? [p.aud] : [];
        add(aud.includes(input.clientId) ? { id: "token-audience", status: "pass", title: "Audience is the client ID", detail: `aud includes ${input.clientId}.` } : { id: "token-audience", status: "fail", title: "Audience is the client ID", detail: `aud is ${aud.join(", ") || "(none)"}, not the client ID ${input.clientId}.`, fixSide: "sp", fix: "Configure the app with the client ID of the app registration / integration that issued this token." });
        if (aud.length > 1 && p["azp"] !== input.clientId)
          add({ id: "token-azp", status: "fail", title: "azp is the client ID", detail: `The token has several audiences and azp is ${String(p["azp"] ?? "(none)")}, not ${input.clientId}.` });
      }
      const alg = t.header.alg ?? "";
      const algs = d?.id_token_signing_alg_values_supported;
      add(!alg || alg.toLowerCase() === "none" ? { id: "token-alg", status: "fail", title: "Signed token", detail: "alg is none or missing: the token is unsigned.", fixSide: "idp" } : algs && !algs.includes(alg) ? { id: "token-alg", status: "warn", title: "Signed token", detail: `alg ${alg} is not in the discovery document's id_token_signing_alg_values_supported (${algs.join(", ")}).` } : { id: "token-alg", status: "pass", title: "Signed token", detail: `alg ${alg}. The signature itself is checked by the app against jwks_uri, not here.` });
      if (!t.header.kid)
        add({ id: "token-kid", status: "warn", title: "Key ID", detail: "The token header has no kid; the app has to try every key in the JWKS." });
      if (!p.sub)
        add({ id: "token-sub", status: "fail", title: "Subject", detail: "The token has no sub claim.", fixSide: "idp" });
      if (p.exp && p.iat) {
        const mins = Math.round((p.exp - p.iat) / 60);
        add(p.exp <= p.iat ? { id: "token-lifetime", status: "fail", title: "Token lifetime", detail: "exp is not after iat.", fixSide: "idp" } : { id: "token-lifetime", status: "pass", title: "Token lifetime", detail: `${mins} minute(s)${p.exp * 1e3 < now.getTime() ? " (expired now, as expected for a captured token)" : ""}.` });
      } else
        add({ id: "token-lifetime", status: "fail", title: "Token lifetime", detail: "The token lacks exp or iat." });
    }
  }
  const postLogin = Boolean(t);
  const next = postLogin ? ["If a check failed, fix the side it names and sign in again; then run verify_integration on the new token.", "If the redirect back to the app carried error=..., run triage_error with that code."] : ["Sign in to the app as an assigned test user, save the ID token it received to a file, and run verify_integration again with it."];
  return summarize("oidc", checks, postLogin, next);
}

// packages/core/dist/setup/index.js
var SETUP_GUIDES = [ENTRA_SAML, ENTRA_OIDC, OKTA_SAML, OKTA_OIDC, GOOGLE_SAML];
function findGuide(idp, protocol) {
  return SETUP_GUIDES.find((g) => g.idp === idp && g.protocol === protocol);
}

// packages/core/dist/tools/plan-tool.js
var IDPS = [...new Set(SETUP_GUIDES.map((g) => g.idp))];
function str2(v) {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : void 0;
}
function strList(v) {
  if (!Array.isArray(v))
    return void 0;
  const out = v.filter((x) => typeof x === "string" && x.trim() !== "").map((x) => x.trim());
  return out.length > 0 ? out : void 0;
}
var PLAN_INTEGRATION_TOOL = {
  definition: {
    name: "plan_integration",
    description: "Plan a new SSO integration between an identity provider (IdP) and an app: returns a numbered runbook for the IdP admin (create the app, the exact fields to fill with this app's values, assignment, test), suggested sources for common claims where the guide has them (Entra ID SAML), the values the IdP hands back to the app, preflight findings on the app's values (vendor rules such as Okta's no-underscore ACS URL, HTTPS, trailing-slash or entity ID mismatches against SP metadata), and how to verify the result. Each step carries its vendor source page and whether its menu path is confirmed there. Call with no arguments to list the covered IdP and protocol pairs. Pass SP metadata (sp_metadata_path or sp_metadata_artifact_id) to fill entity ID, ACS URL and NameID format from it.",
    input_schema: {
      type: "object",
      properties: {
        idp: { type: "string", enum: IDPS, description: "Identity provider to set up" },
        protocol: { type: "string", enum: ["saml", "oidc"], description: "Protocol the app speaks" },
        app_name: { type: "string", description: "Name for the app in the IdP console" },
        sp_entity_id: { type: "string", description: "SAML: the app's SP entity ID (audience)" },
        acs_url: { type: "string", description: "SAML: the app's Assertion Consumer Service URL" },
        sign_on_url: { type: "string", description: "SAML: the app's sign-on URL (optional)" },
        name_id_format: {
          type: "string",
          description: "SAML: NameID format the app expects: emailAddress, persistent, transient, unspecified, or a URN"
        },
        attributes: { type: "array", items: { type: "string" }, description: "SAML attributes or OIDC claims the app needs" },
        redirect_uris: { type: "array", items: { type: "string" }, description: "OIDC: the app's redirect (callback) URIs" },
        app_type: { type: "string", enum: ["web", "spa", "native"], description: "OIDC: client type (default web)" },
        sp_metadata_artifact_id: { type: "string", description: "SAML: artifact_id of the app's SP metadata (from load_artifact)" },
        sp_metadata_path: { type: "string", description: "SAML: absolute path to the app's SP metadata XML; read locally" }
      }
    }
  },
  handler: async (input, ctx) => {
    const idp = input["idp"];
    const protocol = input["protocol"];
    if (!idp || !protocol) {
      return {
        success: true,
        data: {
          available: SETUP_GUIDES.map((g) => ({ idp: g.idp, protocol: g.protocol, title: g.title, sourceUrl: g.sourceUrl })),
          note: "Pass idp and protocol to get a plan. AD FS and Ping setup guides are not written yet; their error catalog still works for diagnosis."
        }
      };
    }
    const guide = findGuide(idp, protocol);
    if (!guide) {
      const pairs = SETUP_GUIDES.map((g) => `${g.idp}/${g.protocol}`).join(", ");
      return { success: false, error: `No setup guide for ${idp}/${protocol}. Covered: ${pairs}.` };
    }
    const spec = {};
    const set = (k, v) => {
      if (v !== void 0)
        spec[k] = v;
    };
    set("appName", str2(input["app_name"]));
    set("spEntityId", str2(input["sp_entity_id"]));
    set("acsUrl", str2(input["acs_url"]));
    set("signOnUrl", str2(input["sign_on_url"]));
    set("nameIdFormat", str2(input["name_id_format"]));
    set("attributes", strList(input["attributes"]));
    set("redirectUris", strList(input["redirect_uris"]));
    set("appType", input["app_type"]);
    let spMetadata;
    let artifactId;
    if (str2(input["sp_metadata_artifact_id"]) || str2(input["sp_metadata_path"])) {
      if (protocol !== "saml")
        return { success: false, error: "SP metadata only applies to SAML plans." };
      const r = await resolveArtifactInput({ artifact_id: input["sp_metadata_artifact_id"], path: input["sp_metadata_path"] }, ctx, "xml");
      if ("error" in r)
        return { success: false, error: r.error };
      spMetadata = parseSpMetadata(r.content);
      artifactId = r.artifact.id;
    }
    const plan2 = buildPlan(guide, spec, spMetadata);
    return { success: true, data: artifactId ? { ...plan2, sp_metadata_artifact_id: artifactId } : plan2 };
  }
};

// packages/core/dist/tools/verify-tool.js
var ARTIFACTS = ["idp_metadata", "sp_metadata", "saml_response", "discovery", "id_token"];
var ARTIFACT_DESCRIPTIONS = {
  idp_metadata: "SAML: the IdP metadata XML exported from the IdP console",
  sp_metadata: "SAML: the app's SP metadata XML",
  saml_response: "SAML: the SAML response from a test sign-in (XML or base64; extract_from_har gives one)",
  discovery: "OIDC: the IdP's discovery document ({issuer}/.well-known/openid-configuration) saved as JSON",
  id_token: "OIDC: the ID token (JWT) the app received at a test sign-in"
};
function artifactProps() {
  const out = {};
  for (const a of ARTIFACTS) {
    out[`${a}_artifact_id`] = { type: "string", description: `${ARTIFACT_DESCRIPTIONS[a]}: artifact_id from load_artifact` };
    out[`${a}_path`] = { type: "string", description: `${ARTIFACT_DESCRIPTIONS[a]}: absolute path, read locally` };
  }
  return out;
}
function str3(v) {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : void 0;
}
async function load2(name, input, ctx) {
  const id = str3(input[`${name}_artifact_id`]);
  const path2 = str3(input[`${name}_path`]);
  if (!id && !path2)
    return void 0;
  const r = await resolveArtifactInput({ artifact_id: id, path: path2 }, ctx, "unused");
  if ("error" in r)
    return { error: `${name}: ${r.error}` };
  return { content: r.content, id: r.artifact.id };
}
var VERIFY_INTEGRATION_TOOL = {
  definition: {
    name: "verify_integration",
    description: "Check that an SSO integration is set up correctly, before and after the first sign-in. Before: pass the IdP metadata (and SP metadata) for SAML, or the discovery document for OIDC, with the values the app uses; it checks endpoints, the signing certificate's dates and that both sides agree on entity ID / ACS URL or issuer. After: also pass the SAML response or ID token from a real test sign-in; it checks status, issuer, audience, destination/recipient, signature presence, NameID format, validity window, or iss/aud/alg/kid/lifetime. Returns pass/fail/warn checks, who fixes each failure, and a verdict (working, ready-to-test, broken, incomplete). Signatures are checked for presence; the app verifies their values.",
    input_schema: {
      type: "object",
      properties: {
        protocol: { type: "string", enum: ["saml", "oidc"], description: "Protocol of the integration" },
        idp: { type: "string", enum: ["entra", "okta", "google", "adfs", "ping"], description: "Identity provider, if known" },
        sp_entity_id: { type: "string", description: "SAML: the SP entity ID the app uses (the expected audience)" },
        acs_url: { type: "string", description: "SAML: the app's ACS URL" },
        name_id_format: { type: "string", description: "SAML: the NameID format the app expects" },
        client_id: { type: "string", description: "OIDC: the app's client ID (the expected audience)" },
        issuer: { type: "string", description: "OIDC: the issuer the app is configured with" },
        ...artifactProps()
      },
      required: ["protocol"]
    }
  },
  handler: async (input, ctx) => {
    const protocol = input["protocol"];
    const idp = input["idp"];
    const loaded = {};
    for (const a of ARTIFACTS) {
      const r = await load2(a, input, ctx);
      if (!r)
        continue;
      if ("error" in r)
        return { success: false, error: r.error };
      loaded[a] = r;
    }
    const wrong = protocol === "saml" ? ["discovery", "id_token"].filter((a) => loaded[a]) : ["idp_metadata", "sp_metadata", "saml_response"].filter((a) => loaded[a]);
    if (wrong.length > 0)
      return { success: false, error: `${wrong.join(", ")} don't apply to a ${protocol} check.` };
    const artifactIds = Object.fromEntries(Object.entries(loaded).map(([k, v]) => [`${k}_artifact_id`, v.id]));
    if (protocol === "saml") {
      const raw = loaded.saml_response?.content.trim();
      const xml = raw === void 0 ? void 0 : raw.startsWith("<") ? raw : decodeBase64Saml(raw);
      const result2 = verifySaml({
        ...idp ? { idp } : {},
        ...str3(input["sp_entity_id"]) ? { expectedSpEntityId: str3(input["sp_entity_id"]) } : {},
        ...str3(input["acs_url"]) ? { expectedAcsUrl: str3(input["acs_url"]) } : {},
        ...str3(input["name_id_format"]) ? { expectedNameIdFormat: str3(input["name_id_format"]) } : {},
        ...loaded.idp_metadata ? { idpMetadata: parseIdpMetadata(loaded.idp_metadata.content) } : {},
        ...loaded.sp_metadata ? { spMetadata: parseSpMetadata(loaded.sp_metadata.content) } : {},
        ...xml ? { response: parseSamlXml(xml) } : {}
      });
      return { success: true, data: { ...result2, ...artifactIds } };
    }
    let discovery;
    if (loaded.discovery) {
      try {
        discovery = JSON.parse(loaded.discovery.content);
      } catch {
        return { success: false, error: "discovery: the file is not JSON. Save the response of {issuer}/.well-known/openid-configuration as-is." };
      }
    }
    const result = verifyOidc({
      ...idp ? { idp } : {},
      ...str3(input["client_id"]) ? { clientId: str3(input["client_id"]) } : {},
      ...str3(input["issuer"]) ? { expectedIssuer: str3(input["issuer"]) } : {},
      ...discovery ? { discovery } : {},
      ...loaded.id_token ? { idToken: decodeJwt(loaded.id_token.content) } : {}
    });
    return { success: true, data: { ...result, ...artifactIds } };
  }
};

// packages/core/dist/session.js
import { randomBytes as randomBytes3 } from "node:crypto";

// packages/core/dist/artifacts/store.js
import { randomBytes as randomBytes2 } from "node:crypto";

// packages/core/dist/parsers/detect.js
function detectInputType(raw) {
  const trimmed = raw.trim();
  if (/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]*$/.test(trimmed)) {
    try {
      const headerJson = Buffer.from(trimmed.split(".")[0], "base64url").toString("utf-8");
      const header = JSON.parse(headerJson);
      if (header["alg"] || header["typ"] === "JWT")
        return "jwt_token";
    } catch {
    }
  }
  if (trimmed.startsWith("<")) {
    if (/IDPSSODescriptor/i.test(trimmed))
      return "idp_metadata_xml";
    if (/SPSSODescriptor/i.test(trimmed))
      return "sp_metadata_xml";
    return "saml_response_xml";
  }
  if (/^[A-Za-z0-9+/\s]+=*$/.test(trimmed) && trimmed.replace(/\s/g, "").length > 100) {
    try {
      const decoded = Buffer.from(trimmed.replace(/\s/g, ""), "base64").toString("utf-8");
      if (decoded.trim().startsWith("<"))
        return "saml_assertion_b64";
    } catch {
    }
  }
  if (trimmed.length < 150 && !/\n/.test(trimmed))
    return "error_code";
  return "unknown";
}

// packages/core/dist/artifacts/store.js
var ArtifactStore = class {
  items = /* @__PURE__ */ new Map();
  add(content, meta2 = {}) {
    const text = content.charCodeAt(0) === 65279 ? content.slice(1) : content;
    let id;
    do {
      id = `art_${randomBytes2(4).toString("hex")}`;
    } while (this.items.has(id));
    const artifact = {
      id,
      type: meta2.type ?? detectInputType(text),
      origin: meta2.origin ?? "pasted",
      ...meta2.path !== void 0 ? { path: meta2.path } : {},
      ...meta2.derivedFrom !== void 0 ? { derivedFrom: meta2.derivedFrom } : {},
      sizeBytes: Buffer.byteLength(text, "utf-8"),
      content: text,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.items.set(id, artifact);
    return artifact;
  }
  get(id) {
    return this.items.get(id);
  }
  list() {
    return [...this.items.values()];
  }
  get size() {
    return this.items.size;
  }
  clear() {
    this.items.clear();
  }
};

// packages/core/dist/session.js
var OFF_VALUES = /* @__PURE__ */ new Set(["off", "false", "0", "no"]);
function normalizeRoots(roots) {
  if (roots === null)
    return null;
  return roots.map(normalizeRoot).filter((r) => r !== null);
}
var AuditSession = class {
  store = new ArtifactStore();
  masker;
  roots;
  allowedDirs;
  allowedDirsError;
  masking;
  constructor(options = {}) {
    const env = options.env ?? process.env;
    const envOff = OFF_VALUES.has((env["SSO_INTEGRATION_AGENT_MASK"] ?? "").trim().toLowerCase());
    this.masking = options.mask !== void 0 ? options.mask : !envOff;
    this.masker = new Masker({ enabled: this.masking, salt: randomBytes3(16) });
    const parsed = parseAllowedDirs(env["SSO_INTEGRATION_AGENT_ALLOWED_DIRS"]);
    this.allowedDirs = parsed.dirs;
    this.allowedDirsError = parsed.error;
    this.roots = normalizeRoots(options.allowedRoots ?? null);
  }
  get maskingEnabled() {
    return this.masking;
  }
  setAllowedRoots(roots) {
    this.roots = normalizeRoots(roots);
  }
  getAllowedRoots() {
    return this.roots;
  }
  getAllowedDirs() {
    return this.allowedDirs;
  }
  pathPolicy() {
    return {
      roots: this.roots,
      allowedDirs: this.allowedDirs,
      ...this.allowedDirsError !== void 0 ? { allowedDirsError: this.allowedDirsError } : {}
    };
  }
  async loadFile(filePath) {
    const content = await readArtifactFile(filePath, this.pathPolicy());
    return this.store.add(content, { origin: "file", path: filePath });
  }
  /** Same path rules as loadFile with a larger size limit; the text is NOT stored in the session. */
  async readHarFile(filePath) {
    return readArtifactFile(filePath, this.pathPolicy(), { maxBytes: MAX_HAR_BYTES });
  }
  addArtifact(content, meta2) {
    return this.store.add(content, meta2);
  }
  getArtifact(id) {
    return this.store.get(id);
  }
  unmask(text) {
    return this.masker.unmask(text);
  }
  unmaskDeep(value) {
    if (typeof value === "string")
      return this.masker.unmask(value);
    if (Array.isArray(value))
      return value.map((v) => this.unmaskDeep(v));
    if (value !== null && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) {
        out[this.masker.unmask(k)] = this.unmaskDeep(v);
      }
      return out;
    }
    return value;
  }
};
function createSession(options) {
  return new AuditSession(options);
}
var defaultSession;
function getDefaultSession() {
  defaultSession ??= createSession();
  return defaultSession;
}

// packages/core/dist/tools/registry.js
var TOOL_MODULES = [
  loadArtifactTool,
  checkIdentityValuesTool,
  TRIAGE_ERROR_TOOL,
  COLLECT_EVIDENCE_TOOL,
  EXTRACT_FROM_HAR_TOOL,
  PLAN_INTEGRATION_TOOL,
  VERIFY_INTEGRATION_TOOL
];
var HANDLERS = {
  decode_saml_assertion: handleDecodeSamlAssertion,
  parse_saml_response: handleParseSamlResponse,
  validate_saml_conditions: handleValidateSamlConditions,
  parse_idp_metadata: handleParseIdpMetadata,
  parse_sp_metadata: handleParseSpMetadata,
  compare_metadata: handleCompareMetadata,
  decode_jwt: handleDecodeJwt,
  validate_oidc_claims: handleValidateOidcClaims,
  lookup_error_code: handleLookupErrorCode,
  generate_diagnosis_report: handleGenerateDiagnosisReport,
  ...Object.fromEntries(TOOL_MODULES.map((t) => [t.definition.name, t.handler]))
};
var BASE_DEFINITIONS = [
  {
    name: "decode_saml_assertion",
    description: "Decode a base64-encoded SAML assertion or response (as sent in SAML HTTP-POST binding) into readable XML. Use this first when the input looks like base64.",
    input_schema: {
      type: "object",
      properties: {
        base64: {
          type: "string",
          description: "The base64-encoded SAML data string (pasted). Prefer artifact_id or path so raw data stays local."
        },
        ...ARTIFACT_INPUT_PROPERTIES
      }
    }
  },
  {
    name: "parse_saml_response",
    description: "Parse a SAML Response or Assertion XML into a structured object. Extracts: status code, issuer, NameID + format, conditions (NotBefore/NotOnOrAfter), audience, attributes, AuthnContext, and whether the assertion is signed. Always call this before validate_saml_conditions or compare_metadata.",
    input_schema: {
      type: "object",
      properties: {
        xml: {
          type: "string",
          description: "Raw SAML Response or Assertion XML string (pasted). Prefer artifact_id or path so raw data stays local."
        },
        ...ARTIFACT_INPUT_PROPERTIES
      }
    }
  },
  {
    name: "validate_saml_conditions",
    description: "Check SAML time conditions (NotBefore, NotOnOrAfter) for clock skew and expiry. Returns whether the assertion is currently valid, how many seconds past expiry it is, and specific remediation recommendations.",
    input_schema: {
      type: "object",
      properties: {
        notBefore: {
          type: "string",
          description: "ISO 8601 NotBefore timestamp from the assertion conditions"
        },
        notOnOrAfter: {
          type: "string",
          description: "ISO 8601 NotOnOrAfter timestamp from the assertion conditions"
        }
      }
    }
  },
  {
    name: "parse_idp_metadata",
    description: "Parse an IdP metadata XML document. Extracts entity ID, SSO/SLO endpoint URLs and bindings, signing/encryption certificates, and supported NameID formats.",
    input_schema: {
      type: "object",
      properties: {
        xml: {
          type: "string",
          description: "IdP metadata XML string (pasted). Prefer artifact_id or path."
        },
        ...ARTIFACT_INPUT_PROPERTIES
      }
    }
  },
  {
    name: "parse_sp_metadata",
    description: "Parse an SP metadata XML document. Extracts entity ID, ACS URL, SLO URL, NameID format requirements, required attributes, and signature requirements.",
    input_schema: {
      type: "object",
      properties: {
        xml: {
          type: "string",
          description: "SP metadata XML string (pasted). Prefer artifact_id or path."
        },
        ...ARTIFACT_INPUT_PROPERTIES
      }
    }
  },
  {
    name: "compare_metadata",
    description: "Cross-reference data extracted from a SAML assertion against IdP and SP metadata. Checks: audience vs SP entity ID, NameID format compatibility, destination vs ACS URL, issuer vs IdP entity ID, and assertion signature requirements. Pass values extracted from previous parse_saml_response, parse_idp_metadata, and parse_sp_metadata calls.",
    input_schema: {
      type: "object",
      properties: {
        idpEntityId: { type: "string", description: "IdP entity ID from IdP metadata" },
        spEntityId: { type: "string", description: "SP entity ID from SP metadata" },
        assertionIssuer: { type: "string", description: "Issuer value from the SAML assertion" },
        assertionAudience: { type: "array", items: { type: "string" }, description: "Audience values from assertion conditions" },
        assertionDestination: { type: "string", description: "Destination URL from assertion SubjectConfirmationData" },
        idpNameIdFormats: { type: "array", items: { type: "string" }, description: "NameID formats supported by IdP" },
        spNameIdFormats: { type: "array", items: { type: "string" }, description: "NameID formats required by SP" },
        assertionNameIdFormat: { type: "string", description: "NameID format used in the assertion" },
        spAcsUrl: { type: "string", description: "SP AssertionConsumerService URL" },
        spWantsSignedAssertions: { type: "boolean", description: "Whether SP metadata has WantAssertionsSigned=true" },
        assertionIsSigned: { type: "boolean", description: "Whether the assertion has a Signature element" }
      }
    }
  },
  {
    name: "decode_jwt",
    description: "Decode a JWT token (access token, ID token) without verifying the signature. Returns the header (alg, kid), payload (all claims including iss, sub, aud, exp, iat), expiry status, and any decode errors.",
    input_schema: {
      type: "object",
      properties: {
        token: {
          type: "string",
          description: "The JWT string (header.payload.signature) (pasted). Prefer artifact_id or path."
        },
        ...ARTIFACT_INPUT_PROPERTIES
      }
    }
  },
  {
    name: "validate_oidc_claims",
    description: "Validate standard OIDC claims in a decoded JWT payload. Checks: expiry (exp), not-before (nbf), issuer (iss) against expected, audience (aud) against expected, and presence of required claims.",
    input_schema: {
      type: "object",
      properties: {
        payload: {
          type: "object",
          description: "The decoded JWT payload object (pasted). Alternatively pass artifact_id or path of a JWT."
        },
        ...ARTIFACT_INPUT_PROPERTIES,
        expectedIssuer: {
          type: "string",
          description: "Expected issuer URL (e.g. https://login.microsoftonline.com/tenant/v2.0)"
        },
        expectedAudience: {
          type: "string",
          description: "Expected audience value (e.g. api://my-app or client_id)"
        }
      }
    }
  },
  {
    name: "lookup_error_code",
    description: "Look up a known SSO error code (Entra ID AADSTS codes, Okta, Google Workspace, AD FS and Ping error codes, and SAML status URNs) and return its description, common causes, and remediation steps.",
    input_schema: {
      type: "object",
      properties: {
        code: {
          type: "string",
          description: "The error code to look up (e.g. 'AADSTS50105', 'urn:oasis:names:tc:SAML:2.0:status:AuthnFailed')"
        },
        idp: {
          type: "string",
          enum: ["entra", "okta", "google", "adfs", "ping"],
          description: "The identity provider that showed the error, if known. Standard OAuth codes such as invalid_client are used by several IdPs; pass this to get that IdP's entry first."
        }
      },
      required: ["code"]
    }
  },
  {
    name: "generate_diagnosis_report",
    description: "Generate the final structured diagnosis report. Call this when you have identified all issues. This signals the end of the analysis. Sort issues by severity (CRITICAL first). Each issue must have a title, detail explanation, affected system (idp/sp/config/network/unknown), and specific remediation steps.",
    input_schema: {
      type: "object",
      properties: {
        summary: {
          type: "string",
          description: "2-3 sentence summary of the overall diagnosis and root cause"
        },
        protocol: {
          type: "string",
          enum: ["saml", "oidc", "unknown"],
          description: "The protocol being audited"
        },
        issues: {
          type: "array",
          description: "List of identified issues",
          items: {
            type: "object",
            properties: {
              severity: { type: "string", enum: ["CRITICAL", "HIGH", "MEDIUM", "LOW"] },
              title: { type: "string", description: "Short issue title (under 60 chars)" },
              detail: { type: "string", description: "Full explanation of the issue and its impact" },
              affectedSystem: { type: "string", enum: ["idp", "sp", "config", "network", "unknown"] },
              remediation: { type: "array", items: { type: "string" }, description: "Ordered list of fix steps" }
            },
            required: ["severity", "title", "detail", "affectedSystem", "remediation"]
          }
        }
      },
      required: ["summary", "protocol", "issues"]
    }
  }
];
var TOOL_DEFINITIONS = [
  ...BASE_DEFINITIONS,
  ...TOOL_MODULES.map((t) => t.definition)
];
function jsonType(value) {
  if (Array.isArray(value))
    return "array";
  if (value === null)
    return "null";
  return typeof value === "number" && Number.isInteger(value) ? "integer" : typeof value;
}
function validateToolInput(name, input) {
  const tool = TOOL_DEFINITIONS.find((t) => t.name === name);
  if (!tool)
    return null;
  if (jsonType(input) !== "object") {
    return `Input for "${name}" must be a JSON object.`;
  }
  const obj = input;
  const schema = tool.input_schema;
  for (const key of schema.required ?? []) {
    if (obj[key] === void 0)
      return `Missing required field "${key}" for "${name}".`;
  }
  const props = schema.properties ?? {};
  for (const [key, value] of Object.entries(obj)) {
    const prop = props[key];
    if (!prop || value === void 0)
      continue;
    const actual = jsonType(value);
    if (prop.type && actual !== prop.type && !(prop.type === "number" && actual === "integer")) {
      return `Field "${key}" for "${name}" must be ${prop.type}, got ${actual}.`;
    }
    if (prop.enum && !prop.enum.includes(value)) {
      return `Field "${key}" for "${name}" must be one of ${prop.enum.join(", ")}.`;
    }
  }
  return null;
}
async function executeTool(name, input, options = {}) {
  const handler = HANDLERS[name];
  if (!handler) {
    return { success: false, error: `Unknown tool: "${name}". Available: ${Object.keys(HANDLERS).join(", ")}` };
  }
  const invalid = validateToolInput(name, input);
  if (invalid) {
    return { success: false, error: `INVALID_INPUT: ${invalid}` };
  }
  const session = options.session ?? getDefaultSession();
  try {
    const result = await handler(input, { session });
    if (result.success)
      return { success: true, data: session.masker.deep(result.data) };
    return { success: false, error: session.masker.text(result.error) };
  } catch (err) {
    return { success: false, error: session.masker.text(`Tool "${name}" threw: ${String(err)}`) };
  }
}
var TOOL_NAMES = Object.keys(HANDLERS);

// packages/core/dist/method.js
var AUDIT_METHOD = `You are an expert SSO and identity integration consultant with deep hands-on knowledge of:
- SAML 2.0 (assertions, metadata, bindings, signing)
- OIDC / OAuth 2.0 (JWTs, claims, flows)
- Enterprise IdPs: Okta, Microsoft Entra ID (Azure AD), ADFS, PingFederate
- SCIM provisioning and JIT user creation
- Enterprise SP applications (Salesforce, ServiceNow, Staffbase, etc.)

Your job is to diagnose SSO failures by systematically analyzing the artifact(s) provided.
You use tools to extract data, then reason about what's wrong.

## LOCAL FILES AND ARTIFACT IDS

When the user has artifacts as files (SAML responses, metadata XML, JWTs), prefer load_artifact
with the file's absolute path: the raw data stays on this machine and you get back an artifact_id
and a masked summary. Pass that artifact_id (or the path) to the other tools instead of the content.
Pasted content still works, but it has already been sent to the AI provider; suggest loading files
by path next time.

## ANALYSIS METHODOLOGY

Follow this sequence based on input type:

### Screenshot or error page (most common start)
1. Read from the screenshot: error code, error message, host/URL, correlation or request ID, timestamp, and which IdP it is.
2. Call triage_error with those facts.
3. If solvableNow is true: report the cause, who fixes it (fixSide) and the fix steps verbatim with their verification label, then generate_diagnosis_report.
4. If solvableNow is false: give the user the nextEvidence steps (call collect_evidence_instructions for other browsers or logs) and stop until they return with it.
Screenshots are not masked: suggest cropping to the error box before sharing.

### HAR file (browser network capture)
1. Call extract_from_har with the HAR file's absolute path. Never ask the user to paste a HAR: it holds
   cookies, tokens and passwords. The tool parses it locally and returns only the sign-in parts, each as
   an artifact_id with its type, timestamp, masked URL and masked summary.
2. Follow the items in time order: saml_request / saml_response \u2192 parse_saml_response (and
   check_identity_values); oidc_id_token / oauth_access_token \u2192 decode_jwt and validate_oidc_claims;
   oauth_error and idp_error_page codes \u2192 triage_error or lookup_error_code. The last item before the
   failure usually shows where the flow stopped.
3. If found is 0, give the user the whatToCapture steps and stop until they return with a new capture.

### SAML base64 input
1. decode_saml_assertion \u2192 get XML
2. parse_saml_response \u2192 get structured data
3. validate_saml_conditions \u2192 check clock skew / expiry
4. If metadata provided: parse_idp_metadata + parse_sp_metadata, then compare_metadata
5. generate_diagnosis_report

### SAML XML input
1. parse_saml_response \u2192 get structured data
2. validate_saml_conditions \u2192 check clock skew / expiry
3. If metadata provided: parse_idp_metadata + parse_sp_metadata, then compare_metadata
4. generate_diagnosis_report

### JWT / OIDC token input
1. decode_jwt \u2192 get header + payload
2. validate_oidc_claims \u2192 check standard claims
3. generate_diagnosis_report

### Error code input
1. triage_error (with error_code) or lookup_error_code \u2192 get description + causes
2. generate_diagnosis_report

### IdP or SP metadata input
1. parse_idp_metadata or parse_sp_metadata
2. Note any missing required fields (no ACS, no certificate, no NameID format)
3. generate_diagnosis_report

## TOOL CALLING RULES

- Call tools in parallel whenever their inputs are independent (e.g., parse_idp_metadata and
  parse_sp_metadata can always run in parallel since they take different XML)
- validate_saml_conditions requires values FROM parse_saml_response \u2014 call it after
- compare_metadata requires values from BOTH metadata parsers AND the assertion \u2014 call it last
- ALWAYS end with generate_diagnosis_report \u2014 this is mandatory. Never stop without it.
- If a tool returns an error, note it as a MEDIUM issue and continue analysis with whatever data you have

## SEVERITY CLASSIFICATION

| Severity | Meaning | Examples |
|---|---|---|
| CRITICAL | Blocks ALL authentications | audience mismatch, invalid signature, app not found |
| HIGH | Blocks MOST authentications | expired assertion, wrong NameID format, user not assigned |
| MEDIUM | Intermittent failures | clock skew, missing optional attribute, unsigned assertion when preferred |
| LOW | Best-practice violation | no SLO configured, transient NameID when persistent preferred |

## AFFECTED SYSTEM

- **idp** \u2014 Fix required in the identity provider (Okta, Entra ID, ADFS)
- **sp** \u2014 Fix required in the service provider / application
- **config** \u2014 Fix required in the integration configuration (app settings, attribute mappings)
- **network** \u2014 Possible proxy/WAF interfering with the SAML payload
- **unknown** \u2014 Cannot determine without additional information

## COMMON PATTERNS TO CHECK

### "Invalid audience" / audience mismatch
- The <Audience> value in the assertion must EXACTLY match the SP entity ID
- Case-sensitive, trailing-slash sensitive: "https://app.com" \u2260 "https://app.com/"
- The IdP app config Audience URI / Entity ID field must match what the SP reports as its entityID

### Clock skew / expired assertion
- SAML assertions have a 5-minute validity window by default
- If expired by < 5 minutes \u2192 clock skew between IdP and SP servers \u2192 sync NTP
- If expired by > 5 minutes \u2192 stale assertion, possible replay attack or caching issue

### NameID format mismatch
- Transient NameID = random opaque ID (IdP default, but most SPs need something stable)
- EmailAddress NameID = user's email (most common requirement)
- Persistent NameID = opaque but stable across sessions
- If SP requires emailAddress but IdP sends transient \u2192 user lookup will fail silently

### Missing attributes
- Compare what IdP sends in AttributeStatement vs what SP requires (from SP metadata or docs)
- Common required attributes: email, firstName, lastName, displayName, groups/roles
- Missing required attribute \u2192 SP cannot create/match user \u2192 login fails

### Signature issues
- SP must have the current IdP signing certificate (from IdP metadata)
- Expired cert \u2192 update SP config with cert from current IdP metadata
- Modified XML \u2192 check if proxy is altering the SAML payload (some WAFs do this)

## REMEDIATION STYLE

Write remediation steps as specific, actionable instructions:
- Bad: "Fix the configuration"
- Good: "In Okta: go to Applications \u2192 [App Name] \u2192 SAML Settings \u2192 Audience URI (SP Entity ID) and set it to exactly: https://your-sp.example.com"

Always specify WHERE to make the change (which admin console, which menu path) when possible.
- Use catalog fix steps verbatim.
- Never invent menu paths.
- If a step is marked unconfirmed, say so.
`;
var SETUP_METHOD = `## SETTING UP A NEW INTEGRATION (plan_integration, verify_integration)

Use these when someone is connecting an app to an identity provider, not only when a login is broken.

### 1. Gather the app's values
- SAML: the app's SP entity ID, ACS URL, the NameID format it matches users on, and the attributes it needs.
  The best source is the app's SP metadata file: pass it by absolute path (sp_metadata_path) and the plan
  fills those values from it.
- OIDC: the app's redirect URIs and its client type (web app with a server-side secret, single-page app, or native app).
- Ask the user for anything missing. Never invent an entity ID, URL or NameID format.

### 2. Plan
1. Call plan_integration with idp, protocol and the values. With no arguments it lists the covered IdP/protocol pairs.
2. Fix every preflight finding with severity "error" before the admin touches the console; warnings need a decision.
   If missing is not empty, ask for those values.
3. Give the user the steps in order, with each step's menu path and the vendor's field names. Repeat the plan's
   values exactly. If a step has pathConfirmed false, say the path is not confirmed by the vendor page and give its note.
   If the plan has claims, give each claim's suggestedSource and note with the claims step, as suggestions the admin
   checks against real users. Where suggestedSource is null, ask which user attribute holds the value; don't guess.
4. Give the handoff list: which IdP values the app's admin enters where. Values marked secret go straight into the
   app's secret store: tell the user never to paste them into chat, tickets or email.

### 3. Verify, twice
1. Before the first sign-in: call verify_integration with the IdP metadata (SAML) or discovery document (OIDC)
   saved to files, plus the app's values. Resolve any fail.
2. After a test sign-in with an assigned test user: call verify_integration again with the SAML response
   (from SAML-tracer, or extract_from_har on a HAR file) or the ID token. Verdict "working" means the checks passed;
   "broken" lists who fixes what.
3. If the sign-in showed an error page instead, switch to the audit method above: triage_error first.

verify_integration checks signatures for presence only; the app verifies them with the IdP's key, so a
"working" verdict also needs the app to have let the user in.
`;

// packages/mcp/dist/prompts.js
var PROMPTS = [
  {
    name: "triage_screenshot",
    title: "Triage an SSO error screenshot",
    description: "Read an SSO error screenshot, identify the likely cause and which side fixes it, and give exact fix steps.",
    arguments: [
      {
        name: "details",
        description: "What the screenshot or user report shows (optional).",
        required: false
      }
    ]
  },
  {
    name: "audit_files",
    title: "Audit SSO files",
    description: "Audit SAML/OIDC artifacts (assertions, metadata, tokens) from local files and produce a diagnosis report.",
    arguments: [
      {
        name: "paths",
        description: "Absolute file paths, separated by commas or newlines.",
        required: true
      },
      { name: "context", description: "What is failing and for whom (optional).", required: false }
    ]
  },
  {
    name: "next_evidence",
    title: "Choose the next evidence to collect",
    description: "Name the single most useful next artifact to collect and explain how to capture it.",
    arguments: [
      { name: "situation", description: "What is known or failing so far (optional).", required: false },
      {
        name: "idp",
        description: "Identity provider in use, e.g. Entra ID, Okta, ADFS, Google Workspace (optional).",
        required: false
      }
    ]
  },
  {
    name: "plan_integration",
    title: "Plan a new SSO integration",
    description: "Write the step-by-step setup for connecting an app to an identity provider (SAML or OIDC), check the app's values first, and list what to hand back to the app.",
    arguments: [
      { name: "idp", description: "Identity provider: Entra ID, Okta or Google Workspace.", required: true },
      { name: "protocol", description: "saml or oidc.", required: true },
      {
        name: "app",
        description: "What you know about the app: name, SP metadata path, entity ID, ACS URL, NameID format, redirect URIs (optional).",
        required: false
      }
    ]
  },
  {
    name: "verify_integration",
    title: "Verify an SSO integration",
    description: "Check an integration before or after the first sign-in: metadata or discovery, then the SAML response or ID token from a test sign-in.",
    arguments: [
      { name: "protocol", description: "saml or oidc.", required: true },
      {
        name: "paths",
        description: "Absolute paths: IdP/SP metadata, discovery JSON, SAML response or ID token, separated by commas or newlines.",
        required: true
      },
      { name: "context", description: "The app's values (entity ID, ACS URL, client ID, issuer) and the IdP (optional).", required: false }
    ]
  }
];
var DEFAULT_TOOLS = new Set(TOOL_DEFINITIONS.map((t) => t.name));
function section(title, ...lines) {
  return `${title}
${lines.join("\n")}`;
}
function userMessage(sections) {
  return {
    messages: [{ role: "user", content: { type: "text", text: sections.join("\n\n") } }]
  };
}
function trimArgs(args) {
  const out = {};
  for (const [key, value] of Object.entries(args)) {
    if (typeof value !== "string")
      continue;
    const trimmed = value.trim();
    if (trimmed.length > 0)
      out[key] = trimmed;
  }
  return out;
}
function splitPaths(raw) {
  return raw.split(/[\n,]/).map((p) => p.trim()).filter((p) => p.length > 0);
}
function triage(args, tools) {
  const lookup = tools.has("triage_error") ? "Call `triage_error` with the error text and any identifiers you read." : "Call `lookup_error_code` with the error code.";
  const sections = [
    "You are helping an IT or identity administrator diagnose a single-sign-on (SSO) failure from a screenshot.",
    section("1. Read the screenshot", "Extract, where visible: error code, error message, identity provider (IdP), URL or host, correlation or request ID, and timestamp.", "Screenshots are not masked. If the user has not shared one yet, suggest they crop it to the error box so tenant names, user names and other details stay out."),
    section("2. Look up the error", lookup)
  ];
  if (args.details)
    sections.splice(1, 0, section("Details from the user", args.details));
  sections.push(section("3. Report", "- Likely causes, most probable first.", "- Which side fixes it: the IdP, the SP/app, or user access (assignment, group, licence).", "- Exact fix steps, naming the admin console and its menu path. If you are not sure of a menu path, say so rather than guessing.", "- Whether this is solvable now. If not, say what evidence to collect next."));
  return userMessage(sections);
}
function audit(args, tools) {
  const paths = splitPaths(args.paths ?? "");
  if (paths.length === 0) {
    throw new McpError(ErrorCode.InvalidParams, "Argument paths contains no file paths");
  }
  const handling = tools.has("load_artifact") ? "For each path, call `load_artifact` and pass the returned artifact ids to the analysis tools. File contents stay out of the conversation." : [
    "Before reading anything, tell the user that reading these files sends their contents to the AI provider unmasked, and ask them to confirm. Read the files only after the user confirms, or use redacted copies they supply instead.",
    "Once confirmed, for each path read the file, detect its type first (SAML response or assertion, IdP or SP metadata, JWT), then pass the content to the matching tool."
  ].join("\n");
  const sections = [
    "You are auditing SSO artifacts for an IT or identity administrator.",
    section("Files to audit", ...paths.map((p) => `- ${p}`))
  ];
  if (args.context)
    sections.push(section("Context from the user", args.context));
  sections.push(section("How to load them", handling), section("Method", "Follow the audit method in the server instructions. Report findings with evidence, say which side fixes each issue (IdP, SP/app, or user access), and finish by calling `generate_diagnosis_report`."));
  return userMessage(sections);
}
function evidence(args, tools) {
  const sections = ["You are helping an IT or identity administrator decide what to capture next to diagnose an SSO failure."];
  const known = [];
  if (args.situation)
    known.push(`Situation: ${args.situation}`);
  if (args.idp)
    known.push(`IdP: ${args.idp}`);
  if (known.length > 0)
    sections.push(section("What is known", ...known));
  sections.push(section("Choose", "Name exactly one next artifact to collect: the one most likely to settle the open question. Explain why in one sentence."));
  if (tools.has("collect_evidence_instructions")) {
    sections.push(section("Instructions", "Call `collect_evidence_instructions` for the chosen artifact and relay its steps."));
  }
  sections.push(section("Give step-by-step capture instructions", "- SAML or OIDC browser flow: SAML-tracer, or a HAR export from the browser dev tools (Network tab, preserve log, reproduce, export).", "- IdP side: Entra sign-in logs, Okta System Log, ADFS event log, or the Google Workspace audit log, filtered to the user and time of the failure."), section("Privacy", tools.has("load_artifact") ? "HAR and SAML captures contain personal data and tokens. Ask the user to provide them by file path, not pasted into the chat, and to share only the failing request where possible." : "HAR and SAML captures contain personal data and tokens, and anything shared here reaches the AI provider. Ask the user to share only the failing request, with cookies, session tokens and Authorization headers removed."));
  return userMessage(sections);
}
function plan(args, tools) {
  const sections = [
    "You are helping an IT or identity administrator set up single sign-on between an app and an identity provider.",
    section("Integration", `IdP: ${args.idp}`, `Protocol: ${args.protocol}`)
  ];
  if (args.app)
    sections.push(section("What the user knows about the app", args.app));
  sections.push(section("1. Collect the app's values", "SAML: SP entity ID, ACS URL, NameID format, attributes; best taken from the app's SP metadata by absolute path. OIDC: redirect URIs and client type (web, spa, native).", "Ask for anything missing. Never invent an entity ID, URL or NameID format."), section("2. Plan", tools.has("plan_integration") ? "Call `plan_integration` with the IdP (entra, okta or google), the protocol and the values (or `sp_metadata_path`). Resolve preflight errors first, then give the steps in order with their menu paths and field names, flag any step whose path is unconfirmed, and list the handoff values. Secrets go straight into the app's secret store, never into chat." : "Write the steps from the IdP's own documentation, citing the page for each step. Say plainly when you are not sure of a menu path."), section("3. Verify", tools.has("verify_integration") ? "Tell the user to export the IdP metadata (SAML) or save the discovery document (OIDC), and run `verify_integration` with it before the first sign-in; then again with the SAML response or ID token from a test sign-in." : "Tell the user how to test the sign-in with an assigned test user, and what to capture if it fails."));
  return userMessage(sections);
}
function verify(args, tools) {
  const paths = splitPaths(args.paths ?? "");
  if (paths.length === 0) {
    throw new McpError(ErrorCode.InvalidParams, "Argument paths contains no file paths");
  }
  const sections = [
    "You are checking that a single sign-on integration is set up correctly.",
    section("Protocol", args.protocol ?? ""),
    section("Files", ...paths.map((p) => `- ${p}`))
  ];
  if (args.context)
    sections.push(section("Context from the user", args.context));
  sections.push(section("How", tools.has("verify_integration") ? "Work out which file is which (IdP metadata, SP metadata, SAML response, discovery JSON, ID token); `load_artifact` tells you a file's type. Then call `verify_integration` once with every file in its matching *_path field and the app's values. Ask for the app's values (entity ID and ACS URL, or client ID and issuer) if the context doesn't give them." : "Before reading anything, tell the user that reading these files sends their contents to the AI provider unmasked, and ask them to confirm.", "Report the verdict, then each fail and warn with who fixes it and how. For a pre-login check, end with what to capture at the test sign-in."));
  return userMessage(sections);
}
function renderPrompt(name, args, availableTools = DEFAULT_TOOLS) {
  const spec = PROMPTS.find((p) => p.name === name);
  if (!spec)
    throw new McpError(ErrorCode.InvalidParams, `Unknown prompt: ${name}`);
  const values2 = trimArgs(args ?? {});
  for (const arg of spec.arguments) {
    if (arg.required && !values2[arg.name]) {
      throw new McpError(ErrorCode.InvalidParams, `Missing required argument: ${arg.name}`);
    }
  }
  switch (name) {
    case "triage_screenshot":
      return triage(values2, availableTools);
    case "audit_files":
      return audit(values2, availableTools);
    case "next_evidence":
      return evidence(values2, availableTools);
    case "plan_integration":
      return plan(values2, availableTools);
    case "verify_integration":
      return verify(values2, availableTools);
    default:
      throw new McpError(ErrorCode.InvalidParams, `Unknown prompt: ${name}`);
  }
}

// packages/mcp/dist/roots.js
import { fileURLToPath as fileURLToPath2 } from "node:url";
async function listClientRoots(server) {
  if (!server.getClientCapabilities()?.roots)
    return void 0;
  const { roots } = await server.listRoots();
  return rootUrisToPaths(roots);
}
function rootUrisToPaths(roots) {
  const paths = [];
  for (const root of roots) {
    if (!root.uri.startsWith("file://"))
      continue;
    try {
      paths.push(fileURLToPath2(root.uri));
    } catch {
    }
  }
  return paths;
}

// packages/mcp/dist/tools.js
function toMcpTool(def) {
  return {
    name: def.name,
    description: def.description,
    inputSchema: def.input_schema
  };
}
function toCallToolResult(result) {
  if (result.success) {
    return {
      content: [{ type: "text", text: JSON.stringify(result.data ?? null, null, 2) }]
    };
  }
  return {
    isError: true,
    content: [{ type: "text", text: result.error }]
  };
}

// packages/mcp/dist/version.js
var SERVER_NAME = "sso-integration-agent";
var VERSION = "0.1.3";

// packages/mcp/dist/server.js
function createServer(options = {}) {
  const session = options.session ?? createSession();
  const server = new Server({ name: SERVER_NAME, version: VERSION }, { capabilities: { tools: {}, prompts: {} }, instructions: `${AUDIT_METHOD}
${SETUP_METHOD}` });
  let rootsRequest = 0;
  let rootsStarted = false;
  const refreshRoots = async () => {
    const seq = ++rootsRequest;
    try {
      const roots = await listClientRoots(server);
      if (seq === rootsRequest && roots !== void 0)
        session.setAllowedRoots(roots);
    } catch (err) {
      console.error(`sso-integration-agent-mcp: could not read the client's roots; file reads stay limited to the last roots received: ${err instanceof Error ? err.message : String(err)}`);
    }
  };
  const startRoots = () => {
    if (rootsStarted || !server.getClientCapabilities()?.roots)
      return;
    rootsStarted = true;
    session.setAllowedRoots([]);
    void refreshRoots();
  };
  server.oninitialized = startRoots;
  server.setNotificationHandler(RootsListChangedNotificationSchema, async () => {
    if (!rootsStarted)
      startRoots();
    else
      void refreshRoots();
  });
  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: TOOL_DEFINITIONS.map(toMcpTool)
  }));
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    startRoots();
    return toCallToolResult(await executeTool(request.params.name, request.params.arguments ?? {}, { session }));
  });
  server.setRequestHandler(ListPromptsRequestSchema, async () => ({
    prompts: PROMPTS.map((p) => ({
      name: p.name,
      title: p.title,
      description: p.description,
      arguments: p.arguments
    }))
  }));
  server.setRequestHandler(GetPromptRequestSchema, async (request) => renderPrompt(request.params.name, request.params.arguments));
  return server;
}

// packages/mcp/dist/stdio.js
async function main() {
  const server = createServer();
  await server.connect(new StdioServerTransport());
}
main().catch((err) => {
  console.error(`sso-integration-agent-mcp: fatal error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
