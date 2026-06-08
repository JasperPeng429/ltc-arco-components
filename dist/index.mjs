import { jsx as M, jsxs as he } from "react/jsx-runtime";
import { Select as ge, Tooltip as be } from "@arco-design/web-react";
import { useMemoizedFn as T, useRequest as ye } from "ahooks";
import { isNil as N, isArray as ee, debounce as me } from "lodash";
import E, { memo as ae, useMemo as V, useState as X, useRef as z, useCallback as B, createContext as ve, useContext as we, useEffect as $ } from "react";
const te = { value: "value", label: "label" }, Se = ({
  options: e = [],
  fieldNames: t,
  value: n,
  onChange: o,
  ...a
}) => {
  const f = (t == null ? void 0 : t.value) ?? te.value, i = (t == null ? void 0 : t.label) ?? te.label, l = V(() => t ? e.map((p) => ({
    value: p[f],
    label: p[i],
    extra: p
  })) : e, [e, f, i, t]), x = V(() => N(n) || !t ? n : a.labelInValue ? ee(n) ? n.map((p) => ({
    value: p[f],
    label: p[i]
  })) : { value: n[f], label: n[i] } : n, [n, t, f, i, a.labelInValue, a.mode]), y = T((p, h) => {
    if (!o)
      return;
    if (!t) {
      o(p);
      return;
    }
    const c = a.mode === "multiple" || a.mode === "tags", r = ee(h) && h.every((s) => N(s));
    if (a.labelInValue)
      if (r) {
        const s = c ? p.map((u) => ({
          [f]: u.value,
          [i]: u.label
        })) : { [f]: p.value, [i]: p.label };
        o(s);
      } else {
        const s = c ? h == null ? void 0 : h.map((u) => ({
          [f]: u.value,
          [i]: u.label
        })) : { [f]: h == null ? void 0 : h.value, [i]: h == null ? void 0 : h.label };
        o(s);
      }
    else
      o(p);
  });
  return /* @__PURE__ */ M(
    ge,
    {
      options: l,
      ...a,
      value: x,
      onChange: y
    }
  );
}, xe = ae(Se), ne = 50, ke = ({
  request: e,
  remoteSearch: t = !0,
  pagination: n = !1,
  cacheKey: o,
  debounceWait: a = 500,
  fieldNames: f,
  renderLabel: i,
  ...l
}) => {
  const x = typeof n == "object" ? n.pageSize ?? ne : ne, y = typeof n == "object" ? n.initialPage ?? 1 : 1, [p, h] = X([]), c = z(y), r = z(""), s = z(!0), u = (d, m) => {
    var v;
    return (v = m.props.children) == null ? void 0 : v.toLowerCase().includes(d.toLowerCase());
  }, g = t ? !1 : l.filterOption ?? u, w = T(async (d, m) => e({ keyword: d, page: m, pageSize: x })), {
    data: O = [],
    loading: k,
    run: S
  } = ye(w, {
    manual: !0,
    cacheKey: o,
    onSuccess: (d, [, m]) => {
      n && (h(m === y ? d : (v) => [...v, ...d]), s.current = d.length >= x);
    }
  }), C = V(() => {
    const d = n ? p : O || [], m = (f == null ? void 0 : f.label) ?? "label";
    return i ? d.map((v) => ({
      ...v,
      [m]: i(v)
    })) : d;
  }, [p, O]), j = B(
    me((d) => {
      S(d, y);
    }, a),
    [S, a]
  ), P = T((d) => {
    var m;
    d ? C.length === 0 && (c.current = y, S("", y)) : t && r.current && (r.current = "", c.current = y, S("", y)), (m = l.onVisibleChange) == null || m.call(l, d);
  }), R = T((d) => {
    r.current = d, c.current = y, n && h([]), j(d);
  }), F = T((d) => {
    var A;
    if (!n || !s.current || k)
      return;
    const { scrollTop: m, scrollHeight: v, clientHeight: W } = d;
    v - m - W < 50 && (c.current += 1, S(r.current, c.current)), (A = l.onPopupScroll) == null || A.call(l, d);
  });
  return /* @__PURE__ */ M(
    xe,
    {
      loading: k,
      showSearch: {
        retainInputValue: !1,
        retainInputValueWhileSelect: !t
      },
      ...l,
      fieldNames: f,
      options: C,
      filterOption: g,
      onVisibleChange: P,
      onSearch: t ? R : l.onSearch,
      onPopupScroll: n ? F : l.onPopupScroll
    }
  );
}, Be = ae(ke);
function U() {
  return U = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n)
        ({}).hasOwnProperty.call(n, o) && (e[o] = n[o]);
    }
    return e;
  }, U.apply(null, arguments);
}
function H(e) {
  "@babel/helpers - typeof";
  return H = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, H(e);
}
function Pe(e, t) {
  if (H(e) != "object" || !e)
    return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t || "default");
    if (H(o) != "object")
      return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Me(e) {
  var t = Pe(e, "string");
  return H(t) == "symbol" ? t : t + "";
}
function Oe(e, t, n) {
  return (t = Me(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var ze = ve({
  prefixCls: "arco"
});
function oe(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function re(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? oe(Object(n), !0).forEach(function(o) {
      Oe(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : oe(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function Ce(e, t) {
  var n = we(ze), o = n.prefixCls, a = o === void 0 ? "arco" : o, f = e.spin, i = e.className, l = re(re({
    "aria-hidden": !0,
    focusable: !1,
    ref: t
  }, e), {}, {
    className: "".concat(i ? i + " " : "").concat(a, "-icon ").concat(a, "-icon-apps")
  });
  return f && (l.className = "".concat(l.className, " ").concat(a, "-icon-loading")), delete l.spin, delete l.isIcon, /* @__PURE__ */ E.createElement("svg", U({
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "4",
    viewBox: "0 0 48 48"
  }, l), /* @__PURE__ */ E.createElement("path", {
    strokeLinejoin: "round",
    d: "M7 7H20V20H7z"
  }), /* @__PURE__ */ E.createElement("path", {
    strokeLinejoin: "round",
    d: "M28 7H41V20H28z"
  }), /* @__PURE__ */ E.createElement("path", {
    strokeLinejoin: "round",
    d: "M7 28H20V41H7z"
  }), /* @__PURE__ */ E.createElement("path", {
    strokeLinejoin: "round",
    d: "M28 28H41V41H28z"
  }));
}
var J = /* @__PURE__ */ E.forwardRef(Ce);
J.defaultProps = {
  isIcon: !0
};
J.displayName = "IconApps";
const De = J, Ie = (e) => e.defaultPosition ? {
  x: e.defaultPosition.x,
  y: e.defaultPosition.y,
  docked: null
} : {
  x: window.innerWidth - e.mainButtonSize - 32,
  y: window.innerHeight - e.mainButtonSize - 32,
  docked: null
}, Ee = (e) => {
  try {
    const t = localStorage.getItem(e.storageKey);
    if (t) {
      const n = JSON.parse(t);
      return q(n, e);
    }
  } catch (t) {
    console.warn("Failed to load floating nav position:", t);
  }
  return Ie(e);
}, _ = (e, t) => {
  try {
    localStorage.setItem(t, JSON.stringify(e));
  } catch (n) {
    console.warn("Failed to save floating nav position:", n);
  }
}, q = (e, t) => {
  const n = window.innerWidth - t.mainButtonSize, o = window.innerHeight - t.mainButtonSize;
  return {
    ...e,
    x: Math.max(0, Math.min(e.x, n)),
    y: Math.max(0, Math.min(e.y, o))
  };
}, se = (e, t) => {
  const n = window.innerWidth;
  return e < t.dockThreshold ? "left" : e > n - t.mainButtonSize - t.dockThreshold ? "right" : null;
}, je = (e, t) => {
  const { onDragStart: n } = t || {}, [o, a] = X(
    () => Ee(e)
  ), [f, i] = X(!1), l = z({
    isDragging: !1,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    hasMoved: !1
  }), x = B(
    (c) => {
      if (!e.enabled)
        return;
      const r = c.currentTarget.getBoundingClientRect();
      l.current = {
        isDragging: !0,
        startX: c.clientX,
        startY: c.clientY,
        offsetX: c.clientX - r.left,
        offsetY: c.clientY - r.top,
        hasMoved: !1
      };
    },
    [e.enabled]
  );
  $(() => {
    if (!e.enabled)
      return;
    const c = (s) => {
      const u = l.current;
      if (!u.isDragging)
        return;
      const g = Math.abs(s.clientX - u.startX), w = Math.abs(s.clientY - u.startY);
      if (!u.hasMoved && (g > e.dragThreshold || w > e.dragThreshold) && (u.hasMoved = !0, i(!0), n == null || n()), u.hasMoved) {
        const O = s.clientX - u.offsetX, k = s.clientY - u.offsetY, S = q({ x: O, y: k, docked: null }, e);
        a(S);
      }
    }, r = () => {
      const s = l.current;
      if (!s.isDragging)
        return;
      const u = s.hasMoved;
      if (s.isDragging = !1, s.hasMoved = !1, u) {
        const g = se(o.x, e), w = { ...o, docked: g };
        a(w), _(w, e.storageKey);
      }
      i(!1);
    };
    return document.addEventListener("pointermove", c), document.addEventListener("pointerup", r), () => {
      document.removeEventListener("pointermove", c), document.removeEventListener("pointerup", r);
    };
  }, [o, n, e]), $(() => {
    const c = () => {
      a((r) => {
        const s = q(r, e), u = r.docked ? se(s.x, e) : null, g = { ...s, docked: u };
        return g.x !== r.x || g.y !== r.y || g.docked !== r.docked ? (_(g, e.storageKey), g) : r;
      });
    };
    return window.addEventListener("resize", c), () => window.removeEventListener("resize", c);
  }, [e]);
  const y = B(() => {
    if (!o.docked)
      return;
    const r = {
      x: o.docked === "left" ? e.dockOffset : window.innerWidth - e.mainButtonSize - e.dockOffset,
      y: o.y,
      docked: null
    };
    a(r), _(r, e.storageKey);
  }, [o, e]), p = B(() => {
    const c = window.innerWidth, r = o.x < c / 2, s = {
      x: o.x,
      y: o.y,
      docked: r ? "left" : "right"
    };
    a(s), _(s, e.storageKey);
  }, [o, e.storageKey]), h = {
    left: o.docked === "left" ? -e.mainButtonSize / 2 : o.x,
    top: o.y,
    ...o.docked === "right" && {
      left: window.innerWidth - e.mainButtonSize / 2
    }
  };
  return {
    position: o,
    isDragging: f,
    containerStyle: h,
    handlers: {
      onPointerDown: x
    },
    undock: y,
    reDock: p
  };
}, Re = () => typeof navigator > "u" ? !1 : /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent), Le = (e) => {
  const {
    items: t,
    storageKey: n = "floating_nav_position",
    defaultPosition: o,
    draggable: a = !0,
    orbitRadius: f = 80,
    mainButtonSize: i = 64,
    icon: l,
    satelliteSpread: x = 60,
    dockThreshold: y = 40,
    dockOffset: p = 20,
    dragThreshold: h = 5,
    tooltipContent: c = "快捷切换应用",
    buttonStyle: r,
    style: s,
    onItemClick: u
  } = e, [g, w] = X(!1), [O, k] = X(!1), S = z(null), C = z(!1), j = z(!1), { position: P, isDragging: R, containerStyle: F, handlers: d, undock: m, reDock: v } = je(
    {
      enabled: a,
      storageKey: n,
      mainButtonSize: i,
      dockThreshold: y,
      dockOffset: p,
      dragThreshold: h,
      defaultPosition: o
    },
    {
      onDragStart: () => {
        w(!1), C.current = !0;
      }
    }
  );
  $(() => {
    if (!g)
      return;
    const b = (I) => {
      S.current && !S.current.contains(I.target) && (w(!1), j.current && (v(), j.current = !1));
    }, D = setTimeout(() => {
      document.addEventListener("click", b);
    }, 0);
    return () => {
      clearTimeout(D), document.removeEventListener("click", b);
    };
  }, [g, v]);
  const W = () => {
    if (C.current) {
      C.current = !1;
      return;
    }
    P.docked ? (m(), j.current = !0, w(!0)) : w((b) => !b);
  }, A = (b) => {
    u ? u(b) : window.open(b.url, "_blank");
  }, ie = V(() => {
    const b = P.x + i / 2, D = P.y + i / 2, I = window.innerWidth / 2, Y = window.innerHeight / 2, K = Math.atan2(
      Y - D,
      I - b
    );
    return t.map((G, L) => {
      const de = t.length, Z = x * Math.PI / 180, Q = K - Z / 2 + Z / (de - 1) * L, fe = f * Math.cos(Q), pe = f * Math.sin(Q);
      return { x: fe, y: pe };
    });
  }, [P.x, P.y, t.length, x, f, i]), ce = {
    position: "fixed",
    zIndex: 99999,
    touchAction: "none",
    transition: R ? "none" : "left 0.3s ease, top 0.3s ease",
    cursor: R ? "grabbing" : void 0,
    ...F,
    ...s
  }, le = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #165dff, #0fc6c2)",
    color: "#fff",
    boxShadow: O ? "0 6px 16px rgba(22, 93, 255, 0.5)" : "0 4px 12px rgba(22, 93, 255, 0.4)",
    transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease",
    userSelect: "none",
    cursor: "pointer",
    transform: g ? "rotate(45deg)" : O ? "scale(1.05)" : void 0,
    opacity: P.docked ? 0.6 : 1,
    width: i,
    height: i,
    ...r
  }, ue = {
    fontSize: 28
  };
  return /* @__PURE__ */ he(
    "div",
    {
      ref: S,
      style: ce,
      onMouseEnter: () => P.docked && k(!0),
      onMouseLeave: () => k(!1),
      children: [
        t.map((b, D) => {
          const I = ie[D], Y = b.size || 52, K = {
            position: "absolute",
            left: "50%",
            top: "50%",
            width: Y,
            height: Y,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background: "#fff",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
            transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease, box-shadow 0.3s ease",
            pointerEvents: g ? "auto" : "none",
            userSelect: "none",
            cursor: "pointer",
            backgroundImage: b.logo ? `url(${b.logo})` : void 0,
            backgroundSize: "104% 104%",
            backgroundPosition: "center",
            transform: g ? `translate(calc(-50% + ${I.x}px), calc(-50% + ${I.y}px))` : "translate(-50%, -50%)",
            transitionDelay: g ? `${D * 50}ms` : "0ms",
            opacity: g ? 1 : 0
          }, G = {
            fontSize: 14,
            fontWeight: 600,
            color: "#165dff",
            lineHeight: 1
          };
          return /* @__PURE__ */ M(
            "div",
            {
              style: K,
              onClick: () => A(b),
              onMouseEnter: (L) => {
                L.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.2)";
              },
              onMouseLeave: (L) => {
                L.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.15)";
              },
              children: !b.logo && /* @__PURE__ */ M("span", { style: G, children: b.name[0] })
            },
            b.key
          );
        }),
        /* @__PURE__ */ M(be, { content: c, position: "top", disabled: R, children: /* @__PURE__ */ M(
          "div",
          {
            style: le,
            onPointerDown: a ? d.onPointerDown : void 0,
            onClick: (b) => {
              b.stopPropagation(), W();
            },
            onMouseEnter: () => k(!0),
            onMouseLeave: () => k(!1),
            children: l || /* @__PURE__ */ M("span", { style: ue, children: /* @__PURE__ */ M(De, {}) })
          }
        ) })
      ]
    }
  );
}, Ve = (e) => {
  const { hideOnMobile: t = !0 } = e;
  return t && Re() ? null : /* @__PURE__ */ M(Le, { ...e });
};
export {
  Ve as MFloatingNav,
  Be as MRemoteSelect,
  xe as MSelect
};
