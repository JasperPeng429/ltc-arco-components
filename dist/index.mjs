import { jsx as J, jsxs as yn } from "react/jsx-runtime";
import { Select as bn, Tooltip as wn } from "@arco-design/web-react";
import { useMemoizedFn as ye, useRequest as Sn } from "ahooks";
import { isNil as bt, isArray as wt, debounce as vn } from "lodash";
import D, { memo as Ft, useMemo as _e, useState as ze, useRef as ne, useCallback as Ie, createElement as kn, createContext as xn, useContext as Cn, useEffect as nt } from "react";
const St = { value: "value", label: "label" }, On = ({
  options: e = [],
  fieldNames: t,
  value: n,
  onChange: r,
  ...o
}) => {
  const s = (t == null ? void 0 : t.value) ?? St.value, i = (t == null ? void 0 : t.label) ?? St.label, a = _e(() => t ? e.map((p) => ({
    value: p[s],
    label: p[i],
    extra: p
  })) : e, [e, s, i, t]), c = _e(() => bt(n) || !t ? n : o.labelInValue ? wt(n) ? n.map((p) => ({
    value: p[s],
    label: p[i]
  })) : { value: n[s], label: n[i] } : n, [n, t, s, i, o.labelInValue, o.mode]), d = ye((p, f) => {
    if (!r)
      return;
    if (!t) {
      r(p);
      return;
    }
    const v = o.mode === "multiple" || o.mode === "tags", g = wt(f) && f.every((u) => bt(u));
    if (o.labelInValue)
      if (g) {
        const u = v ? p.map((h) => ({
          [s]: h.value,
          [i]: h.label
        })) : { [s]: p.value, [i]: p.label };
        r(u);
      } else {
        const u = v ? f == null ? void 0 : f.map((h) => ({
          [s]: h.value,
          [i]: h.label
        })) : { [s]: f == null ? void 0 : f.value, [i]: f == null ? void 0 : f.label };
        r(u);
      }
    else
      r(p);
  });
  return /* @__PURE__ */ J(
    bn,
    {
      options: a,
      ...o,
      value: c,
      onChange: d
    }
  );
}, Pn = Ft(On), vt = 50, An = ({
  request: e,
  remoteSearch: t = !0,
  pagination: n = !1,
  cacheKey: r,
  debounceWait: o = 500,
  fieldNames: s,
  renderLabel: i,
  ...a
}) => {
  const c = typeof n == "object" ? n.pageSize ?? vt : vt, d = typeof n == "object" ? n.initialPage ?? 1 : 1, [p, f] = ze([]), v = ne(d), g = ne(""), u = ne(!0), h = (x, C) => {
    var _;
    return (_ = C.props.children) == null ? void 0 : _.toLowerCase().includes(x.toLowerCase());
  }, S = t ? !1 : a.filterOption ?? h, y = ye(async (x, C) => e({ keyword: x, page: C, pageSize: c })), {
    data: l = [],
    loading: A,
    run: $
  } = Sn(y, {
    manual: !0,
    cacheKey: r,
    onSuccess: (x, [, C]) => {
      n && (f(C === d ? x : (_) => [..._, ...x]), u.current = x.length >= c);
    }
  }), k = _e(() => {
    const x = n ? p : l || [], C = (s == null ? void 0 : s.label) ?? "label";
    return i ? x.map((_) => ({
      ..._,
      [C]: i(_)
    })) : x;
  }, [p, l]), E = Ie(
    vn((x) => {
      $(x, d);
    }, o),
    [$, o]
  ), m = ye((x) => {
    var C;
    x ? k.length === 0 && (v.current = d, $("", d)) : t && g.current && (g.current = "", v.current = d, $("", d)), (C = a.onVisibleChange) == null || C.call(a, x);
  }), b = ye((x) => {
    g.current = x, v.current = d, n && f([]), E(x);
  }), F = ye((x) => {
    var P;
    if (!n || !u.current || A)
      return;
    const { scrollTop: C, scrollHeight: _, clientHeight: T } = x;
    _ - C - T < 50 && (v.current += 1, $(g.current, v.current)), (P = a.onPopupScroll) == null || P.call(a, x);
  });
  return /* @__PURE__ */ J(
    Pn,
    {
      loading: A,
      showSearch: {
        retainInputValue: !1,
        retainInputValueWhileSelect: !t
      },
      ...a,
      fieldNames: s,
      options: k,
      filterOption: S,
      onVisibleChange: m,
      onSearch: t ? b : a.onSearch,
      onPopupScroll: n ? F : a.onPopupScroll
    }
  );
}, uo = Ft(An);
function $n(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(n) {
    return t[n] === void 0 && (t[n] = e(n)), t[n];
  };
}
var En = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, In = /* @__PURE__ */ $n(
  function(e) {
    return En.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), I = "-ms-", Se = "-moz-", O = "-webkit-", Bt = "comm", Fe = "rule", pt = "decl", Nn = "@import", Tn = "@namespace", Ht = "@keyframes", Rn = "@layer", Wt = Math.abs, ft = String.fromCharCode, rt = Object.assign;
function Mn(e, t) {
  return M(e, 0) ^ 45 ? (((t << 2 ^ M(e, 0)) << 2 ^ M(e, 1)) << 2 ^ M(e, 2)) << 2 ^ M(e, 3) : 0;
}
function Yt(e) {
  return e.trim();
}
function K(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function w(e, t, n) {
  return e.replace(t, n);
}
function Ne(e, t, n) {
  return e.indexOf(t, n);
}
function M(e, t) {
  return e.charCodeAt(t) | 0;
}
function ae(e, t, n) {
  return e.slice(t, n);
}
function Y(e) {
  return e.length;
}
function Gt(e) {
  return e.length;
}
function be(e, t) {
  return t.push(e), e;
}
function jn(e, t) {
  return e.map(t).join("");
}
function kt(e, t) {
  return e.filter(function(n) {
    return !K(n, t);
  });
}
var Be = 1, ue = 1, Xt = 0, H = 0, R = 0, fe = "";
function He(e, t, n, r, o, s, i, a) {
  return { value: e, root: t, parent: n, type: r, props: o, children: s, line: Be, column: ue, length: i, return: "", siblings: a };
}
function ee(e, t) {
  return rt(He("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function de(e) {
  for (; e.root; )
    e = ee(e.root, { children: [e] });
  be(e, e.siblings);
}
function Dn() {
  return R;
}
function _n() {
  return R = H > 0 ? M(fe, --H) : 0, ue--, R === 10 && (ue = 1, Be--), R;
}
function G() {
  return R = H < Xt ? M(fe, H++) : 0, ue++, R === 10 && (ue = 1, Be++), R;
}
function te() {
  return M(fe, H);
}
function Te() {
  return H;
}
function We(e, t) {
  return ae(fe, e, t);
}
function ke(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function zn(e) {
  return Be = ue = 1, Xt = Y(fe = e), H = 0, [];
}
function Ln(e) {
  return fe = "", e;
}
function Ue(e) {
  return Yt(We(H - 1, ot(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Vn(e) {
  for (; (R = te()) && R < 33; )
    G();
  return ke(e) > 2 || ke(R) > 3 ? "" : " ";
}
function Fn(e, t) {
  for (; --t && G() && !(R < 48 || R > 102 || R > 57 && R < 65 || R > 70 && R < 97); )
    ;
  return We(e, Te() + (t < 6 && te() == 32 && G() == 32));
}
function ot(e) {
  for (; G(); )
    switch (R) {
      case e:
        return H;
      case 34:
      case 39:
        e !== 34 && e !== 39 && ot(R);
        break;
      case 40:
        e === 41 && ot(e);
        break;
      case 92:
        G();
        break;
    }
  return H;
}
function Bn(e, t) {
  for (; G() && e + R !== 47 + 10; )
    if (e + R === 42 + 42 && te() === 47)
      break;
  return "/*" + We(t, H - 1) + "*" + ft(e === 47 ? e : G());
}
function Hn(e) {
  for (; !ke(te()); )
    G();
  return We(e, H);
}
function Wn(e) {
  return Ln(Re("", null, null, null, [""], e = zn(e), 0, [0], e));
}
function Re(e, t, n, r, o, s, i, a, c) {
  for (var d = 0, p = 0, f = i, v = 0, g = 0, u = 0, h = 1, S = 1, y = 1, l = 0, A = "", $ = o, k = s, E = r, m = A; S; )
    switch (u = l, l = G()) {
      case 40:
        if (u != 108 && M(m, f - 1) == 58) {
          Ne(m += w(Ue(l), "&", "&\f"), "&\f", Wt(d ? a[d - 1] : 0)) != -1 && (y = -1);
          break;
        }
      case 34:
      case 39:
      case 91:
        m += Ue(l);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        m += Vn(u);
        break;
      case 92:
        m += Fn(Te() - 1, 7);
        continue;
      case 47:
        switch (te()) {
          case 42:
          case 47:
            be(Yn(Bn(G(), Te()), t, n, c), c), (ke(u || 1) == 5 || ke(te() || 1) == 5) && Y(m) && ae(m, -1, void 0) !== " " && (m += " ");
            break;
          default:
            m += "/";
        }
        break;
      case 123 * h:
        a[d++] = Y(m) * y;
      case 125 * h:
      case 59:
      case 0:
        switch (l) {
          case 0:
          case 125:
            S = 0;
          case 59 + p:
            y == -1 && (m = w(m, /\f/g, "")), g > 0 && (Y(m) - f || h === 0 && u === 47) && be(g > 32 ? Ct(m + ";", r, n, f - 1, c) : Ct(w(m, " ", "") + ";", r, n, f - 2, c), c);
            break;
          case 59:
            m += ";";
          default:
            if (be(E = xt(m, t, n, d, p, o, a, A, $ = [], k = [], f, s), s), l === 123)
              if (p === 0)
                Re(m, t, E, E, $, s, f, a, k);
              else {
                switch (v) {
                  case 99:
                    if (M(m, 3) === 110)
                      break;
                  case 108:
                    if (M(m, 2) === 97)
                      break;
                  default:
                    p = 0;
                  case 100:
                  case 109:
                  case 115:
                }
                p ? Re(e, E, E, r && be(xt(e, E, E, 0, 0, o, a, A, o, $ = [], f, k), k), o, k, f, a, r ? $ : k) : Re(m, E, E, E, [""], k, 0, a, k);
              }
        }
        d = p = g = 0, h = y = 1, A = m = "", f = i;
        break;
      case 58:
        f = 1 + Y(m), g = u;
      default:
        if (h < 1) {
          if (l == 123)
            --h;
          else if (l == 125 && h++ == 0 && _n() == 125)
            continue;
        }
        switch (m += ft(l), l * h) {
          case 38:
            y = p > 0 ? 1 : (m += "\f", -1);
            break;
          case 44:
            a[d++] = (Y(m) - 1) * y, y = 1;
            break;
          case 64:
            te() === 45 && (m += Ue(G())), v = te(), p = f = Y(A = m += Hn(Te())), l++;
            break;
          case 45:
            u === 45 && Y(m) == 2 && (h = 0);
        }
    }
  return s;
}
function xt(e, t, n, r, o, s, i, a, c, d, p, f) {
  for (var v = o - 1, g = o === 0 ? s : [""], u = Gt(g), h = 0, S = 0, y = 0; h < r; ++h)
    for (var l = 0, A = ae(e, v + 1, v = Wt(S = i[h])), $ = e; l < u; ++l)
      ($ = Yt(S > 0 ? g[l] + " " + A : w(A, /&\f/g, g[l]))) && (c[y++] = $);
  return He(e, t, n, o === 0 ? Fe : a, c, d, p, f);
}
function Yn(e, t, n, r) {
  return He(e, t, n, Bt, ft(Dn()), ae(e, 2, -2), 0, r);
}
function Ct(e, t, n, r, o) {
  return He(e, t, n, pt, ae(e, 0, r), ae(e, r + 1, -1), r, o);
}
function qt(e, t, n) {
  switch (Mn(e, t)) {
    case 5103:
      return O + "print-" + e + e;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
      return O + e + e;
    case 4855:
      return O + e.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + e;
    case 4789:
      return Se + e + e;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return O + e + Se + e + I + e + e;
    case 5936:
      switch (M(e, t + 11)) {
        case 114:
          return O + e + I + w(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        case 108:
          return O + e + I + w(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        case 45:
          return O + e + I + w(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
    case 6828:
    case 4268:
    case 2903:
      return O + e + I + e + e;
    case 6165:
      return O + e + I + "flex-" + e + e;
    case 5187:
      return O + e + w(e, /(\w+).+(:[^]+)/, O + "box-$1$2" + I + "flex-$1$2") + e;
    case 5443:
      return O + e + I + "flex-item-" + w(e, /flex-|-self/g, "") + (K(e, /flex-|baseline/) ? "" : I + "grid-row-" + w(e, /flex-|-self/g, "")) + e;
    case 4675:
      return O + e + I + "flex-line-pack" + w(e, /align-content|flex-|-self/g, "") + e;
    case 5548:
      return O + e + I + w(e, "shrink", "negative") + e;
    case 5292:
      return O + e + I + w(e, "basis", "preferred-size") + e;
    case 6060:
      return O + "box-" + w(e, "-grow", "") + O + e + I + w(e, "grow", "positive") + e;
    case 4554:
      return O + w(e, /([^-])(transform)/g, "$1" + O + "$2") + e;
    case 6187:
      return w(w(w(e, /(zoom-|grab)/, O + "$1"), /(image-set)/, O + "$1"), e, "") + e;
    case 5495:
    case 3959:
      return w(e, /(image-set\([^]*)/, O + "$1$`$1");
    case 4968:
      return w(w(e, /(.+:)(flex-)?(.*)/, O + "box-pack:$3" + I + "flex-pack:$3"), /space-between/, "justify") + O + e + e;
    case 4200:
      if (!K(e, /flex-|baseline/))
        return I + "grid-column-align" + ae(e, t) + e;
      break;
    case 2592:
    case 3360:
      return I + w(e, "template-", "") + e;
    case 4384:
    case 3616:
      return n && n.some(function(r, o) {
        return t = o, K(r.props, /grid-\w+-end/);
      }) ? ~Ne(e + (n = n[t].value), "span", 0) ? e : I + w(e, "-start", "") + e + I + "grid-row-span:" + (~Ne(n, "span", 0) ? K(n, /\d+/) : +K(n, /\d+/) - +K(e, /\d+/)) + ";" : I + w(e, "-start", "") + e;
    case 4896:
    case 4128:
      return n && n.some(function(r) {
        return K(r.props, /grid-\w+-start/);
      }) ? e : I + w(w(e, "-end", "-span"), "span ", "") + e;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return w(e, /(.+)-inline(.+)/, O + "$1$2") + e;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (Y(e) - 1 - t > 6)
        switch (M(e, t + 1)) {
          case 109:
            if (M(e, t + 4) !== 45)
              break;
          case 102:
            return w(e, /(.+:)(.+)-([^]+)/, "$1" + O + "$2-$3$1" + Se + (M(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          case 115:
            return ~Ne(e, "stretch", 0) ? qt(w(e, "stretch", "fill-available"), t, n) + e : e;
        }
      break;
    case 5152:
    case 5920:
      return w(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(r, o, s, i, a, c, d) {
        return I + o + ":" + s + d + (i ? I + o + "-span:" + (a ? c : +c - +s) + d : "") + e;
      });
    case 4949:
      if (M(e, t + 6) === 121)
        return w(e, ":", ":" + O) + e;
      break;
    case 6444:
      switch (M(e, M(e, 14) === 45 ? 18 : 11)) {
        case 120:
          return w(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + O + (M(e, 14) === 45 ? "inline-" : "") + "box$3$1" + O + "$2$3$1" + I + "$2box$3") + e;
        case 100:
          return w(e, ":", ":" + I) + e;
      }
      break;
    case 5719:
    case 2647:
    case 2135:
    case 3927:
    case 2391:
      return w(e, "scroll-", "scroll-snap-") + e;
  }
  return e;
}
function Le(e, t) {
  for (var n = "", r = 0; r < e.length; r++)
    n += t(e[r], r, e, t) || "";
  return n;
}
function Gn(e, t, n, r) {
  switch (e.type) {
    case Rn:
      if (e.children.length)
        break;
    case Nn:
    case Tn:
    case pt:
      return e.return = e.return || e.value;
    case Bt:
      return "";
    case Ht:
      return e.return = e.value + "{" + Le(e.children, r) + "}";
    case Fe:
      if (!Y(e.value = e.props.join(",")))
        return "";
  }
  return Y(n = Le(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
function Xn(e) {
  var t = Gt(e);
  return function(n, r, o, s) {
    for (var i = "", a = 0; a < t; a++)
      i += e[a](n, r, o, s) || "";
    return i;
  };
}
function qn(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function Un(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case pt:
        e.return = qt(e.value, e.length, n);
        return;
      case Ht:
        return Le([ee(e, { value: w(e.value, "@", "@" + O) })], r);
      case Fe:
        if (e.length)
          return jn(n = e.props, function(o) {
            switch (K(o, r = /(::plac\w+|:read-\w+)/)) {
              case ":read-only":
              case ":read-write":
                de(ee(e, { props: [w(o, /:(read-\w+)/, ":" + Se + "$1")] })), de(ee(e, { props: [o] })), rt(e, { props: kt(n, r) });
                break;
              case "::placeholder":
                de(ee(e, { props: [w(o, /:(plac\w+)/, ":" + O + "input-$1")] })), de(ee(e, { props: [w(o, /:(plac\w+)/, ":" + Se + "$1")] })), de(ee(e, { props: [w(o, /:(plac\w+)/, I + "input-$1")] })), de(ee(e, { props: [o] })), rt(e, { props: kt(n, r) });
                break;
            }
            return "";
          });
    }
}
var Ke, Je;
const ce = typeof process < "u" && process.env !== void 0 && (process.env.REACT_APP_SC_ATTR || process.env.SC_ATTR) || "data-styled", Ut = "active", Kt = "data-styled-version", Ye = "6.4.2", ht = `/*!sc*/
`, ve = typeof window < "u" && typeof document < "u";
function Ot(e) {
  if (typeof process < "u" && process.env !== void 0) {
    const t = process.env[e];
    if (t !== void 0 && t !== "")
      return t !== "false";
  }
}
const Kn = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : (Je = (Ke = Ot("REACT_APP_SC_DISABLE_SPEEDY")) !== null && Ke !== void 0 ? Ke : Ot("SC_DISABLE_SPEEDY")) !== null && Je !== void 0 ? Je : typeof process < "u" && process.env !== void 0 && process.env.NODE_ENV !== "production"), Jn = "sc-keyframes-", Zn = process.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

`, 2: `Can't collect styles once you've consumed a \`ServerStyleSheet\`'s styles! \`ServerStyleSheet\` is a one off instance for each server-side render cycle.

- Are you trying to reuse it across renders?
- Are you accidentally calling collectStyles twice?

`, 3: `Streaming SSR is only supported in a Node.js environment; Please do not try to call this method in the browser.

`, 4: `The \`StyleSheetManager\` expects a valid target or sheet prop!

- Does this error occur on the client and is your target falsy?
- Does this error occur on the server and is the sheet falsy?

`, 5: `The clone method cannot be used on the client!

- Are you running in a client-like environment on the server?
- Are you trying to run SSR on the client?

`, 6: `Trying to insert a new style tag, but the given Node is unmounted!

- Are you using a custom target that isn't mounted?
- Does your document not have a valid head element?
- Have you accidentally removed a style tag manually?

`, 7: 'ThemeProvider: Please return an object from your "theme" prop function, e.g.\n\n```js\ntheme={() => ({})}\n```\n\n', 8: `ThemeProvider: Please make your "theme" prop an object.

`, 9: "Missing document `<head>`\n\n", 10: `Cannot find a StyleSheet instance. Usually this happens if there are multiple copies of styled-components loaded at once. Check out this issue for how to troubleshoot and fix the common cases where this situation can happen: https://github.com/styled-components/styled-components/issues/1941#issuecomment-417862021

`, 11: `_This error was replaced with a dev-time warning, it will be deleted for v4 final._ [createGlobalStyle] received children which will not be rendered. Please use the component without passing children elements.

`, 12: "It seems you are interpolating a keyframe declaration (%s) into an untagged string. Please wrap your string in the css\\`\\` helper which ensures the styles are injected correctly. See https://styled-components.com/docs/api#css\n\n", 13: `%s is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.

`, 14: `ThemeProvider: "theme" prop is required.

`, 15: "A stylis plugin has been supplied that is not named. We need a name for each plugin to be able to prevent styling collisions between different stylis configurations within the same app. Before you pass your plugin to `<StyleSheetManager stylisPlugins={[]}>`, please make sure each plugin is uniquely-named, e.g.\n\n```js\nObject.defineProperty(importedPlugin, 'name', { value: 'some-unique-name' });\n```\n\n", 16: `Reached the limit of how many styled components may be created at group %s.
You may only create up to 1,073,741,824 components. If you're creating components dynamically,
as for instance in your render method then you may be running into this limitation.

`, 17: `CSSStyleSheet could not be found on HTMLStyleElement.
Has styled-components' style tag been unmounted or altered by another script?

`, 18: `Accessing \`useTheme\` hook outside of a \`<ThemeProvider>\` element.

\`\`\`jsx
import { useTheme } from 'styled-components';
export function StyledCompoent({ children }) {
  const theme = useTheme();
  return <div style={{ width: theme.sizes.full }}>{children}</div>;
}

import { StyledComponent } from './StyledComponent';
import { theme } from './theme';
export function App() {
  return (
    <ThemeProvider theme={theme}>
      <StyledComponent />
    </ThemeProvider>
  );
}
\`\`\`

If you need access to the theme in an uncertain composition scenario, \`React.useContext(ThemeContext)\` will not emit an error if there is no \`ThemeProvider\` ancestor.
` } : {};
function Ce(e, ...t) {
  return process.env.NODE_ENV === "production" ? new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`) : new Error(function(...n) {
    let r = n[0];
    const o = [];
    for (let s = 1, i = n.length; s < i; s += 1)
      o.push(n[s]);
    return o.forEach((s) => {
      r = r.replace(/%[a-z]/, s);
    }), r;
  }(Zn[e], ...t).trim());
}
const Qn = 1 << 30;
let Me = /* @__PURE__ */ new Map(), Ve = /* @__PURE__ */ new Map(), je = 1;
const Pe = (e) => {
  if (Me.has(e))
    return Me.get(e);
  for (; Ve.has(je); )
    je++;
  const t = je++;
  if (process.env.NODE_ENV !== "production" && ((0 | t) < 0 || t > Qn))
    throw Ce(16, `${t}`);
  return Me.set(e, t), Ve.set(t, e), t;
}, er = (e) => Ve.get(e), tr = (e, t) => {
  je = t + 1, Me.set(e, t), Ve.set(t, e);
}, Pt = /invalid hook call/i, Ae = /* @__PURE__ */ new Set(), nr = (e, t) => {
  if (process.env.NODE_ENV !== "production") {
    const n = `The component ${e}${t ? ` with the id of "${t}"` : ""} has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.
See https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.
`, r = console.error;
    try {
      let o = !0;
      console.error = (s, ...i) => {
        Pt.test(s) ? (o = !1, Ae.delete(n)) : r(s, ...i);
      }, typeof D.useState == "function" && D.useState(null), o && !Ae.has(n) && (console.warn(n), Ae.add(n));
    } catch (o) {
      Pt.test(o.message) && Ae.delete(n);
    } finally {
      console.error = r;
    }
  }
}, mt = Object.freeze([]), pe = Object.freeze({});
function rr(e, t, n = pe) {
  return e.theme !== n.theme && e.theme || t || n.theme;
}
const or = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, sr = /(^-|-$)/g;
function Jt(e) {
  return e.replace(or, "-").replace(sr, "");
}
const ir = /(a)(d)/gi, At = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function Zt(e) {
  let t, n = "";
  for (t = Math.abs(e); t > 52; t = t / 52 | 0)
    n = At(t % 52) + n;
  return (At(t % 52) + n).replace(ir, "$1-$2");
}
const st = 5381, se = (e, t) => {
  let n = t.length;
  for (; n; )
    e = 33 * e ^ t.charCodeAt(--n);
  return e;
}, Qt = (e) => se(st, e);
function ar(e) {
  return Zt(Qt(e) >>> 0);
}
function gt(e) {
  return process.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function De(e) {
  return typeof e == "string" && (process.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
function cr(e) {
  return De(e) ? `styled.${e}` : `Styled(${gt(e)})`;
}
const en = Symbol.for("react.memo"), lr = Symbol.for("react.forward_ref"), dr = { contextType: !0, defaultProps: !0, displayName: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, propTypes: !0, type: !0 }, ur = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, tn = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, pr = { [lr]: { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, [en]: tn };
function $t(e) {
  return ("type" in (t = e) && t.type.$$typeof) === en ? tn : "$$typeof" in e ? pr[e.$$typeof] : dr;
  var t;
}
const fr = Object.defineProperty, hr = Object.getOwnPropertyNames, mr = Object.getOwnPropertySymbols, gr = Object.getOwnPropertyDescriptor, yr = Object.getPrototypeOf, br = Object.prototype;
function nn(e, t, n) {
  if (typeof t != "string") {
    const r = yr(t);
    r && r !== br && nn(e, r, n);
    const o = hr(t).concat(mr(t)), s = $t(e), i = $t(t);
    for (let a = 0; a < o.length; ++a) {
      const c = o[a];
      if (!(c in ur || n && n[c] || i && c in i || s && c in s)) {
        const d = gr(t, c);
        try {
          fr(e, c, d);
        } catch {
        }
      }
    }
  }
  return e;
}
function Ge(e) {
  return typeof e == "function";
}
const wr = Symbol.for("react.forward_ref");
function rn(e) {
  return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === wr && "styledComponentId" in e;
}
function we(e, t) {
  return e && t ? e + " " + t : e || t || "";
}
function Et(e, t) {
  return e.join(t || "");
}
function le(e) {
  return e !== null && typeof e == "object" && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function it(e, t, n = !1) {
  if (!n && !le(e) && !Array.isArray(e))
    return t;
  if (Array.isArray(t))
    for (let r = 0; r < t.length; r++)
      e[r] = it(e[r], t[r]);
  else if (le(t))
    for (const r in t)
      e[r] = it(e[r], t[r]);
  return e;
}
function on(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
const Sr = class {
  constructor(e) {
    this.groupSizes = new Uint32Array(512), this.length = 512, this.tag = e, this._cGroup = 0, this._cIndex = 0;
  }
  indexOfGroup(e) {
    if (e === this._cGroup)
      return this._cIndex;
    let t = this._cIndex;
    if (e > this._cGroup)
      for (let n = this._cGroup; n < e; n++)
        t += this.groupSizes[n];
    else
      for (let n = this._cGroup - 1; n >= e; n--)
        t -= this.groupSizes[n];
    return this._cGroup = e, this._cIndex = t, t;
  }
  insertRules(e, t) {
    if (e >= this.groupSizes.length) {
      const o = this.groupSizes, s = o.length;
      let i = s;
      for (; e >= i; )
        if (i <<= 1, i < 0)
          throw Ce(16, `${e}`);
      this.groupSizes = new Uint32Array(i), this.groupSizes.set(o), this.length = i;
      for (let a = s; a < i; a++)
        this.groupSizes[a] = 0;
    }
    let n = this.indexOfGroup(e + 1), r = 0;
    for (let o = 0, s = t.length; o < s; o++)
      this.tag.insertRule(n, t[o]) && (this.groupSizes[e]++, n++, r++);
    r > 0 && this._cGroup > e && (this._cIndex += r);
  }
  clearGroup(e) {
    if (e < this.length) {
      const t = this.groupSizes[e], n = this.indexOfGroup(e), r = n + t;
      this.groupSizes[e] = 0;
      for (let o = n; o < r; o++)
        this.tag.deleteRule(n);
      t > 0 && this._cGroup > e && (this._cIndex -= t);
    }
  }
  getGroup(e) {
    let t = "";
    if (e >= this.length || this.groupSizes[e] === 0)
      return t;
    const n = this.groupSizes[e], r = this.indexOfGroup(e), o = r + n;
    for (let s = r; s < o; s++)
      t += this.tag.getRule(s) + ht;
    return t;
  }
}, vr = `style[${ce}][${Kt}="${Ye}"]`, kr = new RegExp(`^${ce}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), It = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, at = (e) => {
  if (!e)
    return document;
  if (It(e))
    return e;
  if ("getRootNode" in e) {
    const t = e.getRootNode();
    if (It(t))
      return t;
  }
  return document;
}, xr = (e, t, n) => {
  const r = n.split(",");
  let o;
  for (let s = 0, i = r.length; s < i; s++)
    (o = r[s]) && e.registerName(t, o);
}, Cr = (e, t) => {
  var n;
  const r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(ht), o = [];
  for (let s = 0, i = r.length; s < i; s++) {
    const a = r[s].trim();
    if (!a)
      continue;
    const c = a.match(kr);
    if (c) {
      const d = 0 | parseInt(c[1], 10), p = c[2];
      d !== 0 && (tr(p, d), xr(e, p, c[3]), e.getTag().insertRules(d, o)), o.length = 0;
    } else
      o.push(a);
  }
}, Ze = (e) => {
  const t = at(e.options.target).querySelectorAll(vr);
  for (let n = 0, r = t.length; n < r; n++) {
    const o = t[n];
    o && o.getAttribute(ce) !== Ut && (Cr(e, o), o.parentNode && o.parentNode.removeChild(o));
  }
};
let ge = !1;
function Or() {
  if (ge !== !1)
    return ge;
  if (typeof document < "u") {
    const e = document.head.querySelector('meta[property="csp-nonce"]');
    if (e)
      return ge = e.nonce || e.getAttribute("content") || void 0;
    const t = document.head.querySelector('meta[name="sc-nonce"]');
    if (t)
      return ge = t.getAttribute("content") || void 0;
  }
  return ge = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
const sn = (e, t) => {
  const n = document.head, r = e || n, o = document.createElement("style"), s = ((c) => {
    const d = Array.from(c.querySelectorAll(`style[${ce}]`));
    return d[d.length - 1];
  })(r), i = s !== void 0 ? s.nextSibling : null;
  o.setAttribute(ce, Ut), o.setAttribute(Kt, Ye);
  const a = t || Or();
  return a && o.setAttribute("nonce", a), r.insertBefore(o, i), o;
}, Pr = class {
  constructor(e, t) {
    this.element = sn(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((n) => {
      var r;
      if (n.sheet)
        return n.sheet;
      const o = (r = n.getRootNode().styleSheets) !== null && r !== void 0 ? r : document.styleSheets;
      for (let s = 0, i = o.length; s < i; s++) {
        const a = o[s];
        if (a.ownerNode === n)
          return a;
      }
      throw Ce(17);
    })(this.element), this.length = 0;
  }
  insertRule(e, t) {
    try {
      return this.sheet.insertRule(t, e), this.length++, !0;
    } catch {
      return !1;
    }
  }
  deleteRule(e) {
    this.sheet.deleteRule(e), this.length--;
  }
  getRule(e) {
    const t = this.sheet.cssRules[e];
    return t && t.cssText ? t.cssText : "";
  }
}, Ar = class {
  constructor(e, t) {
    this.element = sn(e, t), this.nodes = this.element.childNodes, this.length = 0;
  }
  insertRule(e, t) {
    if (e <= this.length && e >= 0) {
      const n = document.createTextNode(t);
      return this.element.insertBefore(n, this.nodes[e] || null), this.length++, !0;
    }
    return !1;
  }
  deleteRule(e) {
    this.element.removeChild(this.nodes[e]), this.length--;
  }
  getRule(e) {
    return e < this.length ? this.nodes[e].textContent : "";
  }
};
let Nt = ve;
const $r = { isServer: !ve, useCSSOMInjection: !Kn };
class Xe {
  static registerId(t) {
    return Pe(t);
  }
  constructor(t = pe, n = {}, r) {
    this.options = Object.assign(Object.assign({}, $r), t), this.gs = n, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(r), this.server = !!t.isServer, !this.server && ve && Nt && (Nt = !1, Ze(this)), on(this, () => ((o) => {
      const s = o.getTag(), { length: i } = s;
      let a = "";
      for (let c = 0; c < i; c++) {
        const d = er(c);
        if (d === void 0)
          continue;
        const p = o.names.get(d);
        if (p === void 0 || !p.size)
          continue;
        const f = s.getGroup(c);
        if (f.length === 0)
          continue;
        const v = ce + ".g" + c + '[id="' + d + '"]';
        let g = "";
        for (const u of p)
          u.length > 0 && (g += u + ",");
        a += f + v + '{content:"' + g + '"}' + ht;
      }
      return a;
    })(this));
  }
  rehydrate() {
    !this.server && ve && Ze(this);
  }
  reconstructWithOptions(t, n = !0) {
    const r = new Xe(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
    return r.keyframeIds = new Set(this.keyframeIds), !this.server && ve && t.target !== this.options.target && at(this.options.target) !== at(t.target) && Ze(r), r;
  }
  allocateGSInstance(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }
  getTag() {
    return this.tag || (this.tag = (t = (({ useCSSOMInjection: n, target: r, nonce: o }) => n ? new Pr(r, o) : new Ar(r, o))(this.options), new Sr(t)));
    var t;
  }
  hasNameForId(t, n) {
    var r, o;
    return (o = (r = this.names.get(t)) === null || r === void 0 ? void 0 : r.has(n)) !== null && o !== void 0 && o;
  }
  registerName(t, n) {
    Pe(t), t.startsWith(Jn) && this.keyframeIds.add(t);
    const r = this.names.get(t);
    r ? r.add(n) : this.names.set(t, /* @__PURE__ */ new Set([n]));
  }
  insertRules(t, n, r) {
    this.registerName(t, n), this.getTag().insertRules(Pe(t), r);
  }
  clearNames(t) {
    this.names.has(t) && this.names.get(t).clear();
  }
  clearRules(t) {
    this.getTag().clearGroup(Pe(t)), this.clearNames(t);
  }
  clearTag() {
    this.tag = void 0;
  }
}
const an = /* @__PURE__ */ new WeakSet(), Er = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexShrink: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 };
function Ir(e, t) {
  return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || e in Er || e.startsWith("--") ? String(t).trim() : t + "px";
}
const oe = 47;
function Tt(e) {
  if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45)
    return e;
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
const Nr = Symbol.for("sc-keyframes");
function ct(e) {
  return typeof e == "object" && e !== null && Nr in e;
}
function cn(e) {
  return Ge(e) && !(e.prototype && e.prototype.isReactComponent);
}
const ln = (e) => e == null || e === !1 || e === "", Tr = Symbol.for("react.client.reference");
function Rt(e) {
  return e.$$typeof === Tr;
}
function Mt(e) {
  const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
  console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function dn(e, t) {
  for (const n in e) {
    const r = e[n];
    e.hasOwnProperty(n) && !ln(r) && (Array.isArray(r) && an.has(r) || Ge(r) ? t.push(Tt(n) + ":", r, ";") : le(r) ? (t.push(n + " {"), dn(r, t), t.push("}")) : t.push(Tt(n) + ": " + Ir(n, r) + ";"));
  }
}
function ie(e, t, n, r, o = []) {
  if (ln(e))
    return o;
  const s = typeof e;
  if (s === "string")
    return o.push(e), o;
  if (s === "function") {
    if (Rt(e))
      return process.env.NODE_ENV !== "production" && Mt(e), o;
    if (cn(e) && t) {
      const i = e(t);
      return process.env.NODE_ENV === "production" || typeof i != "object" || Array.isArray(i) || ct(i) || le(i) || i === null || console.error(`${gt(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), ie(i, t, n, r, o);
    }
    return o.push(e), o;
  }
  if (Array.isArray(e)) {
    for (let i = 0; i < e.length; i++)
      ie(e[i], t, n, r, o);
    return o;
  }
  return rn(e) ? (o.push(`.${e.styledComponentId}`), o) : ct(e) ? (n ? (e.inject(n, r), o.push(e.getName(r))) : o.push(e), o) : Rt(e) ? (process.env.NODE_ENV !== "production" && Mt(e), o) : le(e) ? e.toString !== Object.prototype.toString ? (o.push(e.toString()), o) : (dn(e, o), o) : (o.push(e.toString()), o);
}
const Rr = Qt(Ye);
class Mr {
  constructor(t, n, r) {
    this.rules = t, this.componentId = n, this.baseHash = se(Rr, n), this.baseStyle = r, Xe.registerId(n);
  }
  generateAndInjectStyles(t, n, r) {
    let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(t, n, r) : "";
    {
      let s = "";
      for (let i = 0; i < this.rules.length; i++) {
        const a = this.rules[i];
        if (typeof a == "string")
          s += a;
        else if (a)
          if (cn(a)) {
            const c = a(t);
            typeof c == "string" ? s += c : c != null && c !== !1 && (process.env.NODE_ENV === "production" || typeof c != "object" || Array.isArray(c) || ct(c) || le(c) || console.error(`${gt(a)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), s += Et(ie(c, t, n, r)));
          } else
            s += Et(ie(a, t, n, r));
      }
      if (s) {
        this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
        const i = r.hash ? r.hash + s : s;
        let a = this.dynamicNameCache.get(i);
        if (!a) {
          if (a = Zt(se(se(this.baseHash, r.hash), s) >>> 0), this.dynamicNameCache.size >= 200) {
            const c = this.dynamicNameCache.keys().next().value;
            c !== void 0 && this.dynamicNameCache.delete(c);
          }
          this.dynamicNameCache.set(i, a);
        }
        if (!n.hasNameForId(this.componentId, a)) {
          const c = r(s, "." + a, void 0, this.componentId);
          n.insertRules(this.componentId, a, c);
        }
        o = we(o, a);
      }
    }
    return o;
  }
}
const jr = /&/g;
function un(e, t) {
  let n = 0;
  for (; --t >= 0 && e.charCodeAt(t) === 92; )
    n++;
  return !(1 & ~n);
}
function Qe(e) {
  const t = e.length;
  let n = "", r = 0, o = 0, s = 0, i = !1, a = !1;
  for (let c = 0; c < t; c++) {
    const d = e.charCodeAt(c);
    if (s !== 0 || i || d !== oe || e.charCodeAt(c + 1) !== 42)
      if (i)
        d === 42 && e.charCodeAt(c + 1) === oe && (i = !1, c++);
      else if (d !== 34 && d !== 39 || un(e, c)) {
        if (s === 0)
          if (d === 123)
            o++;
          else if (d === 125) {
            if (o--, o < 0) {
              a = !0;
              let p = c + 1;
              for (; p < t; ) {
                const f = e.charCodeAt(p);
                if (f === 59 || f === 10)
                  break;
                p++;
              }
              p < t && e.charCodeAt(p) === 59 && p++, o = 0, c = p - 1, r = p;
              continue;
            }
            o === 0 && (n += e.substring(r, c + 1), r = c + 1);
          } else
            d === 59 && o === 0 && (n += e.substring(r, c + 1), r = c + 1);
      } else
        s === 0 ? s = d : s === d && (s = 0);
    else
      i = !0, c++;
  }
  return a || o !== 0 || s !== 0 ? (r < t && o === 0 && s === 0 && (n += e.substring(r)), n) : e;
}
function pn(e, t) {
  const n = t + " ", r = "," + n;
  for (let o = 0; o < e.length; o++) {
    const s = e[o];
    if (s.type === "rule") {
      s.value = (n + s.value).replaceAll(",", r);
      const i = s.props, a = [];
      for (let c = 0; c < i.length; c++)
        a[c] = n + i[c];
      s.props = a;
    }
    Array.isArray(s.children) && s.type !== "@keyframes" && pn(s.children, t);
  }
  return e;
}
function Dr({ options: e = pe, plugins: t = mt } = pe) {
  let n, r, o;
  const s = (v, g, u) => u.startsWith(r) && u.endsWith(r) && u.replaceAll(r, "").length > 0 ? `.${n}` : v, i = t.slice();
  i.push((v) => {
    v.type === Fe && v.value.includes("&") && (o || (o = new RegExp(`\\${r}\\b`, "g")), v.props[0] = v.props[0].replace(jr, r).replace(o, s));
  }), e.prefix && i.push(Un), i.push(Gn);
  let a = [];
  const c = Xn(i.concat(qn((v) => a.push(v)))), d = (v, g = "", u = "", h = "&") => {
    n = h, r = g, o = void 0;
    const S = function(l) {
      const A = l.indexOf("//") !== -1, $ = l.indexOf("}") !== -1;
      if (!A && !$)
        return l;
      if (!A)
        return Qe(l);
      const k = l.length;
      let E = "", m = 0, b = 0, F = 0, x = 0, C = 0, _ = !1;
      for (; b < k; ) {
        const T = l.charCodeAt(b);
        if (T !== 34 && T !== 39 || un(l, b))
          if (F === 0)
            if (T === oe && b + 1 < k && l.charCodeAt(b + 1) === 42) {
              for (b += 2; b + 1 < k && (l.charCodeAt(b) !== 42 || l.charCodeAt(b + 1) !== oe); )
                b++;
              b += 2;
            } else if (T !== 40)
              if (T !== 41)
                if (x > 0)
                  b++;
                else if (T === 42 && b + 1 < k && l.charCodeAt(b + 1) === oe)
                  E += l.substring(m, b), b += 2, m = b, _ = !0;
                else if (T === oe && b + 1 < k && l.charCodeAt(b + 1) === oe) {
                  for (E += l.substring(m, b); b < k && l.charCodeAt(b) !== 10; )
                    b++;
                  m = b, _ = !0;
                } else
                  T === 123 ? C++ : T === 125 && C--, b++;
              else
                x > 0 && x--, b++;
            else
              x++, b++;
          else
            b++;
        else
          F === 0 ? F = T : F === T && (F = 0), b++;
      }
      return _ ? (m < k && (E += l.substring(m)), C === 0 ? E : Qe(E)) : C === 0 ? l : Qe(l);
    }(v);
    let y = Wn(u || g ? u + " " + g + " { " + S + " }" : S);
    return e.namespace && (y = pn(y, e.namespace)), a = [], Le(y, c), a;
  }, p = e;
  let f = st;
  for (let v = 0; v < t.length; v++)
    t[v].name || Ce(15), f = se(f, t[v].name);
  return p != null && p.namespace && (f = se(f, p.namespace)), p != null && p.prefix && (f = se(f, "p")), d.hash = f !== st ? f.toString() : "", d;
}
const _r = new Xe(), zr = Dr(), fn = D.createContext({ shouldForwardProp: void 0, styleSheet: _r, stylis: zr, stylisPlugins: void 0 });
fn.Consumer;
function Lr() {
  return D.useContext(fn);
}
const hn = D.createContext(void 0);
hn.Consumer;
const jt = Object.prototype.hasOwnProperty, et = {};
function Vr(e, t) {
  const n = typeof e != "string" ? "sc" : Jt(e);
  et[n] = (et[n] || 0) + 1;
  const r = n + "-" + ar(Ye + n + et[n]);
  return t ? t + "-" + r : r;
}
let tt;
function Fr(e, t, n) {
  const r = rn(e), o = e, s = !De(e), { attrs: i = mt, componentId: a = Vr(t.displayName, t.parentComponentId), displayName: c = cr(e) } = t, d = t.displayName && t.componentId ? Jt(t.displayName) + "-" + t.componentId : t.componentId || a, p = r && o.attrs ? o.attrs.concat(i).filter(Boolean) : i;
  let { shouldForwardProp: f } = t;
  if (r && o.shouldForwardProp) {
    const h = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      const S = t.shouldForwardProp;
      f = (y, l) => h(y, l) && S(y, l);
    } else
      f = h;
  }
  const v = new Mr(n, d, r ? o.componentStyle : void 0);
  function g(h, S) {
    return function(y, l, A) {
      const { attrs: $, componentStyle: k, defaultProps: E, foldedComponentIds: m, styledComponentId: b, target: F } = y, x = D.useContext(hn), C = Lr(), _ = y.shouldForwardProp || C.shouldForwardProp;
      process.env.NODE_ENV !== "production" && D.useDebugValue && D.useDebugValue(b);
      const T = rr(l, x, E) || pe;
      let P, B;
      {
        const q = D.useRef(null), L = q.current;
        if (L !== null && L[1] === T && L[2] === C.styleSheet && L[3] === C.stylis && L[7] === k && function(Z, z, V) {
          const N = Z, j = z;
          let U = 0;
          for (const re in j)
            if (jt.call(j, re) && (U++, N[re] !== j[re]))
              return !1;
          return U === V;
        }(L[0], l, L[4]))
          P = L[5], B = L[6];
        else {
          P = function(z, V, N) {
            const j = Object.assign(Object.assign({}, V), { className: void 0, theme: N }), U = z.length > 1;
            for (let re = 0; re < z.length; re++) {
              const qe = z[re], Oe = Ge(qe) ? qe(U ? Object.assign({}, j) : j) : qe;
              for (const Q in Oe)
                Q === "className" ? j.className = we(j.className, Oe[Q]) : Q === "style" ? j.style = Object.assign(Object.assign({}, j.style), Oe[Q]) : Q in V && V[Q] === void 0 || (j[Q] = Oe[Q]);
            }
            return "className" in V && typeof V.className == "string" && (j.className = we(j.className, V.className)), j;
          }($, l, T), B = function(z, V, N, j) {
            const U = z.generateAndInjectStyles(V, N, j);
            return process.env.NODE_ENV !== "production" && D.useDebugValue && D.useDebugValue(U), U;
          }(k, P, C.styleSheet, C.stylis);
          let Z = 0;
          for (const z in l)
            jt.call(l, z) && Z++;
          q.current = [l, T, C.styleSheet, C.stylis, Z, P, B, k];
        }
      }
      process.env.NODE_ENV !== "production" && y.warnTooManyClasses && y.warnTooManyClasses(B);
      const W = P.as || F, X = function(q, L, Z, z) {
        const V = {};
        for (const N in q)
          q[N] === void 0 || N[0] === "$" || N === "as" || N === "theme" && q.theme === Z || (N === "forwardedAs" ? V.as = q.forwardedAs : z && !z(N, L) || (V[N] = q[N], z || process.env.NODE_ENV !== "development" || In(N) || (tt || (tt = /* @__PURE__ */ new Set())).has(N) || !De(L) || L.includes("-") || (tt.add(N), console.warn(`styled-components: it looks like an unknown prop "${N}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
        return V;
      }(P, W, T, _);
      let me = we(m, b);
      return B && (me += " " + B), P.className && (me += " " + P.className), X[De(W) && W.includes("-") ? "class" : "className"] = me, A && (X.ref = A), kn(W, X);
    }(u, h, S);
  }
  g.displayName = c;
  let u = D.forwardRef(g);
  return u.attrs = p, u.componentStyle = v, u.displayName = c, u.shouldForwardProp = f, u.foldedComponentIds = r ? we(o.foldedComponentIds, o.styledComponentId) : "", u.styledComponentId = d, u.target = r ? o.target : e, Object.defineProperty(u, "defaultProps", { get() {
    return this._foldedDefaultProps;
  }, set(h) {
    this._foldedDefaultProps = r ? function(S, ...y) {
      for (const l of y)
        it(S, l, !0);
      return S;
    }({}, o.defaultProps, h) : h;
  } }), process.env.NODE_ENV !== "production" && (nr(c, d), u.warnTooManyClasses = ((h, S) => {
    let y = {}, l = !1;
    return (A) => {
      !l && (y[A] = !0, Object.keys(y).length >= 200) && (console.warn(`Over 200 classes were generated for component ${h}${S ? ` with the id of "${S}"` : ""}.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), l = !0, y = {});
    };
  })(c, d)), on(u, () => `.${u.styledComponentId}`), s && nn(u, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0 }), u;
}
var Br = /* @__PURE__ */ new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]);
function Dt(e, t) {
  const n = [e[0]];
  for (let r = 0, o = t.length; r < o; r += 1)
    n.push(t[r], e[r + 1]);
  return n;
}
const _t = (e) => (an.add(e), e);
function mn(e, ...t) {
  if (Ge(e) || le(e))
    return _t(ie(Dt(mt, [e, ...t])));
  const n = e;
  return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? ie(n) : _t(ie(Dt(n, t)));
}
function lt(e, t, n = pe) {
  if (!t)
    throw Ce(1, t);
  const r = (o, ...s) => e(t, n, mn(o, ...s));
  return r.attrs = (o) => lt(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), r.withConfig = (o) => lt(e, t, Object.assign(Object.assign({}, n), o)), r;
}
const gn = (e) => lt(Fr, e), he = gn;
Br.forEach((e) => {
  he[e] = gn(e);
});
process.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://styled-components.com/docs/basics#react-native`);
const $e = `__sc-${ce}__`;
process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && typeof window < "u" && (window[$e] || (window[$e] = 0), window[$e] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info.`), window[$e] += 1);
function dt() {
  return dt = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, dt.apply(null, arguments);
}
function xe(e) {
  "@babel/helpers - typeof";
  return xe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, xe(e);
}
function Hr(e, t) {
  if (xe(e) != "object" || !e)
    return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (xe(r) != "object")
      return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Wr(e) {
  var t = Hr(e, "string");
  return xe(t) == "symbol" ? t : t + "";
}
function Yr(e, t, n) {
  return (t = Wr(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var Gr = xn({
  prefixCls: "arco"
});
function zt(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function Lt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zt(Object(n), !0).forEach(function(r) {
      Yr(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zt(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function Xr(e, t) {
  var n = Cn(Gr), r = n.prefixCls, o = r === void 0 ? "arco" : r, s = e.spin, i = e.className, a = Lt(Lt({
    "aria-hidden": !0,
    focusable: !1,
    ref: t
  }, e), {}, {
    className: "".concat(i ? i + " " : "").concat(o, "-icon ").concat(o, "-icon-apps")
  });
  return s && (a.className = "".concat(a.className, " ").concat(o, "-icon-loading")), delete a.spin, delete a.isIcon, /* @__PURE__ */ D.createElement("svg", dt({
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "4",
    viewBox: "0 0 48 48"
  }, a), /* @__PURE__ */ D.createElement("path", {
    strokeLinejoin: "round",
    d: "M7 7H20V20H7z"
  }), /* @__PURE__ */ D.createElement("path", {
    strokeLinejoin: "round",
    d: "M28 7H41V20H28z"
  }), /* @__PURE__ */ D.createElement("path", {
    strokeLinejoin: "round",
    d: "M7 28H20V41H7z"
  }), /* @__PURE__ */ D.createElement("path", {
    strokeLinejoin: "round",
    d: "M28 28H41V41H28z"
  }));
}
var yt = /* @__PURE__ */ D.forwardRef(Xr);
yt.defaultProps = {
  isIcon: !0
};
yt.displayName = "IconApps";
const qr = yt, Ur = (e) => e.defaultPosition ? {
  x: e.defaultPosition.x,
  y: e.defaultPosition.y,
  docked: null
} : {
  x: window.innerWidth - e.mainButtonSize - 32,
  y: window.innerHeight - e.mainButtonSize - 32,
  docked: null
}, Kr = (e) => {
  try {
    const t = localStorage.getItem(e.storageKey);
    if (t) {
      const n = JSON.parse(t);
      return ut(n, e);
    }
  } catch (t) {
    console.warn("Failed to load floating nav position:", t);
  }
  return Ur(e);
}, Ee = (e, t) => {
  try {
    localStorage.setItem(t, JSON.stringify(e));
  } catch (n) {
    console.warn("Failed to save floating nav position:", n);
  }
}, ut = (e, t) => {
  const n = window.innerWidth - t.mainButtonSize, r = window.innerHeight - t.mainButtonSize;
  return {
    ...e,
    x: Math.max(0, Math.min(e.x, n)),
    y: Math.max(0, Math.min(e.y, r))
  };
}, Vt = (e, t) => {
  const n = window.innerWidth;
  return e < t.dockThreshold ? "left" : e > n - t.mainButtonSize - t.dockThreshold ? "right" : null;
}, Jr = (e, t) => {
  const { onDragStart: n } = t || {}, [r, o] = ze(
    () => Kr(e)
  ), [s, i] = ze(!1), a = ne({
    isDragging: !1,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    hasMoved: !1
  }), c = Ie(
    (g) => {
      if (!e.enabled)
        return;
      const u = g.currentTarget.getBoundingClientRect();
      a.current = {
        isDragging: !0,
        startX: g.clientX,
        startY: g.clientY,
        offsetX: g.clientX - u.left,
        offsetY: g.clientY - u.top,
        hasMoved: !1
      };
    },
    [e.enabled]
  );
  nt(() => {
    if (!e.enabled)
      return;
    const g = (h) => {
      const S = a.current;
      if (!S.isDragging)
        return;
      const y = Math.abs(h.clientX - S.startX), l = Math.abs(h.clientY - S.startY);
      if (!S.hasMoved && (y > e.dragThreshold || l > e.dragThreshold) && (S.hasMoved = !0, i(!0), n == null || n()), S.hasMoved) {
        const A = h.clientX - S.offsetX, $ = h.clientY - S.offsetY, k = ut({ x: A, y: $, docked: null }, e);
        o(k);
      }
    }, u = () => {
      const h = a.current;
      if (!h.isDragging)
        return;
      const S = h.hasMoved;
      if (h.isDragging = !1, h.hasMoved = !1, S) {
        const y = Vt(r.x, e), l = { ...r, docked: y };
        o(l), Ee(l, e.storageKey);
      }
      i(!1);
    };
    return document.addEventListener("pointermove", g), document.addEventListener("pointerup", u), () => {
      document.removeEventListener("pointermove", g), document.removeEventListener("pointerup", u);
    };
  }, [r, n, e]);
  const d = ne({
    width: window.innerWidth,
    height: window.innerHeight
  });
  nt(() => {
    const g = () => {
      const u = d.current.width, h = d.current.height, S = window.innerWidth, y = window.innerHeight;
      d.current = { width: S, height: y }, o((l) => {
        const A = l.x, $ = u - l.x - e.mainButtonSize;
        let k;
        A <= $ ? k = A : k = S - $ - e.mainButtonSize;
        const E = l.y, m = h - l.y - e.mainButtonSize;
        let b;
        E <= m ? b = E : b = y - m - e.mainButtonSize;
        const F = ut({ x: k, y: b, docked: l.docked }, e), x = l.docked ? Vt(F.x, e) : null, C = { ...F, docked: x };
        return C.x !== l.x || C.y !== l.y || C.docked !== l.docked ? (Ee(C, e.storageKey), C) : l;
      });
    };
    return window.addEventListener("resize", g), () => window.removeEventListener("resize", g);
  }, [e]);
  const p = Ie(() => {
    if (!r.docked)
      return;
    const u = {
      x: r.docked === "left" ? e.dockOffset : window.innerWidth - e.mainButtonSize - e.dockOffset,
      y: r.y,
      docked: null
    };
    o(u), Ee(u, e.storageKey);
  }, [r, e]), f = Ie(() => {
    const g = window.innerWidth, u = r.x < g / 2, h = {
      x: r.x,
      y: r.y,
      docked: u ? "left" : "right"
    };
    o(h), Ee(h, e.storageKey);
  }, [r, e.storageKey]), v = {
    left: r.docked === "left" ? -e.mainButtonSize / 2 : r.x,
    top: r.y,
    ...r.docked === "right" && {
      left: window.innerWidth - e.mainButtonSize / 2
    }
  };
  return {
    position: r,
    isDragging: s,
    containerStyle: v,
    handlers: {
      onPointerDown: c
    },
    undock: p,
    reDock: f
  };
}, Zr = () => typeof navigator > "u" ? !1 : /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent), Qr = he.div`
  position: fixed;
  z-index: 99999;
  touch-action: none;
  transition: ${({ $isDragging: e }) => e ? "none" : "left 0.3s ease, top 0.3s ease"};
  cursor: ${({ $isDragging: e }) => e ? "grabbing" : "default"};
`, eo = he.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, #165dff, #0fc6c2);
  color: #fff;
  box-shadow: 0 4px 12px rgba(22, 93, 255, 0.4);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.3s ease, opacity 0.3s ease;
  user-select: none;
  cursor: pointer;
  width: ${({ $size: e }) => e}px;
  height: ${({ $size: e }) => e}px;
  opacity: ${({ $docked: e }) => e ? 0.6 : 1};
  transform: ${({ $expanded: e }) => e ? "rotate(45deg)" : "none"};

  &:hover {
    box-shadow: 0 6px 16px rgba(22, 93, 255, 0.5);
    ${({ $expanded: e }) => !e && mn`
        transform: scale(1.05);
      `}
  }
`, to = he.div`
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
`, no = he.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${({ $size: e }) => e}px;
  height: ${({ $size: e }) => e}px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.3s ease, box-shadow 0.3s ease;
  pointer-events: ${({ $expanded: e }) => e ? "auto" : "none"};
  user-select: none;
  cursor: pointer;
  background-image: ${({ $logo: e }) => e ? `url(${e})` : "none"};
  background-size: 104% 104%;
  background-position: center;
  transform: ${({ $expanded: e, $offsetX: t, $offsetY: n }) => e ? `translate(calc(-50% + ${t}px), calc(-50% + ${n}px))` : "translate(-50%, -50%)"};
  transition-delay: ${({ $expanded: e, $delay: t }) => e ? `${t}ms` : "0ms"};
  opacity: ${({ $expanded: e }) => e ? 1 : 0};

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
`, ro = he.span`
  font-size: 14px;
  font-weight: 600;
  color: #165dff;
  line-height: 1;
`, oo = (e) => {
  const {
    items: t,
    storageKey: n = "floating_nav_position",
    defaultPosition: r,
    draggable: o = !0,
    orbitRadius: s = 80,
    mainButtonSize: i = 64,
    icon: a,
    satelliteSpread: c = 60,
    dockThreshold: d = 40,
    dockOffset: p = 20,
    dragThreshold: f = 5,
    tooltipContent: v = "快捷切换应用",
    buttonStyle: g,
    style: u,
    onItemClick: h
  } = e, [S, y] = ze(!1), l = ne(null), A = ne(!1), $ = ne(!1), { position: k, isDragging: E, containerStyle: m, handlers: b, undock: F, reDock: x } = Jr(
    {
      enabled: o,
      storageKey: n,
      mainButtonSize: i,
      dockThreshold: d,
      dockOffset: p,
      dragThreshold: f,
      defaultPosition: r
    },
    {
      onDragStart: () => {
        y(!1), A.current = !0;
      }
    }
  );
  nt(() => {
    if (!S)
      return;
    const P = (X) => {
      l.current && !l.current.contains(X.target) && (y(!1), $.current && (x(), $.current = !1));
    }, B = () => {
      y(!1), $.current && (x(), $.current = !1);
    }, W = setTimeout(() => {
      document.addEventListener("click", P);
    }, 0);
    return window.addEventListener("blur", B), () => {
      clearTimeout(W), document.removeEventListener("click", P), window.removeEventListener("blur", B);
    };
  }, [S, x]);
  const C = () => {
    if (A.current) {
      A.current = !1;
      return;
    }
    k.docked ? (F(), $.current = !0, y(!0)) : y((P) => !P);
  }, _ = (P) => {
    h ? h(P) : window.open(P.url, "_blank");
  }, T = _e(() => {
    const P = k.x + i / 2, B = k.y + i / 2, W = window.innerWidth / 2, X = window.innerHeight / 2, me = Math.atan2(
      X - B,
      W - P
    );
    return t.map((q, L) => {
      const Z = t.length, z = c * Math.PI / 180, N = me - z / 2 + z / (Z - 1) * L, j = s * Math.cos(N), U = s * Math.sin(N);
      return { x: j, y: U };
    });
  }, [k.x, k.y, t.length, c, s, i]);
  return /* @__PURE__ */ yn(
    Qr,
    {
      ref: l,
      $isDragging: E,
      style: { ...m, ...u },
      children: [
        t.map((P, B) => {
          const W = T[B], X = P.size || 52;
          return /* @__PURE__ */ J(
            no,
            {
              $size: X,
              $expanded: S,
              $offsetX: W.x,
              $offsetY: W.y,
              $delay: B * 50,
              $logo: P.logo,
              onClick: () => _(P),
              children: !P.logo && /* @__PURE__ */ J(ro, { children: P.name[0] })
            },
            P.key
          );
        }),
        /* @__PURE__ */ J(wn, { content: v, position: "top", disabled: E, children: /* @__PURE__ */ J(
          eo,
          {
            $size: i,
            $expanded: S,
            $docked: !!k.docked,
            style: g,
            onPointerDown: o ? b.onPointerDown : void 0,
            onClick: (P) => {
              P.stopPropagation(), C();
            },
            children: /* @__PURE__ */ J(to, { children: a || /* @__PURE__ */ J(qr, {}) })
          }
        ) })
      ]
    }
  );
}, po = (e) => {
  const { hideOnMobile: t = !0 } = e;
  return t && Zr() ? null : /* @__PURE__ */ J(oo, { ...e });
};
export {
  po as MFloatingNav,
  uo as MRemoteSelect,
  Pn as MSelect
};
